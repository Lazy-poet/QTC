import BackdropSpinner from '../components/BackdropSpinner'
import PageShell from '@qtc-repo/ui/components/Layout/PageShell'
import React from 'react'

type Props = {}

const Loading = (props: Props) => {
  return (
    <>
      <PageShell />
      <BackdropSpinner />
    </>
  )
}

export default Loading
