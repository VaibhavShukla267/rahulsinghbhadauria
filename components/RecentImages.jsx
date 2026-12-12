'use client';

import { useState, useEffect } from 'react';
import { getImages } from '@/utils/galleryData';
import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { ImageModal } from '@/components/ImageModal';
import { useTranslation } from '@/contexts/TranslationContext';

export default function RecentImages() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadedImages, setLoadedImages] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchImages = async () => {
      const allImages = await getImages();
      setImages(allImages.slice(0, 3));
      setLoading(false);
    };

    fetchImages();
  }, []);

  const handleImageLoad = (index) => {
    setLoadedImages(prev => ({
      ...prev,
      [index]: true
    }));
  };

  return (
    <section className="w-full py-12">
      <div className="flex flex-row justify-between items-end mb-8 border-b border-[#C79A45]/40 pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{t('gallery.heading') || "फ़ोटो गैलरी"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl text-[#1F1B16] leading-tight">
            {t('gallery.recentImages') || "ताज़ा तस्वीरें"}
          </h2>
        </div>
        <Link
          href="/gallery/images"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#641526] hover:text-[#3E0D18] transition-colors duration-150 shrink-0"
        >
          <span>{t('gallery.viewAll') || "सभी देखें"}</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array(3).fill(null).map((_, index) => (
            <Card key={`skeleton-${index}`} className="overflow-hidden rounded-xl border border-[#1F1B16]/10 bg-[#FDFBF7] p-0">
              <div className="aspect-4/3">
                <Skeleton className="w-full h-full bg-[#EFE9DF]" />
              </div>
            </Card>
          ))
        ) : (
          images.map((imageUrl, index) => (
            <Card
              key={index}
              onClick={() => setSelectedImage(imageUrl)}
              className="relative group overflow-hidden rounded-xl shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10 hover:border-[#C79A45]/60 cursor-pointer transition-colors duration-150 bg-[#FDFBF7] p-0"
            >
              <div className="aspect-4/3 relative w-full bg-[#EFE9DF] overflow-hidden">
                {!loadedImages[index] && (
                  <Skeleton className="absolute inset-0 bg-[#EFE9DF]" />
                )}
                <Image
                  src={imageUrl}
                  alt={`गैलरी फोटो ${index + 1}`}
                  fill
                  className={`object-cover transition-opacity duration-300 ${
                    loadedImages[index] ? 'opacity-100' : 'opacity-0'
                  }`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading={index < 2 ? 'eager' : 'lazy'}
                  onLoad={() => handleImageLoad(index)}
                  unoptimized
                />

                <div className="absolute inset-0 bg-[#1F1B16]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center justify-center p-4">
                  <div className="p-2.5 bg-[#FDFBF7] rounded-lg text-[#641526] border border-[#1F1B16]/10">
                    <Maximize2 className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {selectedImage && (
        <ImageModal
          isOpen={!!selectedImage}
          onClose={() => setSelectedImage(null)}
          imageUrl={selectedImage}
        />
      )}
    </section>
  );
}
