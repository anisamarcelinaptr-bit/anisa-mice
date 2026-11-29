export type ProjectCategory = 'Semua' | 'Internasional' | 'Kampus';

export interface WorkItem {
  id: string;
  number: string;
  title: string;
  role: string;
  year: string;
  location: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export interface SkillItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export const PROFILE = {
  fullName: 'Anisa Marcelina Putri',
  shortName: 'Anisa Marcelina',
  program: 'Meeting, Incentive, Convention and Exhibition (MICE)',
  institution: 'Politeknik Negeri Jakarta (PNJ)',
  email: 'anisamarcelinaptr@gmail.com',
  instagramHandle: '@anisamrcln',
  instagramUrl: 'https://instagram.com/anisamrcln',
  heroImage: '/src/assets/images/hero_anisa_editorial_1795495648424.jpg',
  heroImageAlt: 'Potret editorial Anisa Marcelina Putri mengenakan blazer merah muda di atrium pameran',
};

export const SKILLS: SkillItem[] = [
  {
    number: '01',
    title: 'Responsibility',
    subtitle: 'Tanggung Jawab Penuh',
    description:
      'Menjaga amanah tugas secara konsisten dari tahap persiapan hingga pasca-acara, memastikan ketepatan jadwal, kelengkapan logistik, dan kesiapan tim di lapangan.',
  },
  {
    number: '02',
    title: 'Communication',
    subtitle: 'Komunikasi Persuasif & Hangat',
    description:
      'Membangun koordinasi yang jelas dan ramah bersama exhibitor, buyer internasional, vendor, serta rekan panitia agar setiap informasi tersampaikan tanpa hambatan.',
  },
  {
    number: '03',
    title: 'Problem Solving',
    subtitle: 'Sigap Mengurai Kendala',
    description:
      'Tetap tenang menghadapi dinamika acara yang cepat berubah, memetakan akar persoalan di lapangan, dan mengambil langkah solusi yang tepat guna menjaga kenyamanan tamu.',
  },
];

export const WORKS: WorkItem[] = [
  {
    id: 'asia-fashion-show-2025',
    number: '01',
    title: 'Asia Fashion Show 2025',
    role: 'Business Matching Team',
    year: '2025',
    location: 'Pameran Mode Internasional',
    category: 'Internasional',
    image: '/src/assets/images/work_asia_fashion_1795495648847.jpg',
    imageAlt: 'Area business matching pameran mode internasional dengan koleksi busana bernuansa merah muda dan krem',
    summary:
      'Berperan dalam Business Matching Team untuk mempertemukan exhibitor dan buyer industri mode secara terstruktur, mulai dari penjadwalan pertemuan hingga pendampingan di ruang temu bisnis.',
    highlights: [
      'Menyusun dan mengonfirmasi agenda pertemuan one-on-one antara pelaku merek mode dan calon mitra bisnis.',
      'Mendampingi proses registrasi serta memfasilitasi komunikasi awal di lounge business matching.',
      'Menjaga ketepatan durasi tiap sesi pertemuan agar alur pameran tetap kondusif dan produktif.',
    ],
  },
  {
    id: 'shanghai-trade-fair-2026',
    number: '02',
    title: 'Shanghai Trade Fair Show 2026',
    role: 'Business Matching Team',
    year: '2026',
    location: 'Shanghai · Pameran Dagang',
    category: 'Internasional',
    image: '/src/assets/images/work_shanghai_fair_1795495649038.jpg',
    imageAlt: 'Aula atrium pameran dagang internasional di Shanghai dengan deretan meja business matching',
    summary:
      'Terlibat sebagai bagian dari Business Matching Team pada pameran dagang berskala internasional di Shanghai, memastikan koordinasi pertemuan lintas negara berlangsung tertib dan profesional.',
    highlights: [
      'Mengelola penempatan meja temu serta kesiapan profil delegasi sebelum sesi business matching dimulai.',
      'Membantu menjembatani kendala jadwal maupun penyesuaian waktu antar peserta pameran secara cepat.',
      'Melakukan pencatatan kehadiran dan tindak lanjut umpan balik dari mitra yang berpartisipasi.',
    ],
  },
  {
    id: 'ospek-prodi-mice-pnj',
    number: '03',
    title: 'Ospek Prodi MICE PNJ',
    role: 'Divisi Konsumsi',
    year: 'Kepanitiaan Prodi',
    location: 'Politeknik Negeri Jakarta',
    category: 'Kampus',
    image: '/src/assets/images/work_mice_ospek_1795495649303.jpg',
    imageAlt: 'Meja persiapan konsumsi acara kampus dengan kotak kue berpita merah muda dan rangkaian bunga lembut',
    summary:
      'Menangani perencanaan, koordinasi vendor, serta distribusi konsumsi bagi seluruh mahasiswa baru dan panitia selama rangkaian orientasi Program Studi MICE PNJ.',
    highlights: [
      'Merancang daftar kebutuhan konsumsi harian sesuai anggaran dan preferensi alergi peserta.',
      'Berkoordinasi langsung dengan pihak penyedia makanan untuk menjamin ketepatan waktu pengantaran.',
      'Mengatur alur pembagian konsumsi di lapangan agar tetap rapi, higienis, dan selaras dengan rundown acara.',
    ],
  },
];
