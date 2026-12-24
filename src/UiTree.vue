<script setup lang="ts" generic="T">
  import {
    useUiTreeView,
    useUiZView,
    type UiTreeViewBinding,
    type UiTreeViewSlots,
    type UiTreeViewNode,
  } from '@uninterface/uninterface/backend'
  import ExpandIcon from './icons/expand.vue'
  import CollapseIcon from './icons/collapse.vue'
  import { useControlSize } from './controlSize'
  defineOptions({ inheritAttrs: false })
  const props = defineProps<{ binding: UiTreeViewBinding<T> }>()
  defineSlots<UiTreeViewSlots<T>>()
  const size = useControlSize('UiTree')
  const {
    root,
    uid,
    attributes,
    focus,
    focusIn,
    focusOut,
    click,
    checkInput,
    keydown,
    statusId,
    feedback,
  } = useUiTreeView(() => props.binding)
  defineExpose({ focus })
  useUiZView()
</script>
<template>
  <div
    ref="root"
    class="plain-tree"
    @focusin="focusIn"
    @focusout="focusOut"
    @keydown.capture="keydown"
    @click.capture="click"
  >
    <div
      v-if="binding.empty"
      class="plain-tree-empty"
    >
      <slot name="empty" />
    </div>
    <div
      v-for="status in feedback"
      :key="status.key ?? ''"
      class="plain-tree-status"
    >
      <slot
        name="feedback"
        :id="statusId(status.key)"
        :status="status"
      />
    </div>
    <div
      v-bind="{ ...$attrs, ...attributes }"
      role="tree"
    >
      <div
        v-for="node in binding.visible"
        :key="node.context.key"
        role="treeitem"
        tabindex="-1"
        :aria-level="node.context.depth"
        :aria-expanded="
          node.context.expandable ? node.context.expanded : undefined
        "
        class="plain-tree-row"
        :class="size"
        :style="{ '--plain-tree-depth': node.context.depth - 1 }"
        @click="binding.activate(node.context.key)"
      >
        <span
          class="plain-tree-disclosure"
          data-ui-tree-disclosure
          aria-hidden="true"
          @click.stop="binding.toggle(node.context.key, !node.context.expanded)"
        >
          <component
            v-if="node.context.expandable"
            :is="node.context.expanded ? CollapseIcon : ExpandIcon"
          />
        </span>
        <input
          v-if="binding.selection !== 'none'"
          :type="
            binding.selection === 'single'
              ? (binding.singleSelectionIndicator ?? 'radio')
              : 'checkbox'
          "
          class="plain-checkbox"
          :class="size"
          data-ui-tree-check
          aria-hidden="true"
          tabindex="-1"
          :checked="node.context.selected"
          :indeterminate.prop="node.context.indeterminate"
          :disabled="
            binding.readonly ||
            node.context.disabled ||
            !node.context.selectable
          "
          @mousedown.prevent
          @click.stop
          @change="checkInput($event, node.context)"
        />
        <span
          :data-ui-tree-key="node.context.key"
          class="plain-tree-content"
        >
          <span
            v-if="$slots.icon"
            aria-hidden="true"
            class="plain-tree-icon"
          >
            <slot
              name="icon"
              :item="node.item"
              :context="node.context"
            />
          </span>
          <span class="plain-tree-line">
            <span class="plain-tree-label">
              <slot
                :item="node.item"
                :context="node.context"
              >
                {{ node.context.label }}
              </slot>
            </span>
            <slot
              v-if="node.loading"
              name="loading"
              :id="statusId(node.context.key)"
            />
            <span
              v-if="$slots.end"
              :id="uid + '-end-' + encodeURIComponent(node.context.key)"
              class="plain-tree-end"
            >
              <slot
                name="end"
                :item="node.item"
                :context="node.context"
              />
            </span>
            <slot
              name="actions"
              :item="node.item"
              :context="node.context"
            />
          </span>
          <slot
            name="description"
            :item="node.item"
            :context="node.context"
          />
        </span>
      </div>
    </div>
  </div>
</template>
