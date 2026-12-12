"use client"
import { Mail, Phone, Facebook, Twitter, Instagram } from "lucide-react";
import Link from "next/link";
import Container from "./Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import siteConfig from "@/config/siteConfig";

const TopStrip = () => {
  return (
    <div className="bg-[#3E0D18] text-[#F7F3EA] py-2 text-xs sm:text-sm border-b border-[#C79A45]/20">
      <Container>
        <div className="flex flex-row items-center justify-between gap-4">
          {/* Left Section - Contact Info */}
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="hidden sm:flex items-center gap-2 text-[#F7F3EA]/85 hover:text-[#E4C77A] transition-colors duration-150"
            >
              <Mail className="w-4 h-4 text-[#C79A45]" strokeWidth={1.5} />
              <span className="truncate">{siteConfig.contactEmail}</span>
            </a>
            <a
              href={`tel:${siteConfig.contactPhone}`}
              className="flex items-center gap-2 text-[#F7F3EA]/85 hover:text-[#E4C77A] transition-colors duration-150"
            >
              <Phone className="w-4 h-4 text-[#C79A45]" strokeWidth={1.5} />
              <span>{siteConfig.contactPhone}</span>
            </a>
          </div>

          {/* Right Section - Social Media & Language Switcher */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-1 border-r border-[#C79A45]/25 pr-3 sm:pr-4">
              <Link
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-1.5 rounded-md text-[#F7F3EA]/80 hover:bg-white/10 hover:text-[#E4C77A] transition-colors duration-150"
              >
                <Facebook className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href={siteConfig.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="p-1.5 rounded-md text-[#F7F3EA]/80 hover:bg-white/10 hover:text-[#E4C77A] transition-colors duration-150"
              >
                <Twitter className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-1.5 rounded-md text-[#F7F3EA]/80 hover:bg-white/10 hover:text-[#E4C77A] transition-colors duration-150"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>

            <LanguageSwitcher />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default TopStrip;
