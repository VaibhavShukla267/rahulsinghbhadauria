"use client"
import React from 'react';
import Image from 'next/image';
import Container from '@/components/Container';
import { useTranslation } from '@/contexts/TranslationContext';

function Page() {
  const { t, language } = useTranslation();
  const isEn = language === 'en';

  return (
    <div className="py-12 sm:py-16">
      <Container>
        {/* Page Header */}
        <div className="max-w-4xl mx-auto mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{t('aboutPage.title') || "परिचय एवं विचार"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {t('aboutPage.organizationName') || "राहुल सिंह भदौरिया"}
          </h1>
          <p className="text-sm text-[#5E554A] mt-2">
            {isEn
              ? "Dedicated to public service, social justice, and youth empowerment"
              : "जनसेवा, सामाजिक न्याय एवं युवा सशक्तिकरण का संकल्प"}
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Portrait & Quote Intro */}
          <div className="bg-[#FDFBF7] rounded-2xl p-6 sm:p-8 border border-[#1F1B16]/10 shadow-[0_1px_2px_rgba(31,27,22,0.05)] flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
            <div className="relative w-44 h-56 shrink-0 rounded-xl overflow-hidden border border-[#1F1B16]/10 bg-[#EFE9DF]">
              <Image
                src="/AboutMe.png"
                alt="Rahul Singh Bhadauriya"
                fill
                sizes="176px"
                className="object-cover object-top"
                priority
              />
            </div>
            <div className="space-y-3 text-left">
              <div>
                <h2 className="text-2xl text-[#641526]">
                  {isEn ? "Rahul Singh Bhadauriya" : "राहुल सिंह भदौरिया"}
                </h2>
                <p className="text-xs font-medium text-[#7B7266] mt-0.5">
                  {isEn ? "Youth Leader & Social Worker" : "युवा समाज सेवी एवं जननेता"}
                </p>
              </div>
              <p className="text-[#1F1B16] text-base leading-relaxed border-l-2 border-[#C79A45] pl-4">
                {isEn
                  ? "Always dedicated to protecting the rights of every section of society, empowering youth to be self-reliant, and upholding constitutional values."
                  : "समाज के प्रत्येक वर्ग के अधिकारों की रक्षा, युवाओं को आत्मनिर्भर बनाने और संवैधानिक मूल्यों की रक्षा हेतु सदैव समर्पित।"}
              </p>
            </div>
          </div>

          {/* Editorial Paragraphs */}
          <div className="bg-[#FDFBF7] rounded-2xl p-6 sm:p-10 border border-[#1F1B16]/10 shadow-[0_1px_2px_rgba(31,27,22,0.05)] space-y-5 text-[#1F1B16]/90 leading-relaxed text-left text-base sm:text-[17px]">
            {Array.isArray(t('aboutPage.content')) ? (
              t('aboutPage.content').map((para, idx) => (
                <p key={idx} className="border-b border-[#1F1B16]/6 pb-5 last:border-b-0 last:pb-0">
                  {para}
                </p>
              ))
            ) : (
              <p>{t('aboutPage.content')}</p>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Page;
