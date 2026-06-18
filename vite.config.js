import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        shop: resolve(__dirname, 'shop.html'),
        table: resolve(__dirname, 'table.html'),
        recommendations: resolve(__dirname, 'recommendations.html')
      }
    }
  }
});
