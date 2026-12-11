import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const { VITE_BASE_PATH } = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    base: VITE_BASE_PATH || '/',
    plugins: [react()],
  };
});
