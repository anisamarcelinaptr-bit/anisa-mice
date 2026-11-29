import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

const NAV_LINKS = [
  {href: '#tentang', label: 'Tentang'},
  {href: '#keahlian', label: 'Keahlian'},
  {href: '#karya', label: 'Karya'},
  {href: '#kontak', label: 'Kontak'},
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8F6]/95 backdrop-blur-sm border-b border-[#ECC8C9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#pembuka"
          className="font-editorial text-xl md:text-2xl font-semibold italic tracking-tight text-[#331B20] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B48] rounded-sm"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6E474F]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#B83B48] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#B83B48] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B48] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + compact mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs md:text-sm font-medium text-white bg-[#B83B48] hover:bg-[#9E2F3B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B83B48]"
          >
            Hubungi Saya
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#331B20] hover:bg-[#FDF0EE] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B48]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi Seluler"
          className="md:hidden border-t border-[#ECC8C9] bg-[#FFF8F6] px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-[#331B20] hover:bg-[#FDF0EE] hover:text-[#B83B48] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontak"
            onClick={handleNavClick}
            className="sm:hidden flex items-center justify-center min-h-[44px] mt-2 px-4 py-2 text-sm font-medium text-white bg-[#B83B48] hover:bg-[#9E2F3B] rounded-lg transition-colors duration-150"
          >
            Hubungi Saya
          </a>
        </nav>
      )}
    </header>
  );
}
