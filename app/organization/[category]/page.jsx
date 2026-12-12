"use client";
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Container from '@/components/Container';

function OrganizationCategoryPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const params = useParams();
  const { category } = params;

  useEffect(() => {
    if (category) {
      const pageTitle = category.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
      setTitle(pageTitle);

      const fetchMembers = async () => {
        setLoading(true);
        try {
          const response = await fetch(`/api/organization/${category}`);
          if (response.ok) {
            const data = await response.json();
            setMembers(data);
          } else {
            setMembers([]);
          }
        } catch (error) {
          console.error("Failed to fetch members", error);
          setMembers([]);
        } finally {
          setLoading(false);
        }
      };
      fetchMembers();
    }
  }, [category]);

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>संगठन</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {title}
          </h1>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-[#7B7266]">लोड हो रहा है...</div>
        ) : members.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {members.map(member => (
              <div
                key={member._id}
                className="bg-[#FDFBF7] border border-[#1F1B16]/10 rounded-xl shadow-[0_1px_2px_rgba(31,27,22,0.05)] text-center p-6"
              >
                <div className="relative w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden border border-[#C79A45]/50 bg-[#EFE9DF]">
                  <Image src={member.photoUrl} alt={member.naam} fill className="object-cover" />
                </div>
                <h2 className="text-lg text-[#1F1B16]">{member.naam}</h2>
                {member.zimedari && (
                  <p className="text-sm text-[#641526] font-medium mt-1">{member.zimedari}</p>
                )}
                <p className="text-sm text-[#5E554A] mt-1">{member.jila}</p>
                {member.sampark && (
                  <p className="text-xs text-[#7B7266] mt-1">संपर्क: {member.sampark}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#FDFBF7] border border-[#1F1B16]/10 rounded-xl p-10 text-center text-sm text-[#7B7266]">
            इस श्रेणी में अभी कोई सदस्य उपलब्ध नहीं है।
          </div>
        )}
      </Container>
    </div>
  );
}

export default OrganizationCategoryPage;
