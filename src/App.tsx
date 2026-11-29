import {useMemo, useState} from 'react';
import {ArrowUpRight, Check, Copy, Mail} from 'lucide-react';
import {Navbar} from './components/Navbar';
import {ProjectLightbox} from './components/ProjectLightbox';
import {ResilientImage} from './components/ResilientImage';
import {RibbonBow, VintageDivider} from './components/CoquetteOrnaments';
import {
  PROFILE,
  SKILLS,
  WORKS,
  type ProjectCategory,
  type WorkItem,
} from './data/portfolio';

const FILTER_TABS: ProjectCategory[] = ['Semua', 'Internasional', 'Kampus'];

const HERO_SUMMARY_ITEMS = [
  {index: '01', label: 'Program Studi', value: 'MICE · Politeknik Negeri Jakarta'},
  {index: '02', label: 'Fokus Peran', value: 'Business Matching & Hospitality'},
  {index: '03', label: 'Skala Acara', value: 'Pameran Internasional & Kampus'},
  {index: '04', label: 'Domisili', value: 'Jakarta, Indonesia'},
];

const ABOUT_DETAILS = [
  {label: 'Institusi', value: 'Politeknik Negeri Jakarta (PNJ)'},
  {label: 'Bidang Studi', value: 'Meeting, Incentive, Convention and Exhibition (MICE)'},
  {label: 'Ketertarikan', value: 'Business Matching, Guest Relations, Tata Kelola Konsumsi & Logistik'},
  {label: 'Bahasa', value: 'Bahasa Indonesia & Bahasa Inggris'},
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('Semua');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const filteredWorks = useMemo(() => {
    if (activeFilter === 'Semua') return WORKS;
    return WORKS.filter((work) => work.category === activeFilter);
  }, [activeFilter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F6] text-[#331B20]">
      <Navbar />

      <main className="flex-1">
        {/* 1. Pembuka / Hero Split */}
        <section id="pembuka" className="pt-8 pb-12 md:pt-14 md:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Column: Editorial Introduction */}
              <div className="lg:col-span-7 flex flex-col justify-between bg-[#FDF0EE] border border-[#ECC8C9] rounded-2xl p-6 sm:p-10 lg:p-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-[#6E474F]">
                    <RibbonBow className="w-7 h-4 text-[#D95C50] shrink-0" />
                    <span>Portofolio Pribadi · Mahasiswi MICE PNJ</span>
                  </div>

                  <div className="space-y-4">
                    <h1
                      className="font-editorial text-[#331B20] font-semibold tracking-tight leading-[1.06]"
                      style={{
                        fontSize: 'clamp(2.35rem, 5vw, 4.1rem)',
                        textWrap: 'balance',
                      }}
                    >
                      Anisa Marcelina{' '}
                      <span className="italic font-medium text-[#B83B48]">Putri</span>
                    </h1>

                    <p className="text-base sm:text-lg leading-relaxed text-[#4F2D34] max-w-xl">
                      Mahasiswi{' '}
                      <span className="font-medium text-[#331B20]">
                        Meeting, Incentive, Convention and Exhibition (MICE)
                      </span>{' '}
                      Politeknik Negeri Jakarta yang berdedikasi menghadirkan pengalaman acara yang
                      tertata rapi, hangat, dan bermakna—mulai dari pendampingan{' '}
                      <span className="italic">business matching</span> pameran internasional hingga
                      keramahan acara kampus.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#ECC8C9] flex flex-wrap items-center gap-4">
                  <a
                    href="#karya"
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-medium text-white bg-[#B83B48] hover:bg-[#9E2F3B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B83B48]"
                  >
                    Lihat Karya Pilihan
                  </a>
                  <a
                    href="#tentang"
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#331B20] border border-[#DFB2B5] bg-[#FFF8F6] hover:bg-[#FBE7E9] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B48]"
                  >
                    Tentang Saya
                  </a>
                </div>
              </div>

              {/* Right Column: Archival Vintage Portrait Frame */}
              <div className="lg:col-span-5 flex flex-col">
                <figure className="h-full flex flex-col bg-white border border-[#ECC8C9] rounded-2xl p-3 sm:p-4">
                  <div className="relative flex-1 overflow-hidden rounded-xl aspect-[3/4] lg:aspect-auto lg:min-h-[420px]">
                    <ResilientImage
                      src={PROFILE.heroImage}
                      alt={PROFILE.heroImageAlt}
                      fallbackTitle={PROFILE.fullName}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="pt-3.5 px-1 flex items-center justify-between gap-4 text-xs text-[#6E474F]">
                    <span className="font-editorial italic text-sm text-[#331B20]">
                      Arsip Personal · Jakarta
                    </span>
                    <span className="tabular-nums">MICE PNJ</span>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Full-Width Editorial Summary Strip Below Hero Split */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#ECC8C9] rounded-2xl bg-[#FFFDFC] divide-y sm:divide-y-0 sm:divide-x divide-[#ECC8C9]">
              {HERO_SUMMARY_ITEMS.map((item) => (
                <div key={item.index} className="p-5 sm:p-6 space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#6E474F]">
                    <span className="tabular-nums font-medium text-[#B83B48]">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.label}</span>
                  </div>
                  <p className="text-sm font-medium text-[#331B20]">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Animated Marquee Ribbon Divider */}
        <div
          className="border-y border-[#ECC8C9] bg-[#FDF0EE] py-2.5 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="flex w-max animate-editorial-marquee">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex items-center gap-6 px-3 font-editorial italic text-base sm:text-lg text-[#B83B48] whitespace-nowrap"
              >
                <span>meeting</span>
                <span>·</span>
                <span>incentive</span>
                <span>·</span>
                <span>convention</span>
                <span>·</span>
                <span>exhibition</span>
                <span>·</span>
                <span>business matching</span>
                <span>·</span>
                <span>hospitality</span>
                <span>·</span>
                <span>politeknik negeri jakarta</span>
                <span>·</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Tentang Saya */}
        <section id="tentang" className="py-14 md:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs sm:text-sm font-medium text-[#6E474F] tabular-nums">
                  01. Tentang Saya
                </p>
                <h2
                  className="font-editorial text-3xl sm:text-4xl font-semibold text-[#331B20] leading-tight"
                  style={{textWrap: 'balance'}}
                >
                  Merangkai detail kecil menjadi{' '}
                  <span className="italic font-medium text-[#B83B48]">pengalaman acara</span> yang
                  berkesan.
                </h2>
                <div className="pt-2 max-w-[200px]">
                  <VintageDivider />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#4F2D34]">
                  <p>
                    Halo, saya{' '}
                    <span className="font-semibold text-[#331B20]">Anisa Marcelina Putri</span>,
                    mahasiswi Program Studi{' '}
                    <span className="font-medium text-[#331B20]">
                      Meeting, Incentive, Convention and Exhibition (MICE)
                    </span>{' '}
                    di Politeknik Negeri Jakarta. Bagi saya, sebuah acara yang sukses lahir dari
                    perpaduan ketelitian perencanaan, kehangatan pelayanan tamu, dan keluwesan tim
                    dalam membaca situasi lapangan.
                  </p>
                  <p>
                    Melalui keterlibatan langsung di pameran mode dan perdagangan berskala
                    internasional maupun kepanitiaan di lingkungan kampus, saya terbiasa mengelola
                    koordinasi pertemuan bisnis (<span className="italic">business matching</span>),
                    menjaga kelancaran jadwal, serta memastikan kebutuhan setiap peserta terpenuhi
                    dengan penuh perhatian.
                  </p>
                </div>

                {/* Clean Hairline Archival Details (No nested cards, no left border accents) */}
                <dl className="border-t border-[#ECC8C9] divide-y divide-[#ECC8C9]">
                  {ABOUT_DETAILS.map((detail) => (
                    <div
                      key={detail.label}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                    >
                      <dt className="text-xs sm:text-sm font-medium text-[#6E474F] shrink-0">
                        {detail.label}
                      </dt>
                      <dd className="text-sm sm:text-base font-medium text-[#331B20] sm:text-right">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Keahlian */}
        <section id="keahlian" className="py-14 md:py-20 bg-[#FDF0EE] border-y border-[#ECC8C9]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs sm:text-sm font-medium text-[#6E474F] tabular-nums">
                02. Keahlian Utama
              </p>
              <h2
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#331B20] leading-tight"
                style={{textWrap: 'balance'}}
              >
                Tiga pilar kompetensi dalam{' '}
                <span className="italic font-medium text-[#B83B48]">tata kelola acara</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#4F2D34]">
                Nilai kerja yang saya pegang di setiap kepanitiaan dan pameran untuk menjaga
                ketenangan tim serta kenyamanan tamu.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SKILLS.map((skill) => (
                <article
                  key={skill.number}
                  className="bg-[#FFF8F6] border border-[#ECC8C9] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#ECC8C9] pb-3">
                      <span className="font-editorial italic text-2xl font-semibold text-[#B83B48] tabular-nums">
                        {skill.number}
                      </span>
                      <RibbonBow className="w-7 h-4 text-[#D95C50]" />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#331B20]">
                        {skill.title}
                      </h3>
                      <p className="text-xs font-medium text-[#6E474F]">{skill.subtitle}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#4F2D34]">{skill.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Karya & Pengalaman */}
        <section id="karya" className="py-14 md:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-xl space-y-3">
                <p className="text-xs sm:text-sm font-medium text-[#6E474F] tabular-nums">
                  03. Karya & Pengalaman
                </p>
                <h2
                  className="font-editorial text-3xl sm:text-4xl font-semibold text-[#331B20] leading-tight"
                  style={{textWrap: 'balance'}}
                >
                  Jejak kontribusi di pameran{' '}
                  <span className="italic font-medium text-[#B83B48]">internasional & kampus</span>
                </h2>
              </div>

              {/* Interactive Segmented Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter kategori karya"
                className="inline-flex items-center gap-1 p-1 bg-[#FDF0EE] border border-[#ECC8C9] rounded-xl self-start md:self-auto"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab)}
                      className={`min-h-[40px] px-4 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B48] ${
                        isActive
                          ? 'bg-[#B83B48] text-white'
                          : 'text-[#6E474F] hover:text-[#331B20] hover:bg-[#FFF8F6]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Responsive Showcase Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {filteredWorks.map((work, index) => {
                const isFeatured =
                  activeFilter === 'Semua' && index === 0 && filteredWorks.length === 3;

                return (
                  <article
                    key={work.id}
                    className={`group bg-white border border-[#ECC8C9] rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 ${
                      isFeatured ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                    }`}
                  >
                    <div
                      className={`p-3 pb-0 ${
                        isFeatured ? 'lg:col-span-7 lg:p-4 lg:pr-0' : ''
                      }`}
                    >
                      <div
                        className={`overflow-hidden rounded-xl aspect-[4/3] ${
                          isFeatured ? 'lg:h-full' : ''
                        }`}
                      >
                        <ResilientImage
                          src={work.image}
                          alt={work.imageAlt}
                          fallbackTitle={work.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>

                    <div
                      className={`p-6 sm:p-7 flex flex-col justify-between gap-6 flex-1 ${
                        isFeatured ? 'lg:col-span-5 lg:p-8' : ''
                      }`}
                    >
                      <div className="space-y-3">
                        <p className="text-xs font-medium text-[#6E474F] tabular-nums">
                          {work.year} <span aria-hidden="true">·</span> {work.location}{' '}
                          <span aria-hidden="true">·</span> {work.role}
                        </p>

                        <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#331B20]">
                          {work.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-[#4F2D34]">{work.summary}</p>
                      </div>

                      <div className="pt-4 border-t border-[#F3DCE0] flex items-center justify-between gap-4">
                        <span className="text-xs font-medium text-[#6E474F]">{work.role}</span>
                        <button
                          type="button"
                          onClick={() => setSelectedWork(work)}
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-medium text-[#B83B48] bg-[#FDF0EE] hover:bg-[#F9DADD] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B48]"
                        >
                          <span>Detail Karya</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Vintage Lace Section Edge */}
        <div className="h-3 w-full vintage-lace-border" aria-hidden="true" />

        {/* 5. Kontak */}
        <section id="kontak" className="py-14 md:py-20 bg-[#FDF0EE]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#FFFDFC] border border-[#ECC8C9] rounded-2xl p-6 sm:p-10 md:p-12 space-y-8">
              <div className="text-center max-w-xl mx-auto space-y-3">
                <div className="flex justify-center">
                  <RibbonBow className="w-9 h-5 text-[#D95C50]" />
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#6E474F] tabular-nums">
                  04. Kontak & Kolaborasi
                </p>
                <h2
                  className="font-editorial text-3xl sm:text-4xl font-semibold text-[#331B20]"
                  style={{textWrap: 'balance'}}
                >
                  Mari terhubung untuk{' '}
                  <span className="italic font-medium text-[#B83B48]">acara berikutnya</span>
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#4F2D34]">
                  Terbuka untuk peluang magang industri MICE, tim{' '}
                  <span className="italic">business matching</span>, maupun kolaborasi
                  penyelenggaraan acara.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email Card */}
                <div className="border border-[#ECC8C9] bg-[#FFF8F6] rounded-xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#6E474F]">Surat Elektronik (Email)</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block font-editorial text-xl sm:text-2xl font-semibold text-[#331B20] hover:text-[#B83B48] transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#B83B48] hover:bg-[#9E2F3B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B83B48]"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Kirim Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-medium text-[#331B20] bg-white border border-[#DFB2B5] hover:bg-[#FDF0EE] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B48]"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="w-4 h-4 text-[#B83B48]" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#6E474F]" aria-hidden="true" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Instagram Card */}
                <div className="border border-[#ECC8C9] bg-[#FFF8F6] rounded-xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#6E474F]">Instagram</p>
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-editorial text-xl sm:text-2xl font-semibold text-[#331B20] hover:text-[#B83B48] transition-colors"
                    >
                      {PROFILE.instagramHandle}
                    </a>
                  </div>

                  <div className="pt-2">
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-medium text-[#B83B48] bg-white border border-[#DFB2B5] hover:bg-[#F9DADD] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B48]"
                    >
                      <span>Buka Profil Instagram</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#ECC8C9] bg-[#FFF8F6] py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E474F]">
          <p className="text-center sm:text-left">
            © 2026 {PROFILE.fullName} <span aria-hidden="true">·</span> MICE Politeknik Negeri
            Jakarta
          </p>
          <a
            href="#pembuka"
            className="inline-flex items-center min-h-[40px] px-2 hover:text-[#B83B48] transition-colors whitespace-nowrap shrink-0"
          >
            Kembali ke atas
          </a>
        </div>
      </footer>

      <ProjectLightbox work={selectedWork} onClose={() => setSelectedWork(null)} />
    </div>
  );
}
