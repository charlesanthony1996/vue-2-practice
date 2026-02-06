// import { defineConfig } from 'vite'
// import { createVuePlugin } from 'vite-plugin-vue2'
// import Vue2ScriptSetup from 'vite-plugin-vue2-script-setup'
// import path from 'path'

// export default defineConfig({
//   plugins: [createVuePlugin(), Vue2ScriptSetup()],
//   resolve: {
//     alias: {
//       '@': path.resolve(__dirname, './src'),
//       process: 'process/browser',
//     },
//   },
//   define: {
//     'process.env': {},
//   },
//   server: {
//     port: 8080,
//   },
// })


import { defineConfig } from 'vite'
import { createVuePlugin } from 'vite-plugin-vue2'
import Vue2ScriptSetup from 'unplugin-vue2-script-setup/vite'
import path from 'path'

export default defineConfig({
  plugins: [
    createVuePlugin(),
    Vue2ScriptSetup(), // ✅ correct plugin name and import
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      process: 'process/browser', // for legacy env support
    },
  },
  define: {
    'process.env': {},
  },
  server: {
    port: 8080,
  },
})
