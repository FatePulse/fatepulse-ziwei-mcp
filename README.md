# @fatepulse/ziwei-mcp

[![npm](https://img.shields.io/npm/v/@fatepulse/ziwei-mcp?color=orange)](https://www.npmjs.com/package/@fatepulse/ziwei-mcp)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![mcp](https://img.shields.io/badge/MCP-stdio-6b4fbb)](https://modelcontextprotocol.io)

Zi Wei Dou Shu (紫微斗數) MCP server for Claude, Cursor, Codex and other MCP clients.

Returns 12 palaces, major/minor stars, brightness, birth-year four transformations, decade limits and pattern detection. Charts are computed by the FatePulse cloud engine so school rules and brightness calibrations stay current. Anonymous calls return a free preview; set `FATEPULSE_API_KEY` to unlock the full chart, patterns and life-palace summary.

## Install

```bash
npx -y @fatepulse/ziwei-mcp
```

**Claude Desktop / Cursor / Cline**:

```json
{
  "mcpServers": {
    "fatepulse-ziwei": {
      "command": "npx",
      "args": ["-y", "@fatepulse/ziwei-mcp"]
    }
  }
}
```

**Claude Code**:

```bash
claude mcp add --transport stdio fatepulse-ziwei -- npx -y @fatepulse/ziwei-mcp
```

**Codex**:

```toml
[mcp_servers.fatepulse_ziwei]
command = "npx"
args = ["-y", "@fatepulse/ziwei-mcp"]
```

For all tools in one server, use [`fatepulse-mcp`](https://github.com/fatepulse/fatepulse-mcp).

## Example

```txt
User: Chart 2000-08-16 04:00, female, Taipei (121.5654E, Asia/Taipei). Show life palace, birth-year four transformations and patterns.
```

Response structure:

- `palaces`: 12 palaces with name, stem-branch, stars, brightness and transformations
- `patterns`: matched patterns and life-palace summary
- `metadata`: day boundary and timezone resolution

## Tools

| Tool | Description |
| --- | --- |
| `calculate_ziwei_chart` | 12 palaces, stars, brightness, four transformations, decade limits, patterns |
| `get_fatepulse_policy` | Capability boundaries and day boundary policy |
| `get_fatepulse_resources` | Official page links |

`dayBoundary` supports `zi-23` (default, next day starts at 23:00) and `midnight`.

## Environment

```bash
export FATEPULSE_API_BASE="https://fatepulse.vip/api"
export FATEPULSE_API_KEY="optional-token"
```

Without `FATEPULSE_API_KEY`, the cloud tool returns a free preview (`preview: true`, plus `locked` fields and upgrade URL). Full AI interpretations are available at [fatepulse.vip](https://fatepulse.vip?utm_source=github&utm_medium=referral&utm_campaign=ziwei_mcp_readme).

## Agent Skill

```txt
skills/fatepulse-ziwei/SKILL.md
```

Copy to `.claude/skills/` or upload to Claude Skills.

## Methodology

School differences (star placement, four transformations, brightness, leap months, day boundary) are documented in [`docs/ziwei-methodology.md`](docs/ziwei-methodology.md).

## Development

```bash
npm install
npm run build
npm test
```

API contract: [`docs/API-CONTRACT.md`](docs/API-CONTRACT.md)

## Related

- Online chart: [FatePulse Zi Wei Dou Shu](https://fatepulse.vip/ziweidoushu?utm_source=github&utm_medium=referral&utm_campaign=ziwei_mcp_readme)
- BaZi chart: [FatePulse BaZi Calculator](https://fatepulse.vip/bazi-calculator?utm_source=github&utm_medium=referral&utm_campaign=ziwei_mcp_readme)
- Website: [fatepulse.vip](https://fatepulse.vip?utm_source=github&utm_medium=referral&utm_campaign=ziwei_mcp_readme)

## 中文說明

**讓 AI Agent 直接排紫微斗數盤。**

提供十二宮、主輔星、星曜亮度、生年四化、大限與格局分析，由 FatePulse 雲端引擎即時計算；匿名調用返回免費預覽，配置 `FATEPULSE_API_KEY` 解鎖完整命盤、格局與命宮摘要。本倉庫包含 MCP 客戶端、Skill 與口徑文檔。

```bash
npx -y @fatepulse/ziwei-mcp
```

```json
{
  "mcpServers": {
    "fatepulse-ziwei": {
      "command": "npx",
      "args": ["-y", "@fatepulse/ziwei-mcp"]
    }
  }
}
```

環境變數：

```bash
export FATEPULSE_API_BASE="https://fatepulse.vip/api"
export FATEPULSE_API_KEY="optional-token"
```

## License

MIT © FatePulse
