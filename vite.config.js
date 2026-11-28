import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, mode }) => {
  if (command === 'build' && process.env.VERCEL === '1') {
    const { VITE_API_BASE_URL } = loadEnv(mode, process.cwd(), 'VITE_');
    let apiUrl;

    try {
      apiUrl = new URL(VITE_API_BASE_URL?.trim());
    } catch {
      throw new Error(
        'Configure VITE_API_BASE_URL na Vercel com a URL HTTPS pública da API, incluindo /api.',
      );
    }

    if (
      apiUrl.protocol !== 'https:' ||
      ['localhost', '127.0.0.1', '[::1]'].includes(apiUrl.hostname) ||
      apiUrl.username ||
      apiUrl.password ||
      apiUrl.search ||
      apiUrl.hash ||
      apiUrl.pathname.replace(/\/+$/, '') !== '/api'
    ) {
      throw new Error(
        'VITE_API_BASE_URL deve apontar para a API pública por HTTPS e terminar em /api.',
      );
    }
  }

  return { plugins: [react()] };
});
