"use client"
import React from "react";
import Container from "@/components/Container";
import { useTranslation } from "../../contexts/TranslationContext";

const PresidentQuote = () => {
  const { t } = useTranslation();

  const sections = [1, 2, 3, 4, 5, 6]
    .map((num) => ({
      heading: t(`president.subheading${num}`),
      body: t(`president.paragraph${num}`),
    }))
    .filter((item) => item.heading);

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="max-w-5xl mx-auto mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{t("common.president") || "संदेश"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {t("president.ideologyHeading")}
          </h1>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-8">
          {/* Portrait Column */}
          <div className="w-full md:w-1/3 shrink-0 bg-[#FDFBF7] rounded-2xl p-4 border border-[#1F1B16]/10 shadow-[0_1px_2px_rgba(31,27,22,0.05)]">
            <div className="relative w-full rounded-xl overflow-hidden bg-[#EFE9DF]">
              <img
                src="/president.png"
                alt={t("president.imageAlt")}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="pt-4 px-1 text-left">
              <p className="text-[#641526] font-medium text-lg leading-snug">
                {t("president.name")}
              </p>
              <p className="text-xs text-[#7B7266] mt-0.5">{t("president.title")}</p>
            </div>
          </div>

          {/* Message Column */}
          <div className="w-full md:w-2/3 bg-[#FDFBF7] rounded-2xl p-6 sm:p-8 border border-[#1F1B16]/10 shadow-[0_1px_2px_rgba(31,27,22,0.05)] text-left">
            <h2 className="text-2xl text-[#641526] mb-4 pb-3 border-b border-[#1F1B16]/8">
              {t("president.messageHeading")}
            </h2>
            <blockquote className="text-[#1F1B16] mb-6 text-base leading-relaxed border-l-2 border-[#C79A45] pl-4">
              {t("president.message")}
            </blockquote>

            <div className="space-y-5 leading-relaxed text-sm sm:text-base">
              {sections.map((section, idx) => (
                <div key={idx}>
                  <h3 className="text-[#641526] text-lg mb-1">
                    {section.heading}
                  </h3>
                  <p className="text-[#5E554A]">{section.body}</p>
                </div>
              ))}

              <div className="mt-8 pt-5 border-t border-[#1F1B16]/8">
                <p className="text-base font-medium text-[#641526] mb-1">
                  {t("president.slogan1")}
                </p>
                <p className="text-sm text-[#7B7266]">{t("president.slogan2")}</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default PresidentQuote;
