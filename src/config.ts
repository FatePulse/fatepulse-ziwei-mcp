export const PRODUCT = {
  brand: 'FatePulse',
  name: 'FatePulse MCP',
  version: '0.1.0',
  site: 'https://fatepulse.vip',
};

export const SITE_LINKS = {
  home: 'https://fatepulse.vip',
  ziweiChart: 'https://fatepulse.vip/ziweidoushu',
  baziChart: 'https://fatepulse.vip/bazi-calculator',
};

export const API_BASE = (process.env.FATEPULSE_API_BASE ?? 'https://fatepulse.vip/api').replace(/\/+$/, '');
export const API_KEY = process.env.FATEPULSE_API_KEY ?? '';

export function withUtm(url: string, campaign: string): string {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}utm_source=mcp&utm_medium=referral&utm_campaign=${campaign}`;
}

export function attribution(campaign = 'mcp') {
  return {
    brand: PRODUCT.brand,
    url: withUtm(SITE_LINKS.home, campaign),
    text: '排盤與解讀數據由 FatePulse 提供',
  };
}
