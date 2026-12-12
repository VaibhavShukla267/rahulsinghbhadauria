"use client"
import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';
import siteConfig from '@/config/siteConfig';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const recentFacebookPosts = [
  {
    image: "/galaryNews/newspaper1.png",
    textHi: "सामाजिक न्याय, शिक्षा और जनसेवा के संकल्प के साथ जनसंवाद अभियान।",
    textEn: "Public outreach campaign committed to social justice, education, and civic service.",
    metaHi: "जनसेवा अभियान",
    metaEn: "Public Service",
  },
  {
    image: "/galaryImage/RSB%20IG%201.png",
    textHi: "युवाओं के रोजगार, शिक्षा और अवसरों के लिए निरंतर प्रयास।",
    textEn: "Continuous efforts for youth employment, education, and equal opportunities.",
    metaHi: "युवा संवाद",
    metaEn: "Youth Outreach",
  },
  {
    image: "/galaryNews/newspaper2.png",
    textHi: "क्षेत्रीय विकास एवं जनसमस्याओं के त्वरित निस्तारण हेतु विशेष पहल।",
    textEn: "Focused initiative for regional development and timely grievance resolution.",
    metaHi: "प्रेस कवरेज",
    metaEn: "Press Coverage",
  },
];

const recentInstagramPosts = [
  {
    image: "/galaryImage/RSB%20IG%201.png",
    textHi: "जनसंवाद और युवा सशक्तिकरण — हर आवाज़ को मंच और सम्मान।",
    textEn: "Public outreach and youth empowerment — giving every voice a platform.",
    metaHi: "@rsb27official",
    metaEn: "@rsb27official",
  },
  {
    image: "/galaryImage/RSB%20Story.png",
    textHi: "सेवा, समर्पण और सम्मान के साथ समाज के हर वर्ग के लिए निरंतर कार्य।",
    textEn: "Working continuously for every section of society with service and dedication.",
    metaHi: "@rsb27official",
    metaEn: "@rsb27official",
  },
  {
    image: "/galaryImage/RSB.png",
    textHi: "शिक्षित और जागरूक युवा ही मजबूत समाज की नींव हैं।",
    textEn: "Educated and aware youth are the foundation of a stronger society.",
    metaHi: "@rsb27official",
    metaEn: "@rsb27official",
  },
];

const recentTwitterPosts = [
  {
    image: "/AboutMe.png",
    textHi: "आज देश को नेताओं की नहीं, नेतृत्व की जरूरत है — राजनीति सत्ता नहीं, जिम्मेदारी है।",
    textEn: "Today, the country needs leadership, not just leaders — politics is responsibility, not power.",
    metaHi: "@rsb27official",
    metaEn: "@rsb27official",
  },
  {
    image: "/galaryNews/newspaper3.png",
    textHi: "शिक्षा, रोजगार, विकास और सामाजिक एकता ही मजबूत भारत की नींव हैं।",
    textEn: "Education, employment, development, and social unity are the foundation of a stronger India.",
    metaHi: "@rsb27official",
    metaEn: "@rsb27official",
  },
  {
    image: "/president.png",
    textHi: "जनसेवा ही मेरा धर्म, और आपका विश्वास ही मेरी ताकत।",
    textEn: "Public service is my duty, and your trust is my strength.",
    metaHi: "@rsb27official",
    metaEn: "@rsb27official",
  },
];

function TwitterWidget() {
  const { t, language } = useTranslation();
  const isEn = language === "en";

  const feeds = [
    {
      title: isEn ? "Rahul Singh Bhadauriya" : "राहुल सिंह भदौरिया",
      handle: "facebook.com/rsb27official",
      icon: FaFacebook,
      href: siteConfig.socialLinks.facebook,
      cta: isEn ? "View on Facebook" : "फेसबुक पर देखें",
      posts: recentFacebookPosts,
    },
    {
      title: isEn ? "Rahul Singh Bhadauriya" : "राहुल सिंह भदौरिया",
      handle: "@rsb27official",
      icon: FaInstagram,
      href: siteConfig.socialLinks.instagram,
      cta: isEn ? "View on Instagram" : "इंस्टाग्राम पर देखें",
      posts: recentInstagramPosts,
    },
    {
      title: isEn ? "Rahul Singh Bhadauriya" : "राहुल सिंह भदौरिया",
      handle: "@rsb27official",
      icon: FaTwitter,
      href: siteConfig.socialLinks.twitter,
      cta: isEn ? "Follow on X (Twitter)" : "X (ट्विटर) पर जुड़ें",
      posts: recentTwitterPosts,
    },
  ];

  return (
    <section className="w-full py-12">
      {/* Signature Section Header */}
      <div className="flex flex-row justify-between items-end mb-8 border-b border-[#C79A45]/40 pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{t('footer.followUs') || "सोशल मीडिया"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl text-[#1F1B16] leading-tight">
            {t('social.Heading1') || "जनसंवाद से जुड़ें"}
          </h2>
        </div>
      </div>

      {/* 3-Column Scrollable Social Feeds */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {feeds.map((feed, feedIdx) => {
          const Icon = feed.icon;
          return (
            <div
              key={feedIdx}
              className="w-full h-[500px] flex flex-col justify-between p-5 bg-[#FDFBF7] rounded-xl shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10"
            >
              {/* Card Header */}
              <div className="flex items-center gap-3 pb-3.5 border-b border-[#1F1B16]/8 shrink-0">
                <div className="w-10 h-10 bg-[#641526] rounded-lg flex items-center justify-center text-[#E4C77A] shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-medium text-[#1F1B16] truncate leading-tight">
                    {feed.title}
                  </h3>
                  <p className="text-xs text-[#7B7266] mt-0.5 truncate">{feed.handle}</p>
                </div>
              </div>

              {/* Scrollable Posts */}
              <div className="my-3 flex-1 overflow-y-auto civic-scroll pr-1.5 space-y-3">
                {feed.posts.map((post, idx) => (
                  <a
                    key={idx}
                    href={feed.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg border border-[#1F1B16]/10 bg-[#FFFFFF] hover:border-[#C79A45]/70 overflow-hidden transition-colors duration-150"
                  >
                    <div className="p-3 space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-[#7B7266]">
                        <span className="font-medium text-[#641526]">
                          {feed.title}
                        </span>
                        <span>{isEn ? post.metaEn : post.metaHi}</span>
                      </div>
                      <p className="text-xs text-[#1F1B16] leading-relaxed">
                        {isEn ? post.textEn : post.textHi}
                      </p>
                    </div>
                    <div className="relative w-full aspect-[16/9] bg-[#EFE9DF] border-t border-[#1F1B16]/8">
                      <Image
                        src={post.image}
                        alt={isEn ? post.metaEn : post.metaHi}
                        fill
                        sizes="320px"
                        className="object-cover object-top"
                        unoptimized
                      />
                    </div>
                  </a>
                ))}
              </div>

              {/* Action Button */}
              <a
                href={feed.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full shrink-0 inline-flex items-center justify-center gap-2 h-10 bg-[#641526] hover:bg-[#3E0D18] text-[#FFFFFF] font-medium text-sm rounded-lg transition-colors duration-150 active:scale-[0.98]"
              >
                <span>{feed.cta}</span>
                <ArrowUpRight className="w-4 h-4 text-[#E4C77A]" strokeWidth={1.5} />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default TwitterWidget;
