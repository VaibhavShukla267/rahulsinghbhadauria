"use client"
import React from 'react'
import Container from '@/components/Container'
import SankalpPatra from '@/components/SankalpPatra'
import { useTranslation } from '@/contexts/TranslationContext'

function Page() {
  const { language } = useTranslation();
  const isEn = language === 'en';

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="max-w-4xl mx-auto mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{isEn ? "Pledge" : "प्रतिज्ञा"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {isEn ? "Sankalp Patra (Pledge)" : "संकल्प पत्र"}
          </h1>
        </div>
        <SankalpPatra />
      </Container>
    </div>
  )
}

export default Page
