"use client";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useTranslation } from '@/contexts/TranslationContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function AboutUs() {
  const { t, language } = useTranslation();
  const isEn = language === "en";

  return (
    <section className="my-12 sm:my-16 lg:my-20">
      <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-8 lg:gap-12">

        {/* Left Column - Portrait */}
        <div className="w-full lg:w-5/12 flex flex-col items-center justify-center shrink-0">
          <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#1F1B16]/10 shadow-[0_8px_24px_rgba(31,27,22,0.06)] bg-[#EFE9DF]">
            <Image
              src="/AboutMe.png"
              alt="Rahul Singh Bhadauriya"
              fill
              sizes="(max-width: 1024px) 100vw, 380px"
              className="object-cover object-top"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1F1B16]/80 via-[#1F1B16]/30 to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-5 right-5 text-[#FFFFFF]">
              <p className="font-medium text-lg leading-snug">
                {isEn ? "Rahul Singh Bhadauriya" : "राहुल सिंह भदौरिया"}
              </p>
              <p className="text-[#E4C77A] text-xs font-normal mt-0.5">
                {isEn ? "Youth Leader & Social Worker" : "युवा नेता एवं समाजसेवी"}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Editorial Biography Card */}
        <div className="w-full lg:w-7/12 bg-[#FDFBF7] rounded-2xl p-6 sm:p-10 border border-[#1F1B16]/10 shadow-[0_1px_2px_rgba(31,27,22,0.05)] flex flex-col justify-between">
          <div>
            {/* Signature section header */}
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#C79A45]/40 mb-5">
              <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
              <span className="text-sm font-medium text-[#7B7266]">
                {t('about.aboutOrg') || "परिचय एवं विचार"}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl text-[#641526] leading-tight mb-3">
              {t('about.orgName') || "राहुल सिंह भदौरिया"}
            </h2>
            <div className="w-12 h-0.5 bg-[#C79A45] mb-6" aria-hidden="true" />

            {/* Description Paragraphs */}
            <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-left">
              <p className="text-[#1F1B16]">
                {t('about.description1')}
              </p>

              {t('about.description2') && (
                <p className="text-[#5E554A]">
                  {t('about.description2')}
                </p>
              )}
            </div>
          </div>

          {/* Bottom Signature & Read More */}
          <div className="mt-8 pt-6 border-t border-[#1F1B16]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#1F1B16]">
                {isEn ? "Rahul Singh Bhadauriya" : "राहुल सिंह भदौरिया"}
              </p>
              <p className="text-xs text-[#7B7266] mt-0.5">
                {isEn ? "Lucknow · Kanpur, Uttar Pradesh" : "लखनऊ · कानपुर, उत्तर प्रदेश"}
              </p>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <button className="inline-flex items-center justify-center gap-2 bg-[#641526] hover:bg-[#3E0D18] text-[#FFFFFF] px-5 h-11 rounded-lg font-medium text-sm transition-colors duration-150 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A45]">
                  <span>{t('about.readMore') || "और पढ़ें"}</span>
                  <ChevronRight className="w-4 h-4 text-[#E4C77A]" strokeWidth={1.5} />
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl p-6 sm:p-8 bg-[#FDFBF7] border border-[#1F1B16]/10">
                <DialogHeader className="border-b border-[#C79A45]/35 pb-4 mb-4">
                  <DialogTitle className="text-2xl sm:text-3xl text-[#641526] flex items-center gap-2.5">
                    <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
                    <span>{t('dialog.title') || "राहुल सिंह भदौरिया"}</span>
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4 text-[#5E554A] leading-relaxed text-left text-base">
                  {Array.isArray(t('dialog.content')) ? (
                    t('dialog.content').map((para, idx) => (
                      <p key={idx} className="whitespace-pre-line border-b border-[#1F1B16]/6 pb-4 last:border-b-0 last:pb-0">
                        {para}
                      </p>
                    ))
                  ) : (
                    <p className="whitespace-pre-line">
                      {t('dialog.content')}
                    </p>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

      </div>
    </section>
  );
}
