import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] flex items-center justify-center bg-gray-900 overflow-hidden">
        {/* Placeholder for dynamic image slider */}
        <div className="absolute inset-0 z-0 opacity-50 bg-primary/20">
          <Image 
            src="/images/hero-1.jpg" 
            alt="Students at PiKS School" 
            fill 
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Welcome to PiKS School & Academy
          </h1>
          <p className="text-xl text-gray-200 mb-8 drop-shadow-md">
            Empowering the next generation with academic excellence, leadership, and core values.
          </p>
          <Link 
            href="/admissions" 
            className="inline-block bg-accent text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Apply Now
          </Link>
        </div>
      </section>

      {/* At a Glance Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary text-center mb-12">PiKS At a Glance</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Academic Excellence</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Our students have consistently achieved outstanding academic success, with a 100% acceptance/pass rate and excellent admissions to higher institutions.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Co-Curricular Activities</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We believe in holistic development, offering a vibrant range of activities including arts, crafts, speech competitions, fashion designing, and much more.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Established', value: '2024' },
                { label: 'Campuses', value: '3' },
                { label: 'Pass Rate', value: '100%' },
                { label: 'Affiliation', value: 'Peshawar Board' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow flex flex-col justify-center h-full min-h-[160px]">
                  <div className={`font-bold text-primary mb-2 ${stat.value.length > 5 ? 'text-2xl' : 'text-4xl'}`}>{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Accreditations Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Leadership */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Leadership & Vision</h2>
              <div className="bg-blue-50 border-l-4 border-accent p-8 rounded-r-2xl shadow-sm relative">
                <svg className="absolute top-4 right-4 w-12 h-12 text-blue-100" fill="currentColor" viewBox="0 0 32 32"><path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.896 3.456-8.352 9.12-8.352 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" /></svg>
                <p className="text-xl text-gray-700 italic leading-relaxed relative z-10">
                  Under the dedicated leadership of our Principal, <span className="font-bold text-primary">Sania Alam</span>, PiKS School & Academy has rapidly grown since its establishment in 2024. Our mission is to provide an uncompromising standard of education and foster the leaders of tomorrow.
                </p>
              </div>
            </div>

            {/* Accreditations */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Official Accreditations</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">Approved From</div>
                  <div className="text-lg font-bold text-gray-900">Education Dept KP</div>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">Affiliation</div>
                  <div className="text-lg font-bold text-gray-900">Peshawar Board</div>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">Registration</div>
                  <div className="text-xl font-bold text-primary">PSRA KP</div>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">Curriculum</div>
                  <div className="text-xl font-bold text-primary">Modern Syllabus</div>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow sm:col-span-2">
                  <div className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">Medium of Instruction</div>
                  <div className="text-2xl font-bold text-primary">English</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portals & App Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4">Connect With Our Portals</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stay updated and track progress with our dedicated platforms for students and parents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Student Portal */}
            <div className="bg-blue-50 rounded-3xl p-8 md:p-10 border border-blue-100 shadow-sm hover:shadow-md transition-all">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center">
                <span className="bg-primary text-white p-2 rounded-lg mr-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
                </span>
                Student Portal
              </h3>
              <ul className="space-y-4">
                {[
                  'Access Homework & Assignments',
                  'View Grades & Results',
                  'Nites AI Chat Assistant',
                  'Track Daily Attendance'
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <div className="bg-green-100 rounded-full p-1 mr-3 flex-shrink-0">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    </div>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Parent Portal */}
            <div className="bg-blue-50 rounded-3xl p-8 md:p-10 border border-blue-100 shadow-sm hover:shadow-md transition-all">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center">
                <span className="bg-primary text-white p-2 rounded-lg mr-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                </span>
                Parent Portal
              </h3>
              <ul className="space-y-4">
                {[
                  "Monitor Child's Grades",
                  'Track Attendance & Homework',
                  'Online Fee Management',
                  'Direct Communication with Teachers'
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <div className="bg-green-100 rounded-full p-1 mr-3 flex-shrink-0">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    </div>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Download App */}
          <div className="bg-primary rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between text-white shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-10 pointer-events-none">
              <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M17.523 15.341l-4.624-4.624.965-.965 4.624 4.624-.965.965zm-6.082-6.082l-4.624-4.624.965-.965 4.624 4.624-.965.965zm1.524 6.082l4.624-4.624.965.965-4.624 4.624-.965-.965zm-6.082-6.082l4.624-4.624.965.965-4.624 4.624-.965-.965z" /></svg>
            </div>
            
            <div className="z-10 mb-8 md:mb-0 md:mr-8 text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-md">Download the Official App</h3>
              <p className="text-blue-100 text-lg md:text-xl max-w-lg drop-shadow-sm">Get instant access to both Student and Parent portals on the go!</p>
            </div>
            
            <div className="z-10 flex-shrink-0 transform hover:scale-105 transition-transform">
              <a 
                href="https://play.google.com/store/apps/details?id=com.nitesstudios.schoolhub&pcampaignid=web_share" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center bg-white text-gray-900 rounded-xl px-6 py-3 font-bold shadow-lg"
              >
                <svg className="w-8 h-8 mr-3" viewBox="0 0 512 512" fill="currentColor">
                  <path d="M325.3 234.3L104.6 13.6C100.8 9.8 95.8 8 90.7 8c-9.5 0-18.7 7.7-18.7 18.7v458.6c0 11 9.2 18.7 18.7 18.7 5.1 0 10.1-1.8 13.9-5.6l220.7-220.7c7.8-7.8 7.8-20.5 0-28.3z" fill="#4CAF50"/>
                  <path d="M482.4 227.1l-114-65.8-59 59 59 59 114-65.8c9.6-5.5 9.6-19.4 0-24.9z" fill="#FFC107"/>
                  <path d="M368.4 353l-59-59-204.8 204.8c4.3 4.3 11 5.3 16.4 2.2l247.4-142.8z" fill="#F44336"/>
                  <path d="M368.4 159L121 16.2c-5.4-3.1-12.1-2.1-16.4 2.2L309.4 218l59-59z" fill="#2196F3"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs uppercase font-semibold text-gray-500 tracking-wider">Get it on</div>
                  <div className="text-xl -mt-1 tracking-tight">Google Play</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Placeholder */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary text-center mb-12">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="col-span-3 text-center text-gray-500 py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
               No events scheduled yet. Check back soon!
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
