import { expect, test } from '@playwright/test'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import { build } from './fixture-build.mjs'

const open = createBrowserFixture(
  build,
  new URL('./fixtures/picker-pointer.ts', import.meta.url),
)

for (const multiple of [false, true]) {
  test(`Plain native ${multiple ? 'multiple' : 'single'} select retries only on primary pointer activation`, async ({
    page,
  }) => {
    await open(page, multiple ? { multiple: '' } : {})
    const picker = page.getByLabel('Retryable picker', { exact: true })
    const reads = page.getByRole('status', { name: 'Picker reads' })
    const failures = page.getByRole('status', { name: 'Picker failures' })
    const sourceStatus = page.locator('[data-uninterface-source-state]')
    await expect(picker).toHaveJSProperty('tagName', 'SELECT')
    await expect(picker).toHaveJSProperty('multiple', multiple)
    await expect(reads).toHaveText('0')
    await picker.press('ArrowDown')
    await expect(failures).toHaveText('1')
    await expect(sourceStatus).toHaveText('Entries could not be loaded.')
    await page.keyboard.press('Escape')

    for (const button of ['right', 'middle'] as const) {
      await picker.click({ button })
      await expect(reads).toHaveText('1')
      await expect(sourceStatus).toHaveText('Entries could not be loaded.')
    }

    await picker.click({ button: 'left' })
    await expect(reads).toHaveText('2')
    await expect(failures).toHaveText('1')
    await expect(sourceStatus).toHaveAttribute(
      'data-uninterface-source-state',
      'ready',
    )
    await expect(
      picker.locator('option', { hasText: 'Available choice' }),
    ).toHaveCount(1)
  })
}
