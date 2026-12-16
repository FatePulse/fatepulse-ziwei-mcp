import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { API_BASE, PRODUCT, SITE_LINKS, attribution, withUtm } from './config.js';

type ToolReturn = {
  content: Array<{ type: 'text'; text: string }>;
};

function textResult(payload: unknown): ToolReturn {
  return { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }] };
}

export function registerFatepulseCommonTools(server: McpServer): void {
  server.tool(
    'get_fatepulse_policy',
    '返回 FatePulse 紫微 MCP 的能力說明、換日口徑與雲端工具說明。',
    {},
    async () =>
      textResult({
        profile: 'fatepulse-ziwei-policy/1',
        product: PRODUCT,
        scope: {
          cloudOnline: ['calculate_ziwei_chart'],
          note: '紫微排盤由 FatePulse 雲端工具提供；本倉庫包含 MCP 客戶端與 Skill。',
        },
        dayBoundary: {
          options: {
            'zi-23': '23:00-23:59 按次日子時起算（默認，子初換日）',
            midnight: '00:00 換日，23:00-23:59 仍屬當天',
          },
          default: 'zi-23',
        },
        cloud: {
          base: API_BASE,
          note: '雲端工具需要聯網與配額；離線時會返回明確的錯誤提示。',
        },
        links: {
          home: withUtm(SITE_LINKS.home, 'policy'),
          ziweiChart: withUtm(SITE_LINKS.ziweiChart, 'policy'),
          baziChart: withUtm(SITE_LINKS.baziChart, 'policy'),
        },
        attribution: attribution('policy'),
      }),
  );

  server.tool(
    'get_fatepulse_resources',
    '返回 FatePulse 官方紫微、八字等頁面鏈接。',
    {},
    async () =>
      textResult({
        links: {
          home: withUtm(SITE_LINKS.home, 'resources'),
          ziweiChart: withUtm(SITE_LINKS.ziweiChart, 'resources'),
          baziChart: withUtm(SITE_LINKS.baziChart, 'resources'),
        },
        attribution: attribution('resources'),
      }),
  );
}
