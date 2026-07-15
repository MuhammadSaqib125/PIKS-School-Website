"use client";

import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Principal's Message */}
        <section className="mb-20">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
            <div className="p-10 flex flex-col justify-center text-center">
              <h2 className="text-3xl font-bold text-primary mb-6">Principal's Message</h2>
              <p className="text-gray-600 leading-relaxed mb-8 text-lg max-w-4xl mx-auto">
                "Welcome to PiKS School & Academy. Our mission is to provide an environment where every student is inspired to learn, empowered to lead, and prepared to succeed in a rapidly changing world. We focus on holistic development, combining academic rigor with character building, ensuring our students become responsible global citizens."
              </p>
              <h4 className="text-xl font-semibold text-gray-800">Sania Alam</h4>
              <p className="text-accent font-medium">Principal, PiKS School & Academy</p>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-primary text-white p-10 rounded-2xl shadow-md transform hover:-translate-y-1 transition-transform">
            <h3 className="text-2xl font-bold mb-4 flex items-center"><span className="text-accent mr-3">●</span> Our Mission</h3>
            <p className="text-blue-100 leading-relaxed text-lg">
              To foster an inclusive, innovative, and rigorous learning environment that empowers students to achieve their highest potential academically, socially, and emotionally.
            </p>
          </div>
          <div className="bg-white border border-gray-100 p-10 rounded-2xl shadow-md transform hover:-translate-y-1 transition-transform">
            <h3 className="text-2xl font-bold text-primary mb-4 flex items-center"><span className="text-accent mr-3">●</span> Core Values</h3>
            <ul className="space-y-3 text-gray-600 text-lg">
              <li><strong>Excellence:</strong> Striving for the highest standards in all endeavors.</li>
              <li><strong>Integrity:</strong> Acting with honesty and strong moral principles.</li>
              <li><strong>Respect:</strong> Valuing diversity and treating others with dignity.</li>
              <li><strong>Innovation:</strong> Encouraging creative thinking and problem-solving.</li>
            </ul>
          </div>
        </section>

        {/* Photo Gallery */}
        <section>
          <h2 className="text-3xl font-bold text-primary text-center mb-10">Campus Life Gallery</h2>
          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className={`relative bg-gray-200 rounded-xl overflow-hidden shadow-sm group ${i % 2 === 0 ? 'h-64' : 'h-80'}`}>
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-100 transition-colors text-sm">
                  Add public/images/gallery-{i}.jpg
                </div>
                <img 
                  src={`/images/gallery-${i}.jpg`} 
                  alt={`Campus Life ${i}`}
                  className="absolute inset-0 w-full h-full object-cover z-10"
                  onError={(e) => { 
                    e.currentTarget.style.display = 'none'; 
                  }} 
                />
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
