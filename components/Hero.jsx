"use client";
import React from 'react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#3E0D18] border-b border-[#1F1B16]/10"
      id="hero"
    >
      <div className="relative w-full aspect-[21/9] min-h-[180px] sm:min-h-[320px] max-h-[600px] mx-auto">
        <Image
          src="/hero-banner.png"
          alt="Rahul Singh Bhadauriya"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
    </section>
  );
}
