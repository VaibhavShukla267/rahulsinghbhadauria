'use client';

import { useRef, useEffect, useState } from 'react';
import domtoimage from 'dom-to-image-more';
import Container from '@/components/Container';
import { Download } from 'lucide-react';

const FIELD_LABELS = [
  { key: 'userId', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'mob', label: 'Mobile Number' },
  { key: 'loksabha', label: 'Lok Sabha' },
  { key: 'vidansabha', label: 'Vidhan Sabha' },
  { key: 'district', label: 'District' },
  { key: 'state', label: 'State' },
];

export default function ScreenshotComponent() {
  const captureRef = useRef(null);
  const [card, setCard] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const cardData = localStorage.getItem('card');
        if (cardData) {
          setCard(JSON.parse(cardData));
        }
      } catch (e) {
        setCard(null);
      }
    }
  }, []);

  const handleCapture = () => {
    if (!captureRef.current) return;
    captureRef.current.style.width = "600px";

    domtoimage.toPng(captureRef.current)
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'membership-card.png';
        link.click();
        captureRef.current.style.width = "auto";
      })
      .catch((err) => {
        console.error('Screenshot failed', err);
      });
  };

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="flex items-center justify-center flex-col gap-6">
          <div
            ref={captureRef}
            className="rounded-xl max-w-[600px] w-full overflow-hidden bg-[#FFFFFF] border border-[#1F1B16]/15 shadow-[0_8px_24px_rgba(31,27,22,0.08)]"
          >
            <img src="/banner.png" alt="Banner" className="w-full h-auto" />
            <div className="p-6">
              <div className="text-lg font-medium text-[#641526] border-b border-[#C79A45]/40 pb-2 mb-4">
                Member Details
              </div>
              <div className="space-y-2 text-sm">
                {card && FIELD_LABELS.map(({ key, label }) => (
                  card[key] ? (
                    <div className="flex border-b border-[#1F1B16]/6 pb-1.5" key={key}>
                      <div className="w-40 font-medium text-[#5E554A]">{label}</div>
                      <div className="flex-1 text-[#1F1B16]">{key === 'membershipDate' ? new Date(card[key]).toLocaleDateString('hi-IN') : card[key]}</div>
                    </div>
                  ) : null
                ))}
              </div>
              <div className="mt-5 flex flex-col items-center justify-center text-center bg-[#3E0D18] text-[#F7F3EA] p-3 rounded-lg text-sm">
                {card?.MEMBER_TYPE && <span className="font-medium text-[#E4C77A]">{card.MEMBER_TYPE}</span>}
                <span>Contact: +91 91408 66567</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleCapture}
            className="inline-flex items-center gap-2 h-11 px-6 bg-[#641526] hover:bg-[#3E0D18] text-[#FFFFFF] font-medium text-sm rounded-lg transition-colors duration-150 cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#E4C77A]" strokeWidth={1.5} />
            <span>Download Card</span>
          </button>
        </div>
      </Container>
    </div>
  );
}
