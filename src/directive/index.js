/**
 * 全局指令
 * 
 * 提供自定义指令
 */

export default {
  // 权限指令
  permission: {
    inserted(el, binding) {
      const { value } = binding
      const permissions = JSON.parse(localStorage.getItem('permissions') || '[]')
      
      if (value && value instanceof Array && value.length > 0) {
        const hasPermission = permissions.some(permission => {
          return value.includes(permission)
        })
        
        if (!hasPermission) {
          el.parentNode && el.parentNode.removeChild(el)
        }
      } else {
        throw new Error('权限指令格式: v-permission="[\'admin\', \'editor\']"')
      }
    }
  },
  
  // 点击外部指令
  clickOutside: {
    inserted(el, binding) {
      el.clickOutsideEvent = (event) => {
        if (!(el === event.target || el.contains(event.target))) {
          binding.value(event)
        }
      }
      document.addEventListener('click', el.clickOutsideEvent)
    },
    unbind(el) {
      document.removeEventListener('click', el.clickOutsideEvent)
    }
  }
}
