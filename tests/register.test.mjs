import test from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { server } from '../dist/server.js';

test('紫微 MCP 註冊工具列表', async () => {
  const client = new Client({ name: 'test', version: '1.0.0' });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await server.connect(serverTransport);
  await client.connect(clientTransport);
  try {
    const tools = await client.listTools();
    const names = tools.tools.map((item) => item.name).sort();
    assert.deepEqual(names, ['calculate_ziwei_chart', 'get_fatepulse_policy', 'get_fatepulse_resources']);
  } finally {
    await client.close();
  }
});
