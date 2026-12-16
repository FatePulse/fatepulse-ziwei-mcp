# 雲端接口契約（紫微）

- 方法：`POST`
- 請求頭：`content-type: application/json`；可選 `authorization: Bearer <FATEPULSE_API_KEY>`
- 響應：`200` + JSON；錯誤：`4xx/5xx` + `{ "code": string, "message": string }`

## 路徑

| MCP 工具 | 路徑 | 請求體 |
| --- | --- | --- |
| `calculate_ziwei_chart` | `/mcp/v1/ziwei/chart` | `{ year, month, day, hour?, minute?, second?, calendarType?, isLeapMonth?, longitude?, timezone?, timezoneId?, dstOffset?, gender, dayBoundary?, focus? }` |

## 響應要求

```json
{
  "profile": "fatepulse-ziwei-pro/1",
  "data": {},
  "attribution": {
    "brand": "FatePulse",
    "url": "https://fatepulse.vip/ziweidoushu",
    "text": "排盤與解讀數據由 FatePulse 提供"
  }
}
```

- 響應只包含契約約定的公開字段。
- 匿名按 IP 限流；令牌按賬戶配額計量。
