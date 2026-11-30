<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import type { UiBadgeViewProps } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  defineProps<UiBadgeViewProps>()
  const controlSize = useControlSize('UiBadge')
</script>
<template>
  <span
    class="plain-badge"
    :class="[
      controlSize,
      {
        'plain-badge-filled': variant === 'filled',
        'plain-badge-soft': variant === 'soft',
      },
    ]"
    :style="{ '--plain-badge-color': `var(--plain-${color})` }"
  >
    <slot />
  </span>
</template>

<style scoped>
  .plain-badge {
    color: var(--plain-badge-color);
  }
  .plain-badge.plain-badge-filled {
    background: var(--plain-badge-color);
    color: var(--plain-on-color);
    border-color: transparent;
  }
  .plain-badge.plain-badge-soft {
    background: color-mix(in srgb, currentColor 10%, var(--plain-surface));
    border-color: transparent;
  }
  .plain-badge.plain-size-small {
    font-size: 0.75em;
    padding-inline: 0.3em;
  }
  .plain-badge.plain-size-large {
    font-size: 1em;
    padding: 0.15em 0.5em;
  }
</style>
