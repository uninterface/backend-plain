<script setup lang="ts">
  import { UiButtonHost } from '@uninterface/uninterface/backend'
  import { ref } from 'vue'
  import {
    useUiZView,
    useUiToggleButtonPresentation,
    focusUiTarget,
    type UiToggleButtonViewProps,
  } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'

  defineOptions({ inheritAttrs: false })
  const props = defineProps<UiToggleButtonViewProps>()
  defineEmits<{ request: [next: boolean] }>()
  useUiZView()
  const { targetAttrs, width } = useUiToggleButtonPresentation(props)
  const controlSize = useControlSize('UiButton')
  const element = ref<HTMLButtonElement>()
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => element.value,
        () => props.readonly || props.disabled,
      ),
  })
</script>
<template>
  <UiButtonHost
    :status="loading ? loadingLabel : ''"
    status-class="plain-button-status"
    class="plain-button-host"
    :data-ui-button-width="width()"
    :data-ui-control-frame="frame?.owner"
  >
    <button
      ref="element"
      v-bind="targetAttrs()"
      :aria-pressed="pressed"
      @click="$emit('request', !pressed)"
      type="button"
      class="plain-button plain-toggle-button"
      :class="[
        controlSize,
        'plain-color-' + (pressed ? (color ?? 'primary') : 'secondary'),
        { 'plain-variant-icon': iconOnly },
      ]"
    >
      <span
        v-if="loading"
        class="plain-button-indicator"
        aria-hidden="true"
      ></span>
      <span
        v-if="$slots.icon"
        class="plain-button-icon"
        aria-hidden="true"
      >
        <slot name="icon" />
      </span>
      <span
        class="plain-button-label"
        :class="{ 'plain-button-label-hidden': iconOnly }"
      >
        <slot />
      </span>
    </button>
  </UiButtonHost>
</template>
