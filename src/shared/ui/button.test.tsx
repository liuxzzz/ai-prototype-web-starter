import { ArrowRight } from 'lucide-react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button } from './button'

describe('Button', () => {
  it('slots exactly one element when rendered as a child', () => {
    render(
      <Button asChild>
        <a href="/target">
          打开页面
          <ArrowRight />
        </a>
      </Button>,
    )

    expect(screen.getByRole('link', { name: '打开页面' })).toHaveAttribute('href', '/target')
  })
})
