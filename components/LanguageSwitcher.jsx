"use client"
import React from 'react';
import { useTranslation } from "@/contexts/TranslationContext";

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useTranslation();

  const handleLanguageChange = (event) => {
    setLanguage(event.target.value);
  };

  return (
    <select
      aria-label="Language"
      onChange={handleLanguageChange}
      value={language || "hi"}
      className="h-7 bg-[#641526] text-[#F7F3EA] font-medium text-xs rounded-md px-2 border border-[#C79A45]/35 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C79A45]/50 transition-colors duration-150"
    >
      <option value="en" className="bg-[#FDFBF7] text-[#1F1B16]">English</option>
      <option value="hi" className="bg-[#FDFBF7] text-[#1F1B16]">हिंदी</option>
    </select>
  );
};
