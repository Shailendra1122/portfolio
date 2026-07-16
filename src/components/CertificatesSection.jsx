import React, { useEffect, useRef, useState } from 'react';
import { Award, Shield, BookOpen, BriefcaseBusiness, FileCheck, Download, ExternalLink, Filter } from 'lucide-react';

// Eagerly import all certificate PDFs so Vite resolves their URLs at build time
const pdfModules = import.meta.glob('../assets/certificates/**/*.pdf', { eager: true, query: '?url', import: 'default' });

function resolvePdf(relativePath) {
  // relativePath is like "JPMorgan certificate of completion.pdf" or "Cisco NetAcad/CCNA-_Introduction_to_Networks_certificate...pdf"
  const key = `../assets/certificates/${relativePath}`;
  return pdfModules[key] || '#';
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

const CERTIFICATES_DATA = [
  // JPMorgan
  {
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase & Co.',
    category: 'Professional',
    icon: BriefcaseBusiness,
    gradient: 'from-[#10B981] to-[#059669]',
    glowColor: 'rgba(16,185,129,0.25)',
    ringColor: 'border-[#10B981]/30',
    accentColor: '#10B981',
    categoryColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    file: 'JPMorgan certificate of completion.pdf',
  },
  // ExcelR
  {
    title: 'Data Science & Analytics Training',
    issuer: 'ExcelR Solutions',
    category: 'Professional',
    icon: BookOpen,
    gradient: 'from-[#F59E0B] to-[#D97706]',
    glowColor: 'rgba(245,158,11,0.25)',
    ringColor: 'border-[#F59E0B]/30',
    accentColor: '#F59E0B',
    categoryColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    file: 'EXCELR-56045-Shailendra Pratap Singh.pdf',
  },
  // Internship
  {
    title: 'Internship Completion Certificate',
    issuer: 'Industry Internship',
    category: 'Professional',
    icon: FileCheck,
    gradient: 'from-[#FF5F8F] to-[#F97316]',
    glowColor: 'rgba(255,95,143,0.25)',
    ringColor: 'border-[#FF5F8F]/30',
    accentColor: '#FF5F8F',
    categoryColor: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    file: 'Internship_Certificate - Shailendra_pratap_singh.pdf',
  },
  // Project Completion
  {
    title: 'Project Completion Certificate',
    issuer: 'Industry Project',
    category: 'Professional',
    icon: Award,
    gradient: 'from-[#8B5CF6] to-[#6D28D9]',
    glowColor: 'rgba(139,92,246,0.25)',
    ringColor: 'border-[#8B5CF6]/30',
    accentColor: '#8B5CF6',
    categoryColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    file: 'Project_Completion_Certificate - Shailendra_pratap_singh.pdf',
  },
  // Participation
  {
    title: 'Certificate of Participation',
    issuer: 'Tech Event',
    category: 'Events',
    icon: Award,
    gradient: 'from-[#06B6D4] to-[#0891B2]',
    glowColor: 'rgba(6,182,212,0.25)',
    ringColor: 'border-[#06B6D4]/30',
    accentColor: '#06B6D4',
    categoryColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    file: 'Certificate_of_participation-Shailendra_pratap_singh.pdf',
  },
  // Cisco NetAcad Certificates
  {
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco NetAcad',
    category: 'Networking',
    icon: Shield,
    gradient: 'from-[#0EA5E9] to-[#0284C7]',
    glowColor: 'rgba(14,165,233,0.25)',
    ringColor: 'border-[#0EA5E9]/30',
    accentColor: '#0EA5E9',
    categoryColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    file: 'Cisco NetAcad/CCNA-_Introduction_to_Networks_certificate_23053299-kiit-ac-in_cf7d6869-eccc-44d0-8ce1-970ed3d66bad.pdf',
  },
  {
    title: 'CCNA: Switching, Routing & Wireless',
    issuer: 'Cisco NetAcad',
    category: 'Networking',
    icon: Shield,
    gradient: 'from-[#0EA5E9] to-[#0284C7]',
    glowColor: 'rgba(14,165,233,0.25)',
    ringColor: 'border-[#0EA5E9]/30',
    accentColor: '#0EA5E9',
    categoryColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    file: 'Cisco NetAcad/CCNA-_Switching-_Routing-_and_Wireless_Essentials_certificate_23053299-kiit-ac-in_8cd1cc57-c427-4308-b655-9d3ffaea3f07.pdf',
  },
  {
    title: 'CCNA: Enterprise Networking & Security',
    issuer: 'Cisco NetAcad',
    category: 'Networking',
    icon: Shield,
    gradient: 'from-[#0EA5E9] to-[#0284C7]',
    glowColor: 'rgba(14,165,233,0.25)',
    ringColor: 'border-[#0EA5E9]/30',
    accentColor: '#0EA5E9',
    categoryColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    file: 'Cisco NetAcad/CCNA-_Enterprise_Networking-_Security-_and_Automation_certificate_23053299-kiit-ac-in_5414f38c-829e-4ad9-b4c1-8ddf7369ffbf.pdf',
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco NetAcad',
    category: 'Security',
    icon: Shield,
    gradient: 'from-[#6366F1] to-[#4F46E5]',
    glowColor: 'rgba(99,102,241,0.25)',
    ringColor: 'border-[#6366F1]/30',
    accentColor: '#6366F1',
    categoryColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    file: 'Cisco NetAcad/Introduction_to_Cybersecurity_certificate_23053299-kiit-ac-in_d11a85a0-c575-44c4-b5ce-8c602e2cb92f.pdf',
  },
  {
    title: 'Data Analytics Essentials',
    issuer: 'Cisco NetAcad',
    category: 'Data Science',
    icon: BookOpen,
    gradient: 'from-[#10B981] to-[#06B6D4]',
    glowColor: 'rgba(16,185,129,0.25)',
    ringColor: 'border-[#10B981]/30',
    accentColor: '#10B981',
    categoryColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    file: 'Cisco NetAcad/Data_Analytics_Essentials_certificate_23053299-kiit-ac-in_416eeaa9-6363-4957-bab9-0df00e79fcdf.pdf',
  },
  {
    title: 'Introduction to Data Science',
    issuer: 'Cisco NetAcad',
    category: 'Data Science',
    icon: BookOpen,
    gradient: 'from-[#10B981] to-[#06B6D4]',
    glowColor: 'rgba(16,185,129,0.25)',
    ringColor: 'border-[#10B981]/30',
    accentColor: '#10B981',
    categoryColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    file: 'Cisco NetAcad/Introduction_to_Data_Science_certificate_23053299-kiit-ac-in_0979cd10-c865-4c9a-b3ea-3a00fc034577.pdf',
  },
  {
    title: 'Introduction to Modern AI',
    issuer: 'Cisco NetAcad',
    category: 'AI / ML',
    icon: BookOpen,
    gradient: 'from-[#8B5CF6] to-[#EC4899]',
    glowColor: 'rgba(139,92,246,0.25)',
    ringColor: 'border-[#8B5CF6]/30',
    accentColor: '#8B5CF6',
    categoryColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    file: 'Cisco NetAcad/Introduction_to_Modern_AI_certificate_23053299-kiit-ac-in_cd83cf1d-7d42-4be1-8ebd-f1f6a4e9287d.pdf',
  },
  {
    title: 'Apply AI: Analyze Customer Reviews',
    issuer: 'Cisco NetAcad',
    category: 'AI / ML',
    icon: BookOpen,
    gradient: 'from-[#8B5CF6] to-[#EC4899]',
    glowColor: 'rgba(139,92,246,0.25)',
    ringColor: 'border-[#8B5CF6]/30',
    accentColor: '#8B5CF6',
    categoryColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    file: 'Cisco NetAcad/Apply_AI-_Analyze_Customer_Reviews_certificate_23053299-kiit-ac-in_05fb151e-2206-458e-82da-d7c11be499b8.pdf',
  },
  {
    title: 'Python Essentials 1',
    issuer: 'Cisco NetAcad',
    category: 'Programming',
    icon: BookOpen,
    gradient: 'from-[#F59E0B] to-[#10B981]',
    glowColor: 'rgba(245,158,11,0.25)',
    ringColor: 'border-[#F59E0B]/30',
    accentColor: '#F59E0B',
    categoryColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    file: 'Cisco NetAcad/Python_Essentials_1_certificate_23053299-kiit-ac-in_c403b571-9999-49e1-a3af-7286d184b2a0.pdf',
  },
  {
    title: 'Python Essentials 2',
    issuer: 'Cisco NetAcad',
    category: 'Programming',
    icon: BookOpen,
    gradient: 'from-[#F59E0B] to-[#10B981]',
    glowColor: 'rgba(245,158,11,0.25)',
    ringColor: 'border-[#F59E0B]/30',
    accentColor: '#F59E0B',
    categoryColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    file: 'Cisco NetAcad/Python_Essentials_2_certificate_23053299-kiit-ac-in_e3863ed4-414a-401d-a11a-1386ec0e1ae6.pdf',
  },
  // Coursera
  {
    title: 'Coursera Certification I',
    issuer: 'Coursera',
    category: 'Online Learning',
    icon: Award,
    gradient: 'from-[#0EA5E9] to-[#8B5CF6]',
    glowColor: 'rgba(14,165,233,0.25)',
    ringColor: 'border-[#0EA5E9]/30',
    accentColor: '#0EA5E9',
    categoryColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    file: 'Coursera/Coursera 4NV49HPPDN0G.pdf',
  },
  {
    title: 'Coursera Certification II',
    issuer: 'Coursera',
    category: 'Online Learning',
    icon: Award,
    gradient: 'from-[#0EA5E9] to-[#8B5CF6]',
    glowColor: 'rgba(14,165,233,0.25)',
    ringColor: 'border-[#0EA5E9]/30',
    accentColor: '#0EA5E9',
    categoryColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    file: 'Coursera/Coursera 5XD6VFUSO81A.pdf',
  },
  {
    title: 'Coursera Certification III',
    issuer: 'Coursera',
    category: 'Online Learning',
    icon: Award,
    gradient: 'from-[#0EA5E9] to-[#8B5CF6]',
    glowColor: 'rgba(14,165,233,0.25)',
    ringColor: 'border-[#0EA5E9]/30',
    accentColor: '#0EA5E9',
    categoryColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    file: 'Coursera/Coursera NIIEQVA7S3CC.pdf',
  },
];

const CATEGORIES = ['All', ...Array.from(new Set(CERTIFICATES_DATA.map(c => c.category)))];

function CertificateCard({ cert, delay, inView }) {
  const CertIcon = cert.icon;

  const pdfPath = resolvePdf(cert.file);

  return (
    <div
      className={`glass-card p-5 flex flex-col gap-4 group transition-all duration-700 cursor-default ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Top Row: Icon + Issuer */}
      <div className="flex items-start gap-3">
        {/* Glowing Icon */}
        <div className="relative shrink-0">
          <div
            className="absolute inset-0 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: cert.glowColor, transform: 'scale(1.8)' }}
          />
          <div
            className={`relative w-12 h-12 rounded-xl flex items-center justify-center border ${cert.ringColor}`}
            style={{ background: `linear-gradient(135deg, ${cert.glowColor.replace('0.25)', '0.18)')}, ${cert.glowColor.replace('0.25)', '0.06)')})` }}
          >
            <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${cert.gradient} opacity-20`} />
            <CertIcon size={22} className="relative z-10 text-white" />
          </div>
        </div>

        {/* Category Badge */}
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <span className={`self-start px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider border ${cert.categoryColor}`}>
            {cert.category}
          </span>
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider truncate">
            {cert.issuer}
          </span>
        </div>
      </div>

      {/* Title */}
      <h3 className="font-bold text-sm text-white leading-snug">{cert.title}</h3>

      {/* Action Row */}
      <div className="mt-auto flex items-center gap-2">
        <a
          href={pdfPath}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.1] text-slate-300 hover:bg-white/[0.1] hover:text-white hover:border-white/20 text-[11px] font-semibold transition-all duration-200"
        >
          <ExternalLink size={13} />
          View
        </a>
        <a
          href={pdfPath}
          download
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl btn-primary text-[11px] font-semibold"
        >
          <Download size={13} />
          Download
        </a>
      </div>
    </div>
  );
}

export default function CertificatesSection() {
  const [headerRef, headerInView] = useInView(0.1);
  const [gridRef, gridInView] = useInView(0.05);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCerts = activeCategory === 'All'
    ? CERTIFICATES_DATA
    : CERTIFICATES_DATA.filter(c => c.category === activeCategory);

  return (
    <section
      id="certificates"
      className="py-24 px-6 sm:px-12 w-full max-w-7xl mx-auto font-sans text-slate-300 relative"
    >
      {/* Section Header */}
      <div
        ref={headerRef}
        className={`text-center mb-10 transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <span className="section-capsule">Credentials</span>
        <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">
          My <span className="gradient-text">Certificates</span>
        </h2>
        <div className="section-underline" />
        <p className="mt-4 text-sm text-slate-400 max-w-xl mx-auto">
          A curated collection of professional certifications, networking credentials, and course completions that validate my expertise.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div
        className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        style={{ transitionDelay: '200ms' }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider border transition-all duration-300 cursor-pointer ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-[#FF5F8F]/20 to-[#8B5CF6]/20 border-[#FF5F8F]/40 text-white shadow-lg shadow-[#FF5F8F]/10'
                : 'bg-white/[0.04] border-white/[0.1] text-slate-400 hover:bg-white/[0.08] hover:text-white hover:border-white/20'
            }`}
          >
            {cat === 'All' && <Filter size={12} className="inline mr-1.5 -mt-0.5" />}
            {cat}
          </button>
        ))}
      </div>

      {/* Count Badge */}
      <div className={`flex justify-center mb-8 transition-all duration-700 ${headerInView ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '300ms' }}>
        <span className="px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-400">
          Showing <span className="text-[#FF5F8F] font-bold">{filteredCerts.length}</span> of <span className="text-white font-bold">{CERTIFICATES_DATA.length}</span> certificates
        </span>
      </div>

      {/* Certificates Grid */}
      <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCerts.map((cert, idx) => (
          <CertificateCard key={cert.file} cert={cert} delay={idx * 80} inView={gridInView} />
        ))}
      </div>

      {/* Empty State */}
      {filteredCerts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-500 text-sm">No certificates found in this category.</p>
        </div>
      )}
    </section>
  );
}
