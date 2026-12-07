import '@uninterface/backend/style.css'
import { h, ref } from 'vue'
import {
  createUiEntryControl,
  createUiFieldControl,
  UiField,
  UiMultiSelect,
  UiSelect,
} from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'

async function mountPicker() {
  const multiple = new URLSearchParams(location.search).has('multiple')
  const reads = ref(0)
  const failures = ref(0)
  const control = createUiEntryControl(async () => {
    reads.value++
    if (reads.value === 1) throw new Error('Choices unavailable')
    return [{ key: 'available', label: 'Available choice' }]
  })
  const field = multiple
    ? createUiFieldControl<string[]>([])
    : createUiFieldControl('')
  const app = createUiApplication({
    render: () =>
      h('main', [
        h(UiField, { field, label: 'Retryable picker' }, () => {
          const props = {
            control,
            autoLoad: false,
            'onLoad-error': () => failures.value++,
          }
          return multiple
            ? h(UiMultiSelect, props)
            : h(UiSelect, { ...props, multiple: true })
        }),
        h('output', { 'aria-label': 'Picker reads' }, reads.value),
        h('output', { 'aria-label': 'Picker failures' }, failures.value),
      ]),
  })
  const host = document.createElement('div')
  document.body.append(host)
  await app.ui.ready
  app.mount(host)
}

void mountPicker()
