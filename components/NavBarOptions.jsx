"use client"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import Link from "next/link";
import { usePathname } from "next/navigation";
import NavItems from "@/utils/NavItems";
import { ChevronDown, HelpingHand, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from '@/contexts/TranslationContext';

function NavBarOptions() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navItems = NavItems();
    const { t } = useTranslation();

    return (
        <div className="relative">
            {/* Mobile Toggle Button */}
            <button
                aria-label="Toggle Navigation"
                className="md:hidden p-2 text-[#1F1B16] hover:bg-[#EFE9DF] rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A45]"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                {isMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
                <nav className="flex items-center gap-1 lg:gap-2">
                    {navItems.map((item) => {
                        const isLinkActive = item.link && item.link !== "/"
                            ? pathname.startsWith(item.link)
                            : item.link === "/"
                                ? pathname === "/"
                                : false;

                        if (item.content && item.content.length > 0) {
                            return (
                                <DropdownMenu key={item.name}>
                                    <DropdownMenuTrigger
                                        className={`flex items-center gap-2 px-3 py-2 h-9 text-sm font-medium rounded-lg transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A45] ${
                                            isLinkActive
                                                ? "text-[#641526] bg-[#EFE9DF]"
                                                : "text-[#5E554A] hover:text-[#1F1B16] hover:bg-[#EFE9DF]/60"
                                        }`}
                                    >
                                        <span className="flex items-center gap-2">
                                            <span className={isLinkActive ? "text-[#641526]" : "text-[#7B7266]"}>
                                                {item.icon}
                                            </span>
                                            <span>{item.name}</span>
                                        </span>
                                        <ChevronDown className="w-4 h-4 text-[#7B7266]" strokeWidth={1.5} />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="end"
                                        className="w-52 bg-[#FDFBF7] shadow-[0_8px_24px_rgba(31,27,22,0.08)] border border-[#1F1B16]/10 rounded-xl p-1.5 z-50"
                                    >
                                        <DropdownMenuLabel className="text-xs font-medium text-[#7B7266] px-2.5 py-1.5">
                                            {item.name}
                                        </DropdownMenuLabel>
                                        <DropdownMenuSeparator className="bg-[#1F1B16]/8" />
                                        {item.content.map((subItem, idx) => (
                                            <Link href={subItem.link} key={idx}>
                                                <DropdownMenuItem className="cursor-pointer text-sm font-normal text-[#1F1B16] rounded-lg hover:bg-[#EFE9DF] hover:text-[#641526] focus:bg-[#EFE9DF] focus:text-[#641526] px-2.5 py-2 transition-colors duration-150">
                                                    {subItem.name}
                                                </DropdownMenuItem>
                                            </Link>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            );
                        }

                        return (
                            <Link
                                href={item.link || "/"}
                                key={item.name}
                                className={`relative flex items-center gap-2 px-3 py-2 h-9 text-sm font-medium rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A45] ${
                                    isLinkActive
                                        ? "text-[#641526] bg-[#EFE9DF]"
                                        : "text-[#5E554A] hover:text-[#1F1B16] hover:bg-[#EFE9DF]/60"
                                }`}
                            >
                                <span className={isLinkActive ? "text-[#641526]" : "text-[#7B7266]"}>
                                    {item.icon}
                                </span>
                                <span>{item.name}</span>
                                {isLinkActive && (
                                    <span className="w-1.5 h-1.5 bg-[#641526] rounded-[1px] ml-0.5" aria-hidden="true" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Primary Contribution CTA */}
                <Link
                    href="/join/help"
                    className="inline-flex items-center gap-2 bg-[#641526] hover:bg-[#3E0D18] text-[#FFFFFF] px-4 h-9 rounded-lg text-sm font-medium transition-colors duration-150 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C79A45]"
                >
                    <HelpingHand className="w-4 h-4 text-[#E4C77A]" strokeWidth={1.5} />
                    <span>{t('banner.contribute') || "सहयोग करें"}</span>
                </Link>
            </div>

            {/* Mobile Navigation Drawer */}
            {isMenuOpen && (
                <div className="absolute top-full right-0 w-72 bg-[#FDFBF7] shadow-[0_8px_24px_rgba(31,27,22,0.1)] rounded-xl border border-[#1F1B16]/10 p-3 mt-2 md:hidden z-50">
                    <nav className="flex flex-col gap-1">
                        {navItems.map((item) => {
                            if (item.content && item.content.length > 0) {
                                return (
                                    <div key={item.name} className="py-1">
                                        <div className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-[#641526] bg-[#EFE9DF]/70 rounded-lg">
                                            <span className="text-[#641526]">{item.icon}</span>
                                            <span>{item.name}</span>
                                        </div>
                                        <div className="pl-5 space-y-1 mt-1 border-l border-[#C79A45]/40 ml-3">
                                            {item.content.map((subItem, idx) => (
                                                <Link
                                                    href={subItem.link}
                                                    key={idx}
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className="block px-3 py-1.5 text-sm font-normal text-[#5E554A] hover:text-[#641526] hover:bg-[#EFE9DF]/50 rounded-md transition-colors duration-150"
                                                >
                                                    {subItem.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    href={item.link || "/"}
                                    key={item.name}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-[#1F1B16] hover:text-[#641526] hover:bg-[#EFE9DF]/60 rounded-lg transition-colors duration-150"
                                >
                                    <span className="text-[#7B7266]">{item.icon}</span>
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="pt-3 mt-2 border-t border-[#1F1B16]/8">
                        <Link
                            href="/join/help"
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center justify-center gap-2 bg-[#641526] hover:bg-[#3E0D18] text-[#FFFFFF] h-10 px-4 rounded-lg font-medium text-sm transition-colors duration-150"
                        >
                            <HelpingHand className="w-4 h-4 text-[#E4C77A]" strokeWidth={1.5} />
                            <span>{t('banner.contribute') || "सहयोग करें"}</span>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}

export default NavBarOptions;
