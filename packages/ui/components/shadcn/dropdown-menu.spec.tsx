import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from './dropdown-menu'

jest.mock('@qtc-repo/common/utils', () => ({
  cn: (...classNames: string[]) => classNames.join(' '),
}))

describe('DropdownMenu Component Testing', () => {
  it('Should renders correctly', () => {
    render(<DropdownMenu>Menu Content</DropdownMenu>)
    const menu = screen.getByText('Menu Content')
    expect(menu).toBeInTheDocument()
  })
})

describe('DropdownMenuLabel', () => {
  it('Should renders with default styles', () => {
    render(
      <DropdownMenu>
        <DropdownMenuLabel>Label</DropdownMenuLabel>
      </DropdownMenu>
    )
    const label = screen.getByText('Label')
    expect(label).toBeInTheDocument()
    expect(label).toHaveClass('px-2 py-1.5 text-sm font-semibold')
  })

  it('Should applies custom className', () => {
    render(
      <DropdownMenu>
        <DropdownMenuLabel className="custom-label">Label</DropdownMenuLabel>
      </DropdownMenu>
    )
    const label = screen.getByText('Label')
    expect(label).toHaveClass('custom-label')
  })
})

describe('DropdownMenuSeparator', () => {
  it('Should renders with default styles', () => {
    render(
      <DropdownMenu>
        <DropdownMenuSeparator />
      </DropdownMenu>
    )
    const separator = screen.getByRole('separator')
    expect(separator).toBeInTheDocument()
    expect(separator).toHaveClass('-mx-1 my-1 h-px bg-muted')
  })
})

describe('DropdownMenuShortcut', () => {
  it('Should renders with default styles', () => {
    render(<DropdownMenuShortcut>Shortcut</DropdownMenuShortcut>)
    const shortcut = screen.getByText('Shortcut')
    expect(shortcut).toBeInTheDocument()
    expect(shortcut).toHaveClass('ml-auto text-xs tracking-widest opacity-60')
  })

  it('Should applies custom className', () => {
    render(<DropdownMenuShortcut className="custom-shortcut">Shortcut</DropdownMenuShortcut>)
    const shortcut = screen.getByText('Shortcut')
    expect(shortcut).toHaveClass('custom-shortcut')
  })

  it('Should display dropdown menu trigger correctly', () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Trigger</DropdownMenuTrigger>
      </DropdownMenu>
    )
    const trigger = screen.getByText('Trigger')
    expect(trigger).toBeInTheDocument()
  })
})
