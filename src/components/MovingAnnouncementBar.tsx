"use client";

import { useEffect, useState } from 'react';
// import { supabase } from '@/lib/supabase';

export default function MovingAnnouncementBar() {
  const [announcement, setAnnouncement] = useState<string | null>("Admissions are now open! Apply online today.");

  // useEffect(() => {
  //   const fetchAnnouncement = async () => {
  //     const { data, error } = await supabase
  //       .from('moving_announcements')
  //       .select('text')
  //       .eq('is_active', true)
  //       .single();
  //     
  //     if (data && !error) {
  //       setAnnouncement(data.text);
  //     }
  //   };
  //   fetchAnnouncement();
  // }, []);

  if (!announcement) return null;

  return (
    <div className="bg-accent text-white py-2 overflow-hidden whitespace-nowrap w-full">
      <div className="inline-block animate-marquee pl-full font-medium text-sm md:text-base">
        {announcement}
      </div>
      
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translate(100vw, 0); }
          100% { transform: translate(-100%, 0); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
