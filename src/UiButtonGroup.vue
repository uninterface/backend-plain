<script setup lang="ts">
  import {
    UiButtonGroupHost,
    useUiZView,
    type UiButtonGroupViewProps,
  } from '@uninterface/uninterface/backend'

  defineProps<UiButtonGroupViewProps>()
  useUiZView()
</script>
<template>
  <UiButtonGroupHost class="plain-button-group">
    <div :data-orientation="orientation">
      <slot />
    </div>
  </UiButtonGroupHost>
</template>
