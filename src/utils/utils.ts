import { defineAsyncComponent, markRaw, reactive, ref, watchEffect } from 'vue'
import { ElDialog } from 'element-plus'

// 提取ElDialog的props类型
type ElDialogProps = InstanceType<typeof ElDialog>['$props']

/*
* ModalOptions 类型定义了打开模态框时可以配置的各种选项。
*/
export interface ModalOptions extends ElDialogProps, Record<string, any> {
  title?: string // 模态框标题，默认为空
  component: any // 异步加载组件函数
  width?: string | number // 宽度，默认值根据样式决定
  height?: string | number // 高度，默认值根据样式决定
  componentProps?: Record<string, any> // 组件属性
  componentEvents?: Record<string, any> // 组件事件
  show?: boolean // 是否显示，默认为false
  style?: string | Record<string, any> // 自定义样式
}

// 存储所有模态框实例的引用
export const modals = ref<ModalOptions[]>([])

export function openModal(modalOptions: ModalOptions): number {
  // 处理组件异步加载
  const getComponent = (component: any): any => {
    if (typeof component === 'function') {
      return defineAsyncComponent(component)
    }

    return component
  }

  // 合并组件属性，添加默认的onClose事件处理函数
  const getComponentProps = (componentProps: Record<string, any>) => {
    return Object.assign(componentProps || {}, {
      onClose: () => (modal.show = false),
    })
  }

  // 创建一个新的响应式对象，包含传入的modalOptions及默认设置
  const modal: any = reactive({
    ...modalOptions,
    show: true, // 默认显示
    title: modalOptions.title, // 标题
    component: markRaw(Object.assign({}, getComponent(modalOptions.component))), // 使用shallowRef包装异步组件
    width: modalOptions.width || '520px', // 宽度
    height: modalOptions.height || '80%', // 默认高度80%
    componentProps: getComponentProps(modalOptions.componentProps || {}),
    componentEvents: modalOptions.componentEvents || {},
  })

  // 监听newOptions.show的变化，当show变为false时，移除该模态框并停止监听
  const stop = watchEffect(() => {
    if (!modal.show) {
      modals.value.splice(modals.value.indexOf(modal), 1) // 从modals数组中移除
      stop() // 停止watchEffect监听
    }
  })

  // 将新的模态框实例添加到modals数组中
  modals.value.push(modal)

  // 返回新模态框在modals数组中的索引位置
  return modals.value.indexOf(modal)
}