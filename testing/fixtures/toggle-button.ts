import '@uninterface/backend/style.css'
import { UiIcon, UiToggleButton } from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'
import { h } from 'vue'

export async function mount() {
  const app = createUiApplication({
    render: () =>
      h(
        UiToggleButton,
        { modelValue: true, iconOnly: true },
        {
          default: () => 'Bookmark',
          icon: () => h(UiIcon, { name: 'bookmark' }),
        },
      ),
  })
  await app.ui.ready
  app.mount(document.body.appendChild(document.createElement('div')))
}
