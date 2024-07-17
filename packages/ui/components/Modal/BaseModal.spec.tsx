import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import BaseModal from './BaseModal'
import { disableScroll, enableScroll } from '@qtc-repo/common/utils'
import { Button } from '../Button'

jest.mock('@qtc-repo/common/utils', () => ({
  disableScroll: jest.fn(),
  enableScroll: jest.fn(),
}))

describe('BaseModal Testing Component', () => {
  it('Should hide modal content when show prop is false', () => {
    render(
      <BaseModal show={false} onClose={() => {}} title="Modal Title" body={<p>Modal Body Content</p>} size="default" />
    )

    expect(screen.queryByText('Modal Title')).not.toBeInTheDocument()
    expect(screen.queryByText('Modal Body Content')).not.toBeInTheDocument()
  })

  it('Should not call disableScroll if show is false', () => {
    render(<BaseModal show={false} onClose={() => {}} title="Modal Title" body="Modal Body Content" />)

    expect(disableScroll).not.toHaveBeenCalled()
  })
})
