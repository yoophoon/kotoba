import { defineConfig } from 'vite'
import { join } from 'path'
import react from '@vitejs/plugin-react'
import electron from 'vite-plugin-electron'

// 获取项目 package.json 的数据
// PACKAGE_JSON.host  定义开发服务器的主机
// PACKAGE_JSON.port  定义开发服务器的端口
import fs from 'fs'
import path from 'path'
const PACKAGE_JSON_PATH = path.join(import.meta.dirname, 'package.json')
const PACKAGE_JSON:PackageJsonC = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH,'utf8'))
// join(import.meta.dirname, PACKAGE_JSON.viteConfig.server.open)

console.log(import.meta.filename, join(import.meta.dirname, PACKAGE_JSON.viteConfig.server.open));


/**
 * 根据 PACKAGE_JSON.viteConfig.plugins 的元素加载插件
 * @param PACKAGE_JSON package.json数据
 * @returns PACKAGE_JSON.viteConfig.plugins元素对应的插件数组
 */
function setPlugins(PACKAGE_JSON:PackageJsonC){
  const plugins = []
  // 是否使用 react 插件
  if(PACKAGE_JSON.viteConfig.plugins.includes('react'))
    plugins.push(react())
  // 是否使用 vite-plugin-electron 插件
  if(PACKAGE_JSON.viteConfig.plugins.includes('vite-plugin-electron'))
    plugins.push(electron({
      entry:['./src/electron/main.ts', './src/electron/preload.ts']
    }))
  
  return plugins
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  publicDir: PACKAGE_JSON.viteConfig.publicDir,
  resolve:{
    alias:{
      '@tools': path.join(import.meta.dirname, 'src/tools')
    }
  },
  server: {
    host: PACKAGE_JSON.viteConfig.server.host,
    port: PACKAGE_JSON.viteConfig.server.port,
    // open: PACKAGE_JSON.viteConfig.server.open,
  },
  build:{
    rollupOptions:{
      input:{
        index: join(import.meta.dirname, PACKAGE_JSON.viteConfig.server.open),
        userManager: join(import.meta.dirname, 'pages', 'userManager.html'),
      },
      output:{
        dir: join(import.meta.dirname, PACKAGE_JSON.viteConfig.buildDir.pages),
        assetFileNames: 'assets/[name]-[hash].[ext]', // 静态资源
        chunkFileNames: 'js/[name]-[hash].js', // 代码分割中产生的 chunk
        entryFileNames: 'js/[name]-[hash].js', // 指定 chunks 的入口文件
        compact: true,
        manualChunks: (id: string) => {
          if (id.includes('node_modules')) {
            return id
              .toString()
              .split('node_modules/')[1]
              .split('/')[0]
              .toString() // 拆分多个 vendors
          }
        },
      },
    },
  },
  plugins: setPlugins(PACKAGE_JSON),
})
