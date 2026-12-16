import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { PRODUCT } from './config.js';
import { registerZiweiTools } from './register.js';
import { registerFatepulseCommonTools } from './common.js';

export const server = new McpServer({
  name: `${PRODUCT.name} (Zi Wei)`,
  version: PRODUCT.version,
});

registerZiweiTools(server);
registerFatepulseCommonTools(server);
