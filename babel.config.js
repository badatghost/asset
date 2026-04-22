module.exports = {
  presets: [
    [
      '@vue/cli-plugin-babel/preset',
      {
        polyfills: ['es6.promise', 'es6.array.iterator', 'es6.object.assign']
      }
    ]
  ],
  plugins: [
    [
      'import',
      {
        libraryName: 'element-ui',
        customStyleName: (name) => {
          return `element-ui/lib/theme-chalk/${name}.css`
        }
      },
      'element-ui'
    ]
  ]
}
