"use client";
import { ActivitySquare, HelpingHand, Lock, UserPlus } from "lucide-react";
import Link from "next/link";
import { useTranslation } from '@/contexts/TranslationContext';

const Banner_below_options = () => {
  const { t } = useTranslation();

  const options = [
    {
      name: t('banner.onlineMembership') || "ऑनलाइन सदस्यता",
      icon: UserPlus,
      link: "/join/new"
    },
    {
      name: t('banner.pledgeForm') || "संकल्प पत्र",
      icon: Lock,
      link: "/join/sankalppatra"
    },
    {
      name: t('banner.contribute') || "सहयोग करें",
      icon: HelpingHand,
      link: "/join/help"
    },
    {
      name: t('banner.activeMembers') || "सक्रिय सदस्य",
      icon: ActivitySquare,
      link: "/join/permanent"
    },
  ];

  return (
    <div className="relative -mt-5 sm:-mt-8 z-20 w-full max-w-5xl mx-auto">
      <div className="grid grid-cols-2 sm:grid-cols-4 bg-[#FDFBF7] rounded-xl shadow-[0_8px_24px_rgba(31,27,22,0.08)] border border-[#1F1B16]/10 overflow-hidden divide-x divide-y sm:divide-y-0 divide-[#1F1B16]/8">
        {options.map((option) => {
          const Icon = option.icon;
          return (
            <Link
              key={option.link}
              href={option.link}
              className="flex flex-col items-center justify-center gap-3 py-5 sm:py-6 px-4 text-center hover:bg-[#EFE9DF]/70 transition-colors duration-150 group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C79A45]"
            >
              <div className="w-10 h-10 rounded-lg bg-[#EFE9DF] group-hover:bg-[#641526] flex items-center justify-center transition-colors duration-150 shrink-0">
                <Icon
                  className="w-5 h-5 text-[#641526] group-hover:text-[#FFFFFF] transition-colors duration-150"
                  strokeWidth={1.5}
                />
              </div>
              <span className="font-medium text-sm sm:text-base text-[#1F1B16] group-hover:text-[#641526] leading-snug transition-colors duration-150">
                {option.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Banner_below_options;
