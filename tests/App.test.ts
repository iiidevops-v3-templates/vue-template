import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'

import App from '../src/App.vue'

test('greets the world, then the name that is typed', async () => {
  const page = mount(App)
  expect(page.get('h1').text()).toBe('Hello, World!')

  await page.get('input').setValue('<b>Amy</b>')
  expect(page.get('h1').text()).toBe('Hello, <b>Amy</b>!')

  await page.get('input').setValue('')
  expect(page.get('h1').text()).toBe('Hello, World!')
})
