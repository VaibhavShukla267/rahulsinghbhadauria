"use client"
import FormComponent from '@/components/JoinFormPermanent'
import Container from '@/components/Container'
import { useTranslation } from '@/contexts/TranslationContext'
import React from 'react'

function Page() {
  const { language } = useTranslation();
  const isEn = language === 'en';

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="max-w-4xl mx-auto mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{isEn ? "Active Membership" : "सक्रिय सदस्यता"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {isEn ? "Active Membership Application" : "सक्रिय सदस्यता आवेदन"}
          </h1>
        </div>
        <FormComponent />
      </Container>
    </div>
  )
}

export default Page
