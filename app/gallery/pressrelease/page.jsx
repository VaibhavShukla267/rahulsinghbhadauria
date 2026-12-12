"use client";
import React, { useEffect, useState } from "react";
import { Download } from 'lucide-react';
import Container from '@/components/Container';
import PressReleaseModal from "@/components/PressReleaseModal";
import { Skeleton } from "@/components/ui/skeleton";

function PressReleasePage() {
  const [pressReleases, setPressReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPressRelease, setSelectedPressRelease] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/pressrelease");
        if (!res.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await res.json();
        setPressReleases(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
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

  const renderSkeleton = () => (
    Array.from({ length: 5 }).map((_, index) => (
      <tr key={index} className="border-b border-[#1F1B16]/8">
        <td className="px-6 py-4"><Skeleton className="h-5 w-8 bg-[#EFE9DF]" /></td>
        <td className="px-6 py-4"><Skeleton className="h-5 w-full bg-[#EFE9DF]" /></td>
        <td className="px-6 py-4"><Skeleton className="h-5 w-24 bg-[#EFE9DF]" /></td>
        <td className="px-6 py-4 flex justify-center"><Skeleton className="h-5 w-5 rounded bg-[#EFE9DF]" /></td>
      </tr>
    ))
  );

  return (
    <>
      <div className="py-12 sm:py-16">
        <Container>
          <div className="mb-8 border-b border-[#C79A45]/40 pb-4">
            <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
              <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
              <span>मीडिया</span>
            </div>
            <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
              Press Releases
            </h1>
          </div>

          <div className="bg-[#FDFBF7] shadow-[0_1px_2px_rgba(31,27,22,0.05)] rounded-xl border border-[#1F1B16]/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-[#1F1B16]/10 bg-[#EFE9DF]/60">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-medium text-[#5E554A] w-16">No.</th>
                    <th scope="col" className="px-6 py-3.5 font-medium text-[#5E554A]">Title</th>
                    <th scope="col" className="px-6 py-3.5 font-medium text-[#5E554A] w-40">Date</th>
                    <th scope="col" className="px-6 py-3.5 font-medium text-[#5E554A] text-center w-32">View</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? renderSkeleton() : pressReleases.map((press, index) => (
                    <tr
                      key={press._id}
                      className="border-b border-[#1F1B16]/8 last:border-b-0 hover:bg-[#EFE9DF]/50 cursor-pointer transition-colors duration-150"
                      onClick={() => setSelectedPressRelease(press)}
                    >
                      <td className="px-6 py-4 font-medium text-[#7B7266] tabular-nums">{index + 1}</td>
                      <td className="px-6 py-4 text-[#1F1B16]">{press.title}</td>
                      <td className="px-6 py-4 text-[#5E554A] tabular-nums">{press.date}</td>
                      <td className="px-6 py-4 text-center">
                        <Download className="h-4 w-4 mx-auto text-[#641526]" strokeWidth={1.5} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </div>

      <PressReleaseModal
        isOpen={!!selectedPressRelease}
        pressItem={selectedPressRelease}
        onClose={() => setSelectedPressRelease(null)}
      />
    </>
  );
}

export default PressReleasePage;
