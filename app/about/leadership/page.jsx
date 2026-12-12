"use client"
import Container from '@/components/Container';
import { useTranslation } from '@/contexts/TranslationContext';
import React from 'react';

function Page() {
  const { t } = useTranslation();

  const leaders = [
    {
      name: t('leadership.kalamName'),
      role: t('leadership.kalamRole'),
      quote: t('leadership.kalamQuote'),
      tag: t('leadership.kalamTag'),
      image: "/galaryImage/Abdul%20kalam.png"
    },
    {
      name: t('leadership.atalName'),
      role: t('leadership.atalRole'),
      quote: t('leadership.atalQuote'),
      tag: t('leadership.atalTag'),
      image: "/galaryImage/AtalBihari.png"
    },
    {
      name: t('leadership.bhagatName'),
      role: t('leadership.bhagatRole'),
      quote: t('leadership.bhagatQuote'),
      tag: t('leadership.bhagatTag'),
      image: "/galaryImage/Bhagat%20singh.png"
    }
  ];

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{t('leadership.heading')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {t('leadership.subheading')}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className="bg-[#FDFBF7] rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10 flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full aspect-[4/5] bg-[#EFE9DF] overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1F1B16]/85 via-[#1F1B16]/35 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 text-[#FFFFFF]">
                    <span className="inline-block text-[#E4C77A] text-xs font-medium mb-1">
                      {leader.tag}
                    </span>
                    <h2 className="text-xl text-[#FFFFFF] leading-tight">
                      {leader.name}
                    </h2>
                    <p className="text-xs text-[#F7F3EA]/80 mt-0.5">
                      {leader.role}
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-[#5E554A] text-sm leading-relaxed border-l-2 border-[#C79A45] pl-3.5">
                    "{leader.quote}"
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[#1F1B16]/8 flex items-center justify-between text-xs font-medium text-[#7B7266]">
                <span>{t('leadership.badge')}</span>
                <span className="w-1.5 h-1.5 rounded-[1px] bg-[#641526]" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Page;
