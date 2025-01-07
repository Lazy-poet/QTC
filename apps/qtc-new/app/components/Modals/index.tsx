'use client'
import { useSystemValues } from '@/contexts/ValueContext'
import { PDFTYPE } from '@qtc-repo/common/constants'
import React from 'react'
import AuthorizeAgentModal from './648Modal'
import PrivacyModal from './PrivacyModal'
import R40Modal from './R40Modal'
import TermsModal from './TermsModal'

type Props = {}

const Modals = () => {
  const { fileURL } = useSystemValues()
  if (!fileURL) return null
  return (
    <>
      {fileURL === PDFTYPE.PRIVACY_POLICY && <PrivacyModal />}
      {fileURL === PDFTYPE.R40 && <R40Modal />}
      {fileURL === PDFTYPE.AUTHORIZE_AGENT_648 && <AuthorizeAgentModal />}
      {fileURL === PDFTYPE.TERMS_OF_ENGAGEMENT && <TermsModal />}
    </>
  )
}

export default Modals
