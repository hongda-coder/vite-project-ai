<template>
  <div class="dialog-wrapper">
    <div class="content">
      <slot />
    </div>
    <div class="footer">
      <el-button v-if="!hideCancelButton" @click="emit('close')">取消2</el-button>
      <el-button v-if="!hideConfirmButton" type="primary" @click="emit('confirm')">确定</el-button>
    </div>
  </div>
</template>
<script lang="ts" setup>
defineProps<{
  hideCancelButton?: boolean
  hideConfirmButton?: boolean
}>()

const emit = defineEmits<{
  confirm: []
  close: []
}>()
</script>
<style lang="scss" scoped>
.dialog-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  overflow: hidden;
}

.content {
  flex: 1;
  overflow: hidden;
  overflow-y: overlay;
}

.footer {
  text-align: center;
  padding-top: 16px;
  box-shadow: 0 0 6px 0 rgba(0, 0, 0, 0.09);
}
</style>
<style lang="scss">
.elPlus-dialog:has(.inca-confirm-modal-layout) {
  padding: 0 !important;
  
  .elPlus-dialog__header {
    padding-top: 8px;
    padding-bottom: 8px;
  }
  
  .inca-confirm-modal-layout .content {
    padding: 0 16px;
  }
}
</style>
