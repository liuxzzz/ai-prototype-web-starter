import { MemoryRouter } from 'react-router-dom'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { AppShell } from './AppShell'

afterEach(cleanup)

describe('AppShell navigation', () => {
  it.each([
    ['模板', '/'],
    ['作品', '/works'],
    ['角色', '/talents'],
    ['个人', '/me'],
  ])('renders the %s entry on desktop and mobile', (label, href) => {
    render(
      <MemoryRouter>
        <AppShell>content</AppShell>
      </MemoryRouter>,
    )

    const links = screen.getAllByRole('link', { name: label })
    expect(links).toHaveLength(2)
    expect(links.every((link) => link.getAttribute('href') === href)).toBe(true)
  })
})
