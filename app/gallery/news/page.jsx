"use client"
import { getNews } from '@/utils/galleryData'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Container from '@/components/Container'
import { Skeleton } from "@/components/ui/skeleton"
import { ArrowRight, Maximize2, PlayCircle } from 'lucide-react'
import { useTranslation } from '@/contexts/TranslationContext'
import { NewsModalDetail } from '@/components/NewsModalDetail'

function NewsGalleryPage() {
  const { t, language } = useTranslation();
  const isEn = language === 'en';
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedNews, setSelectedNews] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await getNews();
        if (!res || res.length === 0) {
          setError('No news articles found.');
        } else {
          setNewsItems(res);
        }
      } catch (err) {
        setError('Failed to load news articles.');
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (error) {
    return (
      <div className="py-24 flex items-center justify-center">
        <Container>
          <div className="text-center bg-[#FDFBF7] rounded-xl border border-[#1F1B16]/10 p-8 max-w-md mx-auto">
            <p className="text-sm text-[#dc2626]">{error}</p>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <>
      <div className="py-12 sm:py-16">
        <Container>
          <div className="mb-8 border-b border-[#C79A45]/40 pb-4">
            <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
              <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
              <span>{t('common.gallery') || "गैलरी"}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
              {t('gallery.newsGallery')}
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="bg-[#FDFBF7] rounded-xl border border-[#1F1B16]/10 overflow-hidden">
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
                  className="bg-[#FDFBF7] rounded-xl shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10 hover:border-[#C79A45]/60 overflow-hidden transition-colors duration-150 group cursor-pointer flex flex-col justify-between"
                  onClick={() => setSelectedNews(item)}
                >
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
                      <h2 className="text-lg text-[#1F1B16] mb-2 group-hover:text-[#641526] transition-colors duration-150 line-clamp-2 leading-snug">
                        {isEn && item.titleEn ? item.titleEn : item.title}
                      </h2>
                      <p className="text-[#5E554A] text-sm line-clamp-3 leading-relaxed">
                        {isEn && item.summaryEn ? item.summaryEn : item.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-1 flex items-center gap-1.5 text-sm font-medium text-[#641526]">
                    <span>{isEn ? "Read Details" : "विवरण पढ़ें"}</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                </div>
              ))
            )}
          </div>
        </Container>
      </div>

      <NewsModalDetail
        isOpen={!!selectedNews}
        newsItem={selectedNews}
        onClose={() => setSelectedNews(null)}
      />
    </>
  );
}

export default NewsGalleryPage;
