import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Monitor, BarChart, Wifi, Lock, Share2, CheckCircle, ArrowRight } from 'lucide-react';

const ManajemenKelas = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/90"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 text-blue-300 text-sm font-semibold mb-6 border border-blue-500/30">
            Platform Manajemen Pembelajaran Terpadu
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Kontrol Kelas Virtual <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Dalam Satu Genggaman</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
            NalarXR Classroom Management System (CMS) memungkinkan guru untuk mengelola, memantau, dan membimbing pengalaman VR/AR seluruh siswa secara real-time dari satu perangkat.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/kontak?agenda=demo" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-blue-500/30">
              Jadwalkan Demo Gratis
            </Link>
            <a href="#promo" className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg font-bold text-lg backdrop-blur-sm transition-all">
              Lihat Promo Spesial
            </a>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Fitur Unggulan LMS Interaktif</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dirancang khusus untuk memudahkan guru dalam mengintegrasikan teknologi imersif ke dalam kurikulum sehari-hari.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Monitor,
                title: "Simultaneous Launch",
                desc: "Luncurkan konten VR ke 30+ headset siswa secara bersamaan hanya dengan satu klik tombol."
              },
              {
                icon: Users,
                title: "Focus Tracking",
                desc: "Pantau apa yang dilihat setiap siswa secara real-time. Pastikan semua siswa fokus pada materi pelajaran."
              },
              {
                icon: Share2,
                title: "Content Distribution",
                desc: "Bagikan materi pembelajaran, kuis, dan tugas 3D langsung ke perangkat siswa tanpa kabel."
              },
              {
                icon: Lock,
                title: "Kiosk Mode",
                desc: "Kunci perangkat siswa pada aplikasi pembelajaran tertentu untuk mencegah distraksi."
              },
              {
                icon: BarChart,
                title: "Analytics Dashboard",
                desc: "Dapatkan laporan detail tentang partisipasi siswa, nilai kuis, dan durasi penggunaan materi."
              },
              {
                icon: Wifi,
                title: "Offline Support",
                desc: "Tetap berfungsi lancar meski tanpa koneksi internet stabil dengan sistem sinkronisasi lokal."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Section */}
      <section id="promo" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-3xl overflow-hidden shadow-2xl relative">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>

            <div className="grid md:grid-cols-2 gap-12 items-center p-12 relative z-10">
              <div className="text-white">
                <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-4 inline-block">
                  Promo Terbatas
                </span>
                <h2 className="text-4xl font-bold mb-6">Paket Sekolah Digital 2024</h2>
                <div className="space-y-4 mb-8">
                  {[
                    "Lisensi LMS NalarXR untuk 1 Tahun (Unlimited Guru)",
                    "Gratis 300+ Konten Premium VR/AR",
                    "Pelatihan Guru Bersertifikat (2 Hari)",
                    "Dukungan Teknis Prioritas 24/7"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center">
                      <CheckCircle className="w-6 h-6 text-green-400 mr-3 flex-shrink-0" />
                      <span className="text-lg text-blue-100">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-extrabold">Diskon 40%</span>
                  <span className="text-xl text-blue-200 line-through">Rp 25.000.000</span>
                </div>
                <Link to="/kontak?promo=sekolah-digital" className="inline-flex items-center px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-yellow-900 font-bold rounded-lg transition-colors">
                  Klaim Promo Sekarang <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <p className="mt-4 text-sm text-blue-300">*Promo berlaku hingga 31 Desember 2024 untuk 50 sekolah pertama.</p>
              </div>
              <div className="hidden md:block relative">
                 <img 
                   src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop" 
                   alt="Dashboard Preview" 
                   className="rounded-xl shadow-2xl border-4 border-white/10 transform rotate-2 hover:rotate-0 transition-transform duration-500"
                 />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ManajemenKelas;
