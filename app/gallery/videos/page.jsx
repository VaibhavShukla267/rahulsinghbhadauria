"use client"
import { getVideos } from '@/utils/galleryData'
import React, { useState, useEffect } from 'react'
import Container from '@/components/Container'
import { Skeleton } from "@/components/ui/skeleton"
import { useTranslation } from '@/contexts/TranslationContext'

function VideoGalleryPage() {
  const { t } = useTranslation();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await getVideos();
        if (!res || res.length === 0) {
          setError('No videos found.');
        } else {
          setVideos(res);
        }
      } catch (err) {
        setError('Failed to load videos.');
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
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
    <div className="py-12 sm:py-16">
      <Container>
        <div className="mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{t('common.gallery') || "गैलरी"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {t('gallery.videoGallery')}
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-[#FDFBF7] rounded-xl border border-[#1F1B16]/10 overflow-hidden">
                <Skeleton className="w-full aspect-video bg-[#EFE9DF]" />
                <div className="p-4">
                  <Skeleton className="h-5 w-3/4 bg-[#EFE9DF]" />
                </div>
              </div>
            ))
          ) : (
            videos.map((video, index) => (
              <div
                key={index}
                className="rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10 bg-[#FDFBF7]"
              >
                <div className="aspect-video bg-[#1F1B16]">
                  <video controls className="w-full h-full object-cover">
                    <source src={video.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="p-4">
                  <h2 className="text-base font-medium text-[#1F1B16]">{video.title}</h2>
                </div>
              </div>
            ))
          )}
        </div>
      </Container>
    </div>
  );
}

export default VideoGalleryPage;
