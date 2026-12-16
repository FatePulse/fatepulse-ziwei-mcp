import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { API_BASE, attribution } from './config.js';
import { callFatepulseRemote, FatepulseRemoteError } from './remote/client.js';

type ToolReturn = {
  content: Array<{ type: 'text'; text: string }>;
  isError?: boolean;
};

function textResult(payload: unknown, isError = false): ToolReturn {
  return {
    content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
    ...(isError ? { isError: true } : {}),
  };
}

const birthFields = {
  year: z.number().int().min(1900).max(2100).describe('出生年份（公曆）'),
  month: z.number().int().min(1).max(12).describe('出生月份（農曆輸入時爲農曆月）'),
  day: z.number().int().min(1).max(31).describe('出生日'),
  hour: z.number().int().min(0).max(23).optional().describe('出生小時 0-23'),
  minute: z.number().int().min(0).max(59).optional().describe('出生分鐘'),
  second: z.number().int().min(0).max(59).optional().describe('出生秒'),
  calendarType: z.enum(['solar', 'lunar']).optional().describe('曆法類型，默認 solar'),
  isLeapMonth: z.boolean().optional().describe('農曆輸入時是否爲閏月'),
  longitude: z.number().min(-180).max(180).optional().describe('出生地經度（東經爲正）'),
  timezone: z.number().min(-14).max(14).optional().describe('UTC 時區小時數'),
  timezoneId: z.string().optional().describe('IANA 時區，如 Asia/Shanghai'),
  dstOffset: z.number().min(-2).max(2).optional().describe('夏令時偏移小時數'),
};

export function registerZiweiTools(server: McpServer): void {
  server.tool(
    'calculate_ziwei_chart',
    '雲端專業紫微斗數排盤：十二宮、主輔星、亮度、生年四化、大限與格局分析。需要聯網並可能消耗配額。',
    {
      ...birthFields,
      gender: z.enum(['male', 'female']).describe('性別'),
      dayBoundary: z.enum(['zi-23', 'midnight']).optional().describe('換日口徑，默認 zi-23'),
      focus: z.string().optional().describe('可選關注主題，例如 事業 / 感情 / 財運'),
    },
    async (args) => {
      try {
        return textResult(await callFatepulseRemote('/mcp/v1/ziwei/chart', args));
      } catch (error) {
        const code = error instanceof FatepulseRemoteError ? error.code : 'REMOTE_ERROR';
        return textResult(
          {
            error: {
              code,
              message: error instanceof Error ? error.message : String(error),
              serviceUrl: 'https://fatepulse.vip',
              remoteBase: API_BASE,
            },
            attribution: attribution('ziwei_chart'),
          },
          true,
        );
      }
    },
  );
}
