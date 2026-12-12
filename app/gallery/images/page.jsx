"use client"
import { getImages } from '@/utils/galleryData'
import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Container from '@/components/Container'
import { Skeleton } from "@/components/ui/skeleton"
import { ImageModal } from '@/components/ImageModal'
import { Maximize2 } from 'lucide-react'
import { useTranslation } from '@/contexts/TranslationContext'

function GalleryPage() {
  const { t, language } = useTranslation();
  const isEn = language === 'en';
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});
  const observer = useRef();
  const imagesPerPage = 6;

  const lastImageRef = (node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        setPage(prevPage => prevPage + 1);
      }
    });

    if (node) observer.current.observe(node);
  };

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true);
        const res = await getImages();

        if (!res || res.length === 0) {
          setError('No images found in the gallery');
          return;
        }

        setImages(res);
        setHasMore(res.length > page * imagesPerPage);
      } catch (err) {
        setError('Failed to load images. Please try again later.');
        console.error('Error fetching images:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [page]);

  const handleImageLoad = (index) => {
    setLoadedImages(prev => ({
      ...prev,
      [index]: true
    }));
  };

  if (error) {
    return (
      <div className="py-24 flex items-center justify-center">
        <Container>
          <div className="text-center bg-[#FDFBF7] rounded-xl border border-[#1F1B16]/10 p-8 max-w-md mx-auto">
            <h2 className="text-2xl text-[#641526] mb-2">Error Loading Gallery</h2>
            <p className="text-sm text-[#5E554A]">{error}</p>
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
            {t('gallery.heading')}
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="overflow-hidden rounded-xl border border-[#1F1B16]/10 bg-[#FDFBF7]">
                <Skeleton className="aspect-square w-full bg-[#EFE9DF]" />
              </div>
            ))
          ) : (
            images.slice(0, page * imagesPerPage).map((img, index) => (
              <div
                key={index}
                ref={index === images.slice(0, page * imagesPerPage).length - 1 ? lastImageRef : null}
                onClick={() => setSelectedImage(img)}
                className="relative group overflow-hidden rounded-xl shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10 hover:border-[#C79A45]/60 bg-[#FDFBF7] cursor-pointer transition-colors duration-150"
              >
                <div className="aspect-square relative bg-[#EFE9DF]">
                  {!loadedImages[index] && (
                    <Skeleton className="absolute inset-0 bg-[#EFE9DF]" />
                  )}
                  <Image
                    src={img}
                    alt={`Gallery image ${index + 1}`}
                    fill
                    className={`object-cover transition-opacity duration-300 ${
                      loadedImages[index] ? 'opacity-100' : 'opacity-0'
                    }`}
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    unoptimized
                    priority={index < 4}
                    onLoad={() => handleImageLoad(index)}
                    onError={(e) => {
                      console.error(`Error loading image ${index}:`, img);
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-[#1F1B16]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center justify-center">
                  <div className="p-2.5 bg-[#FDFBF7] rounded-lg text-[#641526] border border-[#1F1B16]/10">
                    <Maximize2 className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {!loading && !hasMore && images.length > 0 && (
          <div className="text-center pt-10 text-sm text-[#7B7266]">
            {isEn ? "All photos have been loaded" : "सभी तस्वीरें प्रदर्शित हो चुकी हैं"}
          </div>
        )}

        <ImageModal
          isOpen={!!selectedImage}
          onClose={() => setSelectedImage(null)}
          imageUrl={selectedImage}
        />
      </Container>
    </div>
  );
}

export default GalleryPage;
