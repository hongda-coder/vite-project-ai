<template>
  <div>
    <el-dialog
      v-for="(modal, index) in modals"
      :key="index"
      v-model="modal.show"
      :title="modal.title"
      :width="modal.width"
      :style="getDialogStyle(modal)"
      class="global-modal"
      align-center
      append-to-body
      destroy-on-close
    >
      <component :is="modal.component" v-bind="modal.componentProps" v-on="modal.componentEvents" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { modals } from '../utils/utils'

const getDialogStyle = (modal: Record<string, any>) => {
  const currentHeight = typeof modal.height === 'number' ? `${modal.height}px` : modal.height || '80%'
  const customStyle = typeof modal.style === 'object' && modal.style !== null ? modal.style : {}
  return {
    ...customStyle,
    '--modal-height': currentHeight,
  }
}
</script>

<style lang="scss">
.global-modal {
  margin: 0;
  height: var(--modal-height, 80vh);
  max-height: 80vh;
  display: flex;
  flex-direction: column;

  .el-dialog__body {
    flex: 1;
    min-height: 0;
    overflow: auto;
  }
}
</style>
