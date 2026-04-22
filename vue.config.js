module.exports = {
  publicPath: process.env.NODE_ENV === "production" ? "/" : "/",
  productionSourceMap: false,
  // 开发服务器配置
  devServer: {
    host: '0.0.0.0',
    port: 80,
    open: true,
    proxy: {
      // 接口代理配置
      [process.env.VUE_APP_BASE_API]: {
        target: `http://localhost:8080`,
        changeOrigin: true,
        pathRewrite: {
          ['^' + process.env.VUE_APP_BASE_API]: ''
        }
      }
    },
    disableHostCheck: true
  },
  // Vue CLI 配置
  configureWebpack: {
    name: process.env.VUE_APP_TITLE,
    resolve: {
      alias: {
        '@': require('path').resolve(__dirname, 'src')
      }
    }
  },
  // Webpack 配置
  chainWebpack(config) {
    // 图片加载优化
    config.module
      .rule('images')
      .set('parser', {
        dataUrlCondition: {
          maxSize: 10 * 1024 // 小于 10kb 的图片转 base64
        }
      })
    
    // SVG 加载配置
    config.module
      .rule('svg')
      .exclude.add(require('path').resolve(__dirname, 'src/assets/icons'))
      .end()
    
    config.module
      .rule('icons')
      .test(/\.svg$/)
      .include.add(require('path').resolve(__dirname, 'src/assets/icons'))
      .end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({
        symbolId: 'icon-[name]'
      })
      .end()
    
    // 生产环境配置
    if (process.env.NODE_ENV === 'production') {
      // 移除 console
      config.optimization
        .minimizer('terser')
        .tap(args => {
          args[0].terserOptions.compress.drop_console = true
          return args
        })
    }
  }
}
