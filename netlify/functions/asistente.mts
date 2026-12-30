/**
 * Adaptador del runtime de Netlify Functions al manejador compartido del asistente.
 */
import { handleAssistantRequest } from '../../src/server/assistant/handle-request';

export default function handler(request: Request): Promise<Response> {
  return handleAssistantRequest(request, {
    apiKey: process.env.ANTHROPIC_API_KEY,
    model: process.env.ASSISTANT_MODEL,
  });
}

export const config = {
  path: '/api/asistente',
  rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
