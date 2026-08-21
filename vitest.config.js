import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // Allows testing React components
    globals: true,        // Lets you use 'test' and 'expect' without importing them every time
  },
});
