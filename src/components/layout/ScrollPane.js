/**
 * ScrollPane 组件
 * 
 * 标签栏滚动容器
 */

export default {
  name: 'ScrollPane',
  data() {
    return {
      left: 0
    }
  },
  methods: {
    handleScroll(e) {
      const event = e || window.event
      const scrollLeft = event.target.scrollLeft || 0
      this.left = scrollLeft
    },
    moveToTarget(currentTag) {
      const containerWidth = this.$refs.scrollContainer.offsetWidth
      const tagList = this.$refs.tagWrapper.querySelectorAll('.tags-view-item')
      
      let firstTag = null
      let lastTag = null
      
      if (tagList.length > 0) {
        firstTag = tagList[0]
        lastTag = tagList[tagList.length - 1]
      }
      
      if (firstTag) {
        if (currentTag.offsetLeft < this.left) {
          this.$refs.scrollContainer.scrollTo(currentTag.offsetLeft - 50, 0)
        }
      }
      
      if (lastTag) {
        if (currentTag.offsetLeft + currentTag.offsetWidth > this.left + containerWidth) {
          this.$refs.scrollContainer.scrollTo(
            currentTag.offsetLeft - containerWidth + currentTag.offsetWidth + 100,
            0
          )
        }
      }
    }
  },
  render() {
    return (
      <div ref="scrollContainer" class="scroll-container" onScroll={this.handleScroll}>
        <div ref="tagWrapper" class="tag-wrapper">
          {this.$slots.default}
        </div>
      </div>
    )
  }
}
