"use client"
import { ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import React from "react";
import Container from "./Container";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { useTranslation } from "@/contexts/TranslationContext";
import siteConfig from "@/config/siteConfig";

const Footer = () => {
  const { t, language } = useTranslation();
  const isEn = language === "en";

  return (
    <footer className="mt-16 sm:mt-24">
      {/* Upper Main Footer */}
      <div className="bg-[#3E0D18] text-[#F7F3EA] pt-14 pb-12 border-t border-[#C79A45]/30">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

            {/* Organization Info */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 bg-[#C79A45] rounded-[1px] shrink-0" aria-hidden="true" />
                <h2 className="text-2xl text-[#E4C77A] leading-tight">
                  {t("footer.organizationName") || "राहुल सिंह भदौरिया"}
                </h2>
              </div>
              <p className="text-[#F7F3EA]/75 text-sm leading-relaxed">
                {isEn
                  ? "Committed to social justice, public service, and youth empowerment."
                  : "सामाजिक न्याय, जनसेवा एवं युवा अधिकारों के संरक्षण हेतु प्रतिबद्ध।"}
              </p>
              <div className="space-y-3 pt-2 text-sm text-[#F7F3EA]/85">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C79A45] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{siteConfig.address || t("footer.address")}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C79A45] shrink-0" strokeWidth={1.5} />
                  <span>{siteConfig.contactPhone || t("footer.phone")}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C79A45] shrink-0" strokeWidth={1.5} />
                  <span className="break-all">{siteConfig.contactEmail || t("footer.email")}</span>
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col space-y-4">
              <h3 className="text-lg text-[#FFFFFF] border-b border-[#C79A45]/25 pb-2.5">
                {t("footer.quickLinks") || "त्वरित लिंक्स"}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: t("common.home") || "मुख्य पृष्ठ", href: "/" },
                  { label: t("common.gallery") || "गैलरी", href: "/gallery/images" },
                  { label: t("footer.membership") || "ऑनलाइन सदस्यता", href: "/join/new" },
                  { label: t("common.contact") || "संपर्क करें", href: "/contact" },
                ].map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-2 text-[#F7F3EA]/75 hover:text-[#E4C77A] transition-colors duration-150"
                    >
                      <ChevronRight className="w-4 h-4 text-[#C79A45] shrink-0" strokeWidth={1.5} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Links */}
            <div className="flex flex-col space-y-4">
              <h3 className="text-lg text-[#FFFFFF] border-b border-[#C79A45]/25 pb-2.5">
                {t("footer.popularLinks") || "लोकप्रिय खंड"}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: t("common.president") || "संदेश", href: "/president" },
                  { label: t("about.aboutOrg") || "परिचय एवं विचार", href: "/about/organisation" },
                  { label: t("about.ideology") || "हमारी विचारधारा", href: "/about/ideology" },
                  { label: t("about.leadership") || "नेतृत्व टीम", href: "/about/leadership" },
                  { label: t("common.grivences") || "सहायता एवं शिकायत", href: "/grivences" },
                ].map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-2 text-[#F7F3EA]/75 hover:text-[#E4C77A] transition-colors duration-150"
                    >
                      <ChevronRight className="w-4 h-4 text-[#C79A45] shrink-0" strokeWidth={1.5} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Connect */}
            <div className="flex flex-col space-y-4">
              <h3 className="text-lg text-[#FFFFFF] border-b border-[#C79A45]/25 pb-2.5">
                {t("footer.followUs") || "सोशल मीडिया से जुड़ें"}
              </h3>
              <p className="text-sm text-[#F7F3EA]/75 leading-relaxed">
                {isEn
                  ? "Follow for updates on public outreach, events, and initiatives."
                  : "नवीनतम गतिविधियों, जनसंवाद एवं अभियानों की जानकारी हेतु जुड़ें"}
              </p>

              <div className="flex items-center gap-2.5 pt-1">
                {[
                  { label: "Facebook", icon: <FaFacebook className="w-4 h-4" />, href: siteConfig.socialLinks.facebook },
                  { label: "Twitter", icon: <FaTwitter className="w-4 h-4" />, href: siteConfig.socialLinks.twitter },
                  { label: "Instagram", icon: <FaInstagram className="w-4 h-4" />, href: siteConfig.socialLinks.instagram },
                  { label: "YouTube", icon: <FaYoutube className="w-4 h-4" />, href: siteConfig.socialLinks.youtube },
                ].map((s, idx) => (
                  <Link
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="p-2.5 rounded-lg bg-white/8 hover:bg-[#C79A45] text-[#F7F3EA] hover:text-[#1F1B16] border border-[#C79A45]/20 transition-colors duration-150"
                  >
                    {s.icon}
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </Container>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#290810] text-[#F7F3EA]/70 py-4 border-t border-[#C79A45]/15 text-xs sm:text-sm">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <p>
              {t("footer.copyright") || `© ${new Date().getFullYear()} ${siteConfig.organizationNameEn}. सर्वाधिकार सुरक्षित।`}
            </p>
            <p className="text-xs text-[#E4C77A]/70">
              {isEn ? "Rahul Singh Bhadauriya · Uttar Pradesh" : "राहुल सिंह भदौरिया · उत्तर प्रदेश"}
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
