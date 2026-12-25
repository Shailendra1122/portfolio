import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Shield,
  BookOpen,
  BriefcaseBusiness,
  FileCheck,
  Download,
  ExternalLink,
  Filter,
  Sparkles,
  Calendar,
  Hash,
  Clock,
  Building2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

// Eagerly import all certificate PDFs so Vite resolves their URLs at build time
const pdfModules = import.meta.glob('../assets/certificates/**/*.pdf', { eager: true, query: '?url', import: 'default' });

function resolvePdf(relativePath) {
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

const FEATURED_CERTIFICATE = {
  title: 'Full Stack Development with Java',
  subtitle: '100 Hours Professional Training Course',
  issuer: 'ExcelR Edtech Pvt. Ltd.',
  association: 'In association with KIIT University (Kareer School)',
  description:
    'Completed an intensive 100-hour industry-aligned professional training program focused on end-to-end Full Stack Development with Java, jointly certified by ExcelR Edtech Pvt. Ltd. and KIIT University.',
  duration: '13 Feb 2026 – 3 Apr 2026',
  issuedDate: '16 June 2026',
  certId: '56045/ ExcelR',
  category: 'Flagship Certification',
  file: 'EXCELR-56045-Shailendra Pratap Singh.pdf',
};

const KEY_CERTIFICATES = [
  {
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase & Co. · Forage',
    date: 'Jan 2026',
    category: 'Professional',
    icon: BriefcaseBusiness,
    gradient: 'from-[#10B981] to-[#059669]',
    glowColor: 'rgba(16,185,129,0.25)',
    ringColor: 'border-[#10B981]/30',
    categoryColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    file: 'JPMorgan certificate of completion.pdf',
  },
  {
    title: 'Web Development Back-End Internship',
    issuer: '1Stop.ai',
    date: 'May – Jun 2025',
    category: 'Internship',
    icon: FileCheck,
    gradient: 'from-[#FF5F8F] to-[#F97316]',
    glowColor: 'rgba(255,95,143,0.25)',
    ringColor: 'border-[#FF5F8F]/30',
    categoryColor: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    file: 'Internship_Certificate - Shailendra_pratap_singh.pdf',
  },
  {
    title: 'Industrial Project Completion',
    issuer: '1Stop.ai · Worisgo',
    date: 'Jul 2025',
    category: 'Project',
    icon: Award,
    gradient: 'from-[#8B5CF6] to-[#6D28D9]',
    glowColor: 'rgba(139,92,246,0.25)',
    ringColor: 'border-[#8B5CF6]/30',
    categoryColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    file: 'Project_Completion_Certificate - Shailendra_pratap_singh.pdf',
  },
];

const ADDITIONAL_CERTIFICATES = [
  // Participation
  {
    title: 'Certificate of Participation',
    issuer: 'Tech Event',
    category: 'Events',
    icon: Award,
    gradient: 'from-[#06B6D4] to-[#0891B2]',
    glowColor: 'rgba(6,182,212,0.25)',
    ringColor: 'border-[#06B6D4]/30',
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
    categoryColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    file: 'Coursera/Coursera NIIEQVA7S3CC.pdf',
  },
];

const ARCHIVE_CATEGORIES = ['All', ...Array.from(new Set(ADDITIONAL_CERTIFICATES.map(c => c.category)))];

function CertificateCard({ cert, delay, inView }) {
  const CertIcon = cert.icon;
  const pdfPath = resolvePdf(cert.file);

  return (
    <div
      className={`glass-card p-5 flex flex-col gap-4 group transition-all duration-700 cursor-default ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-3">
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

        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider border ${cert.categoryColor}`}>
              {cert.category}
            </span>
            {cert.date && (
              <span className="text-[10px] font-mono text-slate-500 shrink-0">{cert.date}</span>
            )}
          </div>
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider truncate">
            {cert.issuer}
          </span>
        </div>
      </div>

      <h3 className="font-bold text-sm text-white leading-snug">{cert.title}</h3>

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
  const [featuredRef, featuredInView] = useInView(0.1);
  const [gridRef, gridInView] = useInView(0.05);
  const [showArchive, setShowArchive] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const featuredPdf = resolvePdf(FEATURED_CERTIFICATE.file);

  const filteredArchive = activeCategory === 'All'
    ? ADDITIONAL_CERTIFICATES
    : ADDITIONAL_CERTIFICATES.filter(c => c.category === activeCategory);

  return (
    <section
      id="certificates"
      className="py-24 px-6 sm:px-12 w-full max-w-7xl mx-auto font-sans text-slate-300 relative"
    >
      {/* Section Header */}
      <div
        ref={headerRef}
        className={`text-center mb-12 transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <span className="section-capsule">Credentials</span>
        <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">
          Featured <span className="gradient-text">Certification</span>
        </h2>
        <div className="section-underline" />
        <p className="mt-4 text-sm text-slate-400 max-w-xl mx-auto">
          Highlighting my flagship ExcelR × KIIT University training credential alongside key industry certifications.
        </p>
      </div>

      {/* ExcelR Spotlight Highlight Card */}
      <div
        ref={featuredRef}
        className={`relative rounded-3xl overflow-hidden border border-amber-400/35 bg-gradient-to-br from-amber-500/[0.10] via-[#0F172A]/85 to-purple-500/[0.08] backdrop-blur-xl shadow-[0_0_50px_rgba(245,158,11,0.12)] mb-10 transition-all duration-700 ${featuredInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        {/* Decorative top accent line */}
        <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-[#FF5F8F] to-[#8B5CF6]" />

        {/* Ambient glow orbs */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-amber-500/15 blur-[90px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/10 blur-[90px] pointer-events-none" />

        <div className="relative z-10 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Details */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                <Sparkles size={12} />
                Highlight Certificate
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-slate-200 text-[10px] font-mono font-semibold uppercase tracking-wider">
                <Clock size={12} className="text-amber-300" />
                100 Hours Training
              </span>
            </div>

            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-amber-300/90 mb-1.5">
                ExcelR × KIIT University
              </p>
              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {FEATURED_CERTIFICATE.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1 font-medium">
                {FEATURED_CERTIFICATE.subtitle}
              </p>
            </div>

            <p className="text-sm text-slate-300/90 leading-relaxed max-w-2xl">
              {FEATURED_CERTIFICATE.description}
            </p>

            {/* Metadata chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <Building2 size={15} className="text-amber-300 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Issued By</p>
                  <p className="text-xs font-semibold text-white truncate">ExcelR Edtech</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <Calendar size={15} className="text-amber-300 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Completed</p>
                  <p className="text-xs font-semibold text-white truncate">Feb – Apr 2026</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <Hash size={15} className="text-amber-300 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Certificate ID</p>
                  <p className="text-xs font-semibold text-white truncate">{FEATURED_CERTIFICATE.certId}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={featuredPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 hover:scale-[1.03] hover:shadow-amber-500/40 transition-all duration-300"
              >
                <ExternalLink size={14} />
                View ExcelR Certificate
              </a>
              <a
                href={featuredPdf}
                download
                className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-full bg-white/[0.06] border border-white/[0.14] text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/[0.12] hover:border-amber-400/40 transition-all duration-300"
              >
                <Download size={14} />
                Download PDF
              </a>
            </div>
          </div>

          {/* Right: Stylized Credential Seal Card */}
          <div className="lg:col-span-4 flex justify-center">
            <a
              href={featuredPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full max-w-xs rounded-2xl p-6 bg-gradient-to-br from-[#111c33] to-[#0b1222] border border-amber-400/30 shadow-2xl flex flex-col items-center text-center gap-4 hover:border-amber-300/60 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-full flex items-center justify-between text-[9px] font-mono uppercase tracking-widest text-slate-500 border-b border-white/[0.06] pb-3">
                <span className="text-sky-400 font-bold">EXCELR</span>
                <span>×</span>
                <span className="text-emerald-400 font-bold">KIIT</span>
              </div>

              <div className="relative my-1">
                <div className="absolute inset-0 rounded-full bg-amber-400/25 blur-xl group-hover:bg-amber-400/40 transition-all duration-500" />
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-orange-600 p-[2px]">
                  <div className="w-full h-full rounded-full bg-[#0d1526] flex items-center justify-center">
                    <Award size={36} className="text-amber-300" />
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-amber-300/80">
                  Certificate of Completion
                </p>
                <p className="text-sm font-black text-white mt-1 leading-snug">
                  Full Stack Development with Java
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Issued {FEATURED_CERTIFICATE.issuedDate}
                </p>
              </div>

              <div className="w-full pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>ID: {FEATURED_CERTIFICATE.certId}</span>
                <ExternalLink size={12} className="text-amber-300 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Supporting Key Certifications (compact row of 3) */}
      <div className="mb-10">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
            Other Key Certifications
          </h3>
          <div className="h-px flex-1 bg-white/[0.07]" />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {KEY_CERTIFICATES.map((cert, idx) => (
            <CertificateCard key={cert.file} cert={cert} delay={idx * 90} inView={gridInView} />
          ))}
        </div>
      </div>

      {/* Collapsed-by-default toggle for remaining certificates */}
      <div className="flex flex-col items-center">
        <button
          onClick={() => setShowArchive((prev) => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-slate-400 hover:bg-white/[0.08] hover:text-white hover:border-white/20 text-xs font-semibold transition-all duration-300 cursor-pointer"
        >
          {showArchive ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          {showArchive
            ? 'Hide Additional Certificates'
            : `View ${ADDITIONAL_CERTIFICATES.length} More Course & Networking Certificates`}
        </button>

        {showArchive && (
          <div className="w-full mt-8 animate-fade-in-up">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {ARCHIVE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all duration-300 cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-[#FF5F8F]/20 to-[#8B5CF6]/20 border-[#FF5F8F]/40 text-white shadow-lg shadow-[#FF5F8F]/10'
                      : 'bg-white/[0.04] border-white/[0.1] text-slate-400 hover:bg-white/[0.08] hover:text-white hover:border-white/20'
                  }`}
                >
                  {cat === 'All' && <Filter size={11} className="inline mr-1.5 -mt-0.5" />}
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredArchive.map((cert, idx) => (
                <CertificateCard key={cert.file} cert={cert} delay={idx * 40} inView={true} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
