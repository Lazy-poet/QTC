import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Modal } from './Modal'
import { disableScroll, cn } from '@qtc-repo/common/utils'

jest.mock('@qtc-repo/common/utils', () => ({
  disableScroll: jest.fn(),
  enableScroll: jest.fn(),
  cn: jest.fn().mockReturnValue('mock-class-name'),
}))

describe('Modal Testing Component', () => {
  it('Should hide modal content when show prop is false', () => {
    render(
      <Modal open={false} onOpenChange={() => {}} title="Modal Title" body={<p>Modal Body Content</p>} size="default" />
    )

    expect(screen.queryByText('Modal Title')).not.toBeInTheDocument()
    expect(screen.queryByText('Modal Body Content')).not.toBeInTheDocument()
  })

  it('Should not call disableScroll if show is false', () => {
    render(<Modal open={false} onOpenChange={() => {}} title="Modal Title" body="Modal Body Content" />)

    expect(disableScroll).not.toHaveBeenCalled()
  })
})
