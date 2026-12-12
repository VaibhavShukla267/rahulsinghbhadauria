'use client';

import { useState, useEffect } from 'react';
import { getNews } from '@/utils/galleryData';
import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, PlayCircle, Maximize2 } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';
import { NewsModalDetail } from './NewsModalDetail';

export default function RecentNews() {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNews, setSelectedNews] = useState(null);
  const { t, language } = useTranslation();
  const isEn = language === 'en';

  useEffect(() => {
    const fetchNews = async () => {
      const allNews = await getNews();
      setNewsItems(allNews.slice(0, 3));
      setLoading(false);
    };

    fetchNews();
  }, []);

  return (
    <>
      <section className="w-full py-12">
        <div className="flex flex-row justify-between items-end mb-8 border-b border-[#C79A45]/40 pb-4 gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
              <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
              <span>{t('gallery.newsGallery') || "समाचार व प्रेस रिलीज़"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl text-[#1F1B16] leading-tight">
              {t('gallery.recentNews') || "हालिया मुख्य समाचार"}
            </h2>
          </div>
          <Link
            href="/gallery/news"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#641526] hover:text-[#3E0D18] transition-colors duration-150 shrink-0"
          >
            <span>{t('gallery.viewAll') || "सभी देखें"}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array(3).fill(null).map((_, index) => (
              <div key={`skeleton-${index}`} className="bg-[#FDFBF7] rounded-xl border border-[#1F1B16]/10 overflow-hidden">
                <Skeleton className="w-full h-52 bg-[#EFE9DF]" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-6 w-3/4 bg-[#EFE9DF]" />
                  <Skeleton className="h-4 w-full bg-[#EFE9DF]/70" />
                </div>
              </div>
            ))
          ) : (
            newsItems.map((item, index) => (
              <div
                key={index}
                className="group flex cursor-pointer"
                onClick={() => setSelectedNews(item)}
              >
                <Card className="overflow-hidden rounded-xl shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10 hover:border-[#C79A45]/60 transition-colors duration-150 flex flex-col justify-between w-full bg-[#FDFBF7] p-0 gap-0">
                  <div>
                    <div className="relative w-full h-52 bg-[#EFE9DF] overflow-hidden">
                      {item.mediaType === 'video' ? (
                        <div className="relative w-full h-full">
                          <video
                            src={item.mediaUrl}
                            poster={item.thumbnailUrl}
                            className="w-full h-full object-cover"
                            preload="metadata"
                          />
                          <div className="absolute inset-0 bg-[#1F1B16]/35 flex items-center justify-center">
                            <PlayCircle className="w-12 h-12 text-[#FFFFFF]" strokeWidth={1.5} />
                          </div>
                        </div>
                      ) : (
                        <>
                          <Image
                            src={item.mediaUrl}
                            alt={item.title}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                          <div className="absolute inset-0 bg-[#1F1B16]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center justify-center text-[#FFFFFF] text-xs font-medium gap-1.5">
                            <Maximize2 className="w-4 h-4 text-[#E4C77A]" strokeWidth={1.5} />
                            <span>{isEn ? "View Details" : "विवरण देखें"}</span>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg text-[#1F1B16] group-hover:text-[#641526] transition-colors duration-150 line-clamp-2 leading-snug mb-2">
                        {isEn && item.titleEn ? item.titleEn : item.title}
                      </h3>
                      <p className="text-[#5E554A] text-sm line-clamp-3 leading-relaxed">
                        {isEn && item.summaryEn ? item.summaryEn : item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-1 flex items-center gap-1.5 text-sm font-medium text-[#641526]">
                    <span>{isEn ? "Read Details" : "विवरण पढ़ें"}</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                </Card>
              </div>
            ))
          )}
        </div>
      </section>

      <NewsModalDetail
        isOpen={!!selectedNews}
        newsItem={selectedNews}
        onClose={() => setSelectedNews(null)}
      />
    </>
  );
}
