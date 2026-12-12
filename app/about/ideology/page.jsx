"use client"
import React from 'react';
import Container from '@/components/Container';
import { useTranslation } from '@/contexts/TranslationContext';

function Page() {
  const { t } = useTranslation();

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="max-w-4xl mx-auto mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{t('common.about') || "हमारे बारे में"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {t('ideology.heading')}
          </h1>
        </div>

        <div className="max-w-4xl mx-auto bg-[#FDFBF7] rounded-2xl p-6 sm:p-10 border border-[#1F1B16]/10 shadow-[0_1px_2px_rgba(31,27,22,0.05)]">
          <h2 className="text-2xl sm:text-3xl text-[#641526] mb-6">
            {t('ideology.heading2')}
          </h2>
          <blockquote className="border-l-2 border-[#C79A45] pl-5 sm:pl-6 py-1 text-base sm:text-lg text-[#1F1B16]/90 leading-relaxed">
            {t('ideology.para')}
          </blockquote>
        </div>
      </Container>
    </div>
  );
}

export default Page;
