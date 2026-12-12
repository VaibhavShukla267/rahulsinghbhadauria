"use client";
import Image from "next/image";
import React from "react";
import Container from "./Container";
import Link from "next/link";
import NavBarOptions from "./NavBarOptions";
import { useTranslation } from "@/contexts/TranslationContext";

const NavBar = () => {
  const { language } = useTranslation();
  const isEn = language === "en";

  return (
    <div className="py-2.5">
      <Container className="flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-[#C79A45]/70 shrink-0">
            <Image
              src="/favicon.ico"
              alt="Rahul Singh Bhadauriya Logo"
              fill
              sizes="(max-width: 640px) 40px, 48px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-base sm:text-lg text-[#1F1B16] leading-tight">
              {isEn ? "Rahul Singh Bhadauriya" : "राहुल सिंह भदौरिया"}
            </span>
            <span className="text-xs text-[#7B7266] font-normal leading-tight mt-0.5">
              {isEn ? "Official Portal" : "आधिकारिक पोर्टल"}
            </span>
          </div>
        </Link>

        <NavBarOptions />
      </Container>
    </div>
  );
};

export default NavBar;
