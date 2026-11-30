import '@uninterface/backend/style.css'
import { UiBadge, type UiBadgeVariant } from '@uninterface/uninterface'
import { createApp, h, ref } from 'vue'

const variant = ref<UiBadgeVariant>('outline')
const treatments = ['filled', 'soft', 'outline'] as const
const host = document.createElement('div')
document.body.append(host)

createApp({
  render: () =>
    h('main', [
      h(
        UiBadge,
        {
          color: 'warning',
          variant: variant.value,
          'data-testid': 'changing-badge',
          'data-variant': 'filled',
        },
        { default: () => 'Waiting' },
      ),
      h(
        UiBadge,
        {
          color: 'warning',
          'data-testid': 'default-badge',
          'data-variant': 'soft',
        },
        { default: () => 'Needs review' },
      ),
      ...treatments.map((treatment) =>
        h(
          'button',
          {
            type: 'button',
            onClick: () => (variant.value = treatment),
          },
          `Use ${treatment}`,
        ),
      ),
    ]),
}).mount(host)
