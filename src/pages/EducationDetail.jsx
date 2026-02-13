import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Play, ArrowRight, Download, Calendar } from 'lucide-react';
import { educationData } from '../data/educationData';

const EducationDetail = () => {
  const { id } = useParams();
  const data = educationData[id];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Halaman Tidak Ditemukan</h1>
          <p className="text-gray-600 mb-8">Maaf, kategori pendidikan yang Anda cari tidak tersedia.</p>
          <Link to="/" className="text-blue-600 hover:text-blue-800 font-bold flex items-center justify-center">
            <ArrowLeft className="mr-2" /> Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  // Helper to determine text/bg colors based on data.color
  const getColorClasses = (color) => {
    const colors = {
      blue: { text: 'text-blue-600', bg: 'bg-blue-600', bgLight: 'bg-blue-50', border: 'border-blue-200' },
      red: { text: 'text-red-600', bg: 'bg-red-600', bgLight: 'bg-red-50', border: 'border-red-200' },
      orange: { text: 'text-orange-600', bg: 'bg-orange-600', bgLight: 'bg-orange-50', border: 'border-orange-200' },
      purple: { text: 'text-purple-600', bg: 'bg-purple-600', bgLight: 'bg-purple-50', border: 'border-purple-200' },
      slate: { text: 'text-slate-600', bg: 'bg-slate-600', bgLight: 'bg-slate-50', border: 'border-slate-200' },
      emerald: { text: 'text-emerald-600', bg: 'bg-emerald-600', bgLight: 'bg-emerald-50', border: 'border-emerald-200' },
    };
    return colors[color] || colors.blue;
  };

  const theme = getColorClasses(data.color);

  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={data.heroImage} 
            alt={data.title} 
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-r from-${data.color}-900/90 to-black/60`}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-white">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" /> Kembali
          </Link>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            {data.title}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl font-light leading-relaxed">
            {data.subtitle}
          </p>
        </div>
      </section>

      {/* Overview & Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-2/3">
              <h2 className={`text-3xl font-bold mb-6 ${theme.text}`}>Tentang Program</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {data.description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.stats.map((stat, idx) => (
                  <div key={idx} className={`p-6 rounded-2xl ${theme.bgLight} border ${theme.border} text-center`}>
                    <div className={`text-4xl font-extrabold ${theme.text} mb-1`}>{stat.value}</div>
                    <div className="text-sm font-bold text-gray-500 uppercase tracking-wide">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/3 w-full">
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-lg sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Mulai Transformasi Digital</h3>
                <div className="space-y-4">
                  <Link to="/kontak?agenda=demo" className={`w-full py-4 ${theme.bg} hover:opacity-90 text-white font-bold rounded-xl flex items-center justify-center transition-all shadow-md`}>
                    <Calendar className="w-5 h-5 mr-2" /> Jadwalkan Demo
                  </Link>
                  <button className="w-full py-4 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-bold rounded-xl flex items-center justify-center transition-all">
                    <Download className="w-5 h-5 mr-2" /> Unduh Brosur
                  </button>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-sm text-gray-500 mb-2">Butuh konsultasi langsung?</p>
                  <p className={`text-lg font-bold ${theme.text}`}>+62 812-3456-7890</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jurusan (SMK Specific) */}
      {data.jurusan && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">10 Jurusan Prioritas SMK</h2>
              <p className="text-gray-500 text-lg">Modul kejuruan siap pakai sesuai standar industri (Link & Match).</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.jurusan.map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                  <div className="h-48 overflow-hidden relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className={`absolute top-4 right-4 w-12 h-12 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm ${theme.text}`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">{item.name}</h3>
                    <p className="text-gray-600 mb-6 line-clamp-3">{item.desc}</p>
                    <div className="flex items-center text-orange-600 font-bold text-sm cursor-pointer">
                      Lihat Modul <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Modules (General) */}
      {data.modules && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Modul Unggulan</h2>
              <p className="text-gray-500 text-lg">Contoh konten interaktif yang siap digunakan di kelas.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {data.modules.map((mod, idx) => (
                <div key={idx} className="flex flex-col md:flex-row bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-300 transition-colors">
                  <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden group">
                    <img src={mod.image} alt={mod.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50">
                        <Play className="w-5 h-5 text-white fill-current" />
                      </div>
                    </div>
                  </div>
                  <div className="p-8 md:w-3/5 flex flex-col justify-center">
                    <span className={`text-xs font-bold uppercase tracking-wider mb-2 ${theme.text}`}>{mod.category}</span>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{mod.title}</h3>
                    <p className="text-gray-600 mb-6">{mod.desc}</p>
                    <button className={`self-start px-5 py-2 rounded-lg bg-white border border-gray-300 text-sm font-bold text-gray-700 hover:bg-gray-100 transition-colors`}>
                      Preview Konten
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Footer for Page */}
      <section className={`py-16 ${theme.bg} text-white`}>
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-6">Siap untuk Mengimplementasikan di Sekolah Anda?</h2>
          <p className="text-xl text-white/80 mb-10">
            Dapatkan akses penuh ke ribuan konten {data.title} hari ini.
          </p>
          <Link to="/kontak" className="px-10 py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-lg inline-block">
            Hubungi Sales Kami
          </Link>
        </div>
      </section>
    </div>
  );
};

export default EducationDetail;
