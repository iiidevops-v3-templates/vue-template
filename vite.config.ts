import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    // The CI job shows the results from this file
    reporters: ['default', ['junit', { outputFile: 'test-results/junit.xml' }]],
    // Only with --coverage, as in the CI job
    coverage: { reporter: ['text', 'lcovonly'] },
  },
})
