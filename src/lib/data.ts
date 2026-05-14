import { Project, Achievement, Profile } from '@/types';

export const profile: Profile = {
  name: 'Rifky Satria Aftansabil',
  roles: [
    'Backend Developer',
    'Web Developer',
    'Database Designer',
    'SMK Student'
  ],
  bio: 'Backend Developer dengan passion membangun sistem yang efisien, aman, dan terstruktur untuk mendukung aplikasi modern.',
  image: '/profile2.png',
  stats: {
    projects: '7+',
    experience: '2+ Years'
  },
  skills: ['HTML', 'CSS', 'JavaScript', 'Java', 'MySQL', 'Next.js', 'PHP', 'Node.js'],
  contact: {
    email: 'aftansabils@gmail.com',
    linkedin: 'https://www.linkedin.com/in/aftansabils/',
    instagram: '@aftansabill',
    github: 'https://github.com/aftansabilbejir'
  }
};

export const projects: Project[] = [
  {
    id: 'website-sarpras',
    title: 'Website Sarpras',
    image: '/sarpras.jpeg',
    description: 'Sistem peminjaman sarana prasarana berbasis web.',
    longDescription: 'Platform komprehensif untuk mengelola peminjaman sarana dan prasarana sekolah dengan sistem booking, approval, dan tracking yang terintegrasi.',
    techStack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    demoUrl: '#',
    githubUrl: '#',
    features: [
      'Sistem booking online real-time',
      'Dashboard admin untuk approval',
      'Notifikasi otomatis via email',
      'Laporan penggunaan dan statistik',
      'Multi-role user management',
      'Kalender ketersediaan'
    ],
    challenges: 'Menghandle konflik jadwal peminjaman dan optimasi query database untuk performa yang lebih baik.',
    outcomes: 'Mengurangi waktu proses peminjaman hingga 70% dan meningkatkan efisiensi pengelolaan aset sekolah.'
  },
  {
    id: 'bank-sampah',
    title: 'Bank Sampah',
    image: '/bs.png',
    description: 'Aplikasi desktop Java NetBeans untuk bank sampah.',
    longDescription: 'Aplikasi desktop untuk mengelola transaksi bank sampah, termasuk penimbangan, pencatatan, dan perhitungan saldo nasabah.',
    techStack: ['Java', 'MySQL', 'NetBeans', 'JDBC'],
    demoUrl: '#',
    githubUrl: '#',
    features: [
      'Manajemen data nasabah',
      'Pencatatan transaksi setoran sampah',
      'Perhitungan otomatis harga berdasar jenis sampah',
      'Laporan transaksi dan saldo',
      'Backup dan restore database'
    ],
    challenges: 'Membuat GUI yang user-friendly untuk operator dengan berbagai tingkat kemampuan teknis.',
    outcomes: 'Membantu digitalisasi operasional bank sampah dan meningkatkan transparansi transaksi.'
  },
  {
  id: 'Website-pendaftaran-osis',
  title: 'Projek Kelompok Website Pendaftaran OSIS SMKN 8 Malang',
  image: '/web.jpeg',
  description: 'Website pendaftaran anggota OSIS SMKN 8 Malang berbasis web.',
  longDescription: 'Platform pendaftaran OSIS SMKN 8 Malang yang memudahkan siswa mendaftar secara online, dilengkapi informasi organisasi, pengurus, program kerja, dan status pendaftaran secara real-time.',
  techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
  demoUrl: '#',
  githubUrl: '#',
  features: [
    'Formulir pendaftaran anggota OSIS online',
    'Halaman informasi visi, misi, dan program kerja',
    'Halaman profil pengurus OSIS',
    'Pengecekan status pendaftaran secara real-time',
    'Halaman syarat dan ketentuan pendaftaran',
    'FAQ seputar OSIS SMKN 8 Malang'
  ],
  challenges: 'Membangun sistem pendaftaran yang mudah digunakan oleh seluruh siswa dengan berbagai tingkat kemampuan teknologi.',
  outcomes: 'Mempermudah proses pendaftaran OSIS dan meningkatkan minat siswa untuk bergabung melalui tampilan yang modern dan informatif.'
}
];

export const achievements: Achievement[] = [
  {
    id: 'Menjuarai-beberapa-kompetisi-paskibra',
    title: 'Juara Paskibra',
    subtitle: 'Tingkat Malang Raya dan Jawa Timur',
    description: 'Meraih 8+ juara dalam kompetisi Paskibra tingkat Malang Raya dan Jawa Timur',
    date: '2024-2026',
    image: '/all.jpeg',
    details: [
      'Kompetisi diikuti oleh sekolah-sekolah se-Malang Raya dan Jawa Timur',
      'Penilaian meliputi PBB, variasi, formasi, dan kedisiplinan',
      'Persiapan intensif selama 3 bulan',
      'Kerjasama tim yang solid',
      'Menampilkan formasi inovatif',
      'Mendapat pujian dari dewan juri'
    ]
  },
  {
    id: 'juara-1-paskibra',
    title: 'Juara 1 Paskibra',
    subtitle: 'Tingkat Malang Raya',
    description: 'Meraih juara pertama dalam kompetisi Paskibra tingkat Malang Raya',
    date: 'November 2025',
    image: '/1.jpeg',
    details: [
      'Kompetisi diikuti oleh 20+ sekolah se-Malang Raya',
      'Penilaian meliputi PBB, formasi, dan kedisiplinan',
      'Persiapan intensif selama 3 bulan',
      'Kerjasama tim yang solid',
      'Menampilkan formasi inovatif',
      'Mendapat pujian dari dewan juri'
    ]
  },
  {
    id: 'peringkat-6-paskibra',
    title: 'Peringkat 6 Paskibra',
    subtitle: 'Tingkat Kota Malang',
    description: 'Mencapai peringkat 6 dalam kompetisi Paskibra tingkat Kota Malang',
    date: 'Januari 2026',
    image: '/62.jpeg',
    details: [
      'Kompetisi tingkat kota dengan 30+ peserta',
      'Menampilkan PBB variasi formasi yang kompleks',
      'Koordinasi tim yang baik',
      'Pengalaman berkompetisi di level kota dan luar kota',
      'Pembelajaran berharga untuk perbaikan',
      'Motivasi untuk terus berkembang'
    ]
  }
  ,{
    id: 'Best-PBB-3-Tingkat-Kota-Malang',
    title: 'Terbaik PBB 3',
    subtitle: 'Tingkat Kota Malang',
    description: 'Menorehkan prestasi sebagai terbaik PBB 3 dalam kompetisi Paskibra tingkat Kota Malang',
    date: 'Januari 2026',
    image: '/62.jpeg',
    details: [
      'Kompetisi tingkat kota dengan 30+ peserta',
      'Menampilkan PBB sesuai dengan standar yang ditetapkan',
      'Koordinasi tim yang baik',
      'Pengalaman berkompetisi di level kota dan luar kota',
      'Pembelajaran berharga untuk perbaikan',
      'Motivasi untuk terus berkembang'
    ]
  }
];