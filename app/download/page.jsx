"use client"
import { Download } from 'lucide-react';
import React, { useState } from "react";
import Container from '@/components/Container';
import { useTranslation } from '@/contexts/TranslationContext';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from 'next/navigation';

function Page() {
  const router = useRouter();
  const { language } = useTranslation();
  const isEn = language === 'en';
  const [mobileNumber, setMobileNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDownload = async () => {
    setError("");
    if (mobileNumber.length !== 10) {
      setError(isEn ? "Please enter a valid 10-digit mobile number." : "कृपया वैध 10-अंकीय मोबाइल नंबर दर्ज करें।");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/generateIdCard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobileNumber }),
      });

      if (response.ok) {
        const resp = await response.json();
        localStorage.setItem("card", JSON.stringify(resp));
        setTimeout(() => {
          setIsLoading(false);
          router.push("/generateCard");
        }, 600);
      } else {
        const errorData = await response.json();
        setError(errorData.error || (isEn ? "Failed to download membership card." : "सदस्यता कार्ड डाउनलोड करने में विफल।"));
        setIsLoading(false);
      }
    } catch (err) {
      setError(isEn ? "An error occurred while downloading the card." : "कार्ड डाउनलोड करते समय त्रुटि हुई।");
      setIsLoading(false);
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="max-w-lg mx-auto mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{isEn ? "Membership Card" : "सदस्यता कार्ड"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {isEn ? "Download Membership Card" : "सदस्यता कार्ड डाउनलोड करें"}
          </h1>
        </div>

        <div className="max-w-lg mx-auto bg-[#FDFBF7] rounded-2xl p-6 sm:p-8 border border-[#1F1B16]/10 shadow-[0_1px_2px_rgba(31,27,22,0.05)]">
          <div className="space-y-4">
            <div>
              <Label className="text-xs font-medium text-[#5E554A]">
                {isEn ? "Registered Mobile Number *" : "पंजीकृत मोबाइल नंबर *"}
              </Label>
              <Input
                type="tel"
                maxLength={10}
                placeholder={isEn ? "Enter 10-digit mobile number" : "10-अंकीय मोबाइल नंबर दर्ज करें"}
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg"
              />
            </div>

            {error && (
              <p className="text-xs text-[#dc2626] bg-[#dc2626]/8 p-2.5 rounded-lg border border-[#dc2626]/20">
                {error}
              </p>
            )}

            <Button
              onClick={handleDownload}
              className="w-full h-11 bg-[#641526] hover:bg-[#3E0D18] text-[#FFFFFF] font-medium rounded-lg transition-colors duration-150 flex items-center justify-center gap-2"
              disabled={isLoading}
            >
              <Download className="w-4 h-4 text-[#E4C77A]" strokeWidth={1.5} />
              <span>
                {isLoading
                  ? (isEn ? "Downloading" : "डाउनलोड हो रहा है")
                  : (isEn ? "Download Card" : "कार्ड डाउनलोड करें")}
              </span>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Page;
