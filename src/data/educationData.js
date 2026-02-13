import { BookOpen, Activity, Briefcase, Award, Factory, Shield, Cpu, Leaf, Zap, Wrench, Wifi, Hotel, Map, PenTool, HeartPulse, HardHat } from 'lucide-react';

export const educationData = {
  dasar: {
    title: "Pendidikan Dasar (SD/MI)",
    subtitle: "Membangun Fondasi STEM Sejak Dini dengan Keajaiban Virtual Reality",
    description: "NalarXR menghadirkan materi kurikulum Merdeka Belajar untuk tingkat SD/MI dalam format yang menyenangkan. Kami fokus pada pengenalan STEM (Science, Technology, Engineering, Math) yang kontekstual dengan alam dan budaya Indonesia.",
    heroImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop",
    color: "blue",
    stats: [
      { value: "500+", label: "Modul Sains Dasar" },
      { value: "100%", label: "Sesuai Kurikulum" },
      { value: "3D", label: "Interaktif Objek" }
    ],
    modules: [
      {
        title: "Jelajah Tata Surya",
        category: "Sains (IPA)",
        desc: "Ajak siswa terbang keluar angkasa, mendarat di Bulan, dan melihat perbandingan ukuran planet secara nyata.",
        image: "https://images.unsplash.com/photo-1614730341194-75c607ae82b3?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Ekosistem Hutan Tropis Indonesia",
        category: "Biologi & Lingkungan",
        desc: "Kunjungi hutan Kalimantan secara virtual. Pelajari rantai makanan, flora langka (Rafflesia), dan fauna endemik (Orangutan).",
        image: "https://images.unsplash.com/photo-1516937941344-00b4ec277c0b?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Anatomi Manusia Dasar",
        category: "Biologi",
        desc: "Mixed Reality memungkinkan siswa 'memegang' jantung yang berdetak dan melihat sistem rangka manusia di atas meja kelas.",
        image: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Matematika Bangun Ruang",
        category: "Matematika",
        desc: "Belajar volume dan luas permukaan dengan memanipulasi objek kubus, balok, dan bola dalam ruang 3D AR.",
        image: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?q=80&w=1000&auto=format&fit=crop"
      }
    ]
  },
  menengah: {
    title: "Pendidikan Menengah (SMP/SMA)",
    subtitle: "Eksplorasi Sains Kompleks dan Laboratorium Maya Tanpa Batas",
    description: "Tingkatkan pemahaman konsep abstrak fisika, kimia, dan biologi melalui simulasi laboratorium virtual yang aman dan biaya efisien. Persiapkan siswa untuk menghadapi tantangan Revolusi Industri 4.0.",
    heroImage: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop",
    color: "red",
    stats: [
      { value: "1000+", label: "Eksperimen Lab" },
      { value: "Safe", label: "Tanpa Risiko Kimia" },
      { value: "VR", label: "Full Immersion" }
    ],
    modules: [
      {
        title: "Laboratorium Kimia Virtual",
        category: "Kimia",
        desc: "Lakukan titrasi, pencampuran zat berbahaya, dan observasi reaksi molekuler dalam lingkungan virtual yang 100% aman.",
        image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Fisika: Mekanika & Listrik",
        category: "Fisika",
        desc: "Simulasi hukum Newton, rangkaian listrik dinamis, dan medan magnet yang sulit divisualisasikan di dunia nyata.",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Sejarah Kemerdekaan RI",
        category: "Sejarah",
        desc: "Saksikan detik-detik proklamasi dan pertempuran Surabaya dalam format film 360 derajat yang imersif.",
        image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Biologi Sel & DNA",
        category: "Biologi",
        desc: "Masuk ke dalam sel manusia, lihat replikasi DNA, dan cara kerja virus menginfeksi tubuh secara mikroskopis.",
        image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=1000&auto=format&fit=crop"
      }
    ]
  },
  kejuruan: {
    title: "Pendidikan Kejuruan (SMK)",
    subtitle: "Pelatihan Vokasi Berbasis Kompetensi Industri dengan Teknologi XR",
    description: "NalarXR menyediakan solusi pelatihan praktek untuk 10 jurusan SMK terpopuler di Indonesia. Menghemat biaya bahan praktek, mengurangi risiko kecelakaan kerja, dan mempercepat penguasaan skill teknis.",
    heroImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    color: "orange",
    stats: [
      { value: "10", label: "Jurusan Prioritas" },
      { value: "60%", label: "Hemat Biaya Praktek" },
      { value: "SOP", label: "Standar Industri" }
    ],
    jurusan: [
      {
        name: "Teknik Otomotif (TKR)",
        icon: Wrench,
        desc: "Bongkar pasang mesin mobil, diagnosa kerusakan ECU, dan sistem pengereman ABS secara virtual.",
        image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1000&auto=format&fit=crop"
      },
      {
        name: "Teknik Komputer & Jaringan (TKJ)",
        icon: Wifi,
        desc: "Simulasi topologi jaringan, crimping kabel, konfigurasi router/switch, dan maintenance server rack.",
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1000&auto=format&fit=crop"
      },
      {
        name: "Agribisnis (Pertanian)",
        icon: Leaf,
        desc: "Smart Farming VR: Pengoperasian drone penyiram, manajemen rumah kaca, dan teknik kultur jaringan.",
        image: "https://images.unsplash.com/photo-1625246333195-58403a79d864?q=80&w=1000&auto=format&fit=crop"
      },
      {
        name: "Energi Terbarukan",
        icon: Zap,
        desc: "Instalasi panel surya (PLTS), perawatan turbin angin, dan manajemen sistem baterai penyimpanan energi.",
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop"
      },
      {
        name: "Perhotelan",
        icon: Hotel,
        desc: "Simulasi Front Office, Housekeeping (Making Bed), dan prosedur standar pelayanan tamu VIP.",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop"
      },
      {
        name: "Pariwisata",
        icon: Map,
        desc: "Tour Guide Virtual training, manajemen event wisata, dan pengenalan destinasi wisata prioritas Indonesia.",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000&auto=format&fit=crop"
      },
      {
        name: "Teknik Pemesinan",
        icon: Factory,
        desc: "Pengoperasian mesin bubut CNC, teknik pengelasan (Welding) VR, dan keselamatan kerja bengkel.",
        image: "https://images.unsplash.com/photo-1565439396655-e763132646c7?q=80&w=1000&auto=format&fit=crop"
      },
      {
        name: "Teknik Elektro",
        icon: Cpu,
        desc: "Instalasi penerangan gedung bertingkat, panel distribusi listrik, dan otomasi industri (PLC).",
        image: "https://images.unsplash.com/photo-1555664424-778a69022365?q=80&w=1000&auto=format&fit=crop"
      },
      {
        name: "Kesehatan (Keperawatan)",
        icon: HeartPulse,
        desc: "Simulasi pemasangan infus, penanganan gawat darurat (CPR), dan perawatan pasien di ruang ICU.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop"
      },
      {
        name: "Arsitektur (DPIB)",
        icon: HardHat,
        desc: "Walkthrough desain bangunan 3D, inspeksi struktur, dan K3 konstruksi bangunan tinggi.",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop"
      }
    ]
  },
  tinggi: {
    title: "Pendidikan Tinggi (Universitas)",
    subtitle: "Riset dan Pendidikan Profesional Tingkat Lanjut",
    description: "Mendukung Tridharma Perguruan Tinggi dengan teknologi imersif untuk Fakultas Kedokteran, Teknik, dan Desain. Memungkinkan kolaborasi riset jarak jauh dan simulasi kasus kompleks.",
    heroImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2000&auto=format&fit=crop",
    color: "purple",
    stats: [
      { value: "Adv", label: "Research Tools" },
      { value: "Collab", label: "Multi-User" },
      { value: "Pro", label: "Medical Sim" }
    ],
    modules: [
      {
        title: "Bedah Kedokteran Virtual",
        category: "Kedokteran",
        desc: "Simulasi operasi bedah syaraf dan jantung dengan haptic feedback untuk mahasiswa spesialis.",
        image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Perencanaan Kota (Urban Planning)",
        category: "Arsitektur & Planologi",
        desc: "Visualisasi tata kota masa depan dengan data real-time, simulasi kemacetan dan banjir.",
        image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=1000&auto=format&fit=crop"
      }
    ]
  },
  industri: {
    title: "Pelatihan Industri & Korporasi",
    subtitle: "Upskilling Karyawan dengan Efisiensi Tinggi",
    description: "Solusi pelatihan K3 (HSE), prosedur operasional standar (SOP), dan soft skills untuk korporasi. Kurangi downtime mesin dan biaya pelatihan konvensional.",
    heroImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000&auto=format&fit=crop",
    color: "slate",
    stats: [
      { value: "Zero", label: "Risk Training" },
      { value: "ROI", label: "High Return" },
      { value: "LMS", label: "Integrated" }
    ],
    modules: [
      {
        title: "Fire Safety & Evacuation",
        category: "HSE (K3)",
        desc: "Simulasi pemadaman kebakaran dan prosedur evakuasi darurat di gedung bertingkat atau kilang minyak.",
        image: "https://images.unsplash.com/photo-1599401787271-7001476d338f?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Maintenance Alat Berat",
        category: "Teknis",
        desc: "Panduan AR step-by-step untuk perawatan excavator dan truk tambang di lapangan.",
        image: "https://images.unsplash.com/photo-1578322742698-c923304f4454?q=80&w=1000&auto=format&fit=crop"
      }
    ]
  },
  militer: {
    title: "Pendidikan Militer & Pertahanan",
    subtitle: "Kesiapan Tempur dan Strategi Taktis Modern",
    description: "Sistem simulasi tempur terintegrasi untuk melatih pengambilan keputusan taktis, pengenalan senjata, dan koordinasi tim dalam skenario pertempuran realistis.",
    heroImage: "https://images.unsplash.com/photo-1579911098606-2586f375c34e?q=80&w=2000&auto=format&fit=crop",
    color: "emerald",
    stats: [
      { value: "Tac", label: "Tactical Sim" },
      { value: "Wpn", label: "Weapon Drill" },
      { value: "Map", label: "Terrain Analysis" }
    ],
    modules: [
      {
        title: "Close Quarters Battle (CQB)",
        category: "Taktis",
        desc: "Latihan penyergapan ruangan dan pembebasan sandera dalam lingkungan virtual multi-user.",
        image: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Simulator Terjun Payung",
        category: "Pelatihan Khusus",
        desc: "Latihan navigasi udara dan pendaratan presisi menggunakan VR dan rig suspensi.",
        image: "https://images.unsplash.com/photo-1469406396016-013bfae5d83e?q=80&w=1000&auto=format&fit=crop"
      }
    ]
  }
};
