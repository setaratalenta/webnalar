import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle, Users, Zap, BookOpen, Monitor, Award, Briefcase, Activity, Factory, Shield, Box, Layers, Globe, Play, Server, Database, Calendar, Tag, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [activeTab, setActiveTab] = useState('dasar');
  const [currentLmsSlide, setCurrentLmsSlide] = useState(0);

  const lmsImages = [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop", // Dashboard
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop", // Analytics
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop", // Student Mgmt
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop", // Coding/Tech
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop"  // Classroom
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentLmsSlide((prev) => (prev + 1) % lmsImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [lmsImages.length]);

  const nextSlide = () => setCurrentLmsSlide((prev) => (prev + 1) % lmsImages.length);
  const prevSlide = () => setCurrentLmsSlide((prev) => (prev - 1 + lmsImages.length) % lmsImages.length);


  const educationTabs = [
    {
      id: 'dasar',
      label: 'Pendidikan Dasar',
      icon: BookOpen,
      color: 'blue',
      title: 'Pendidikan Dasar (SD/MI)',
      desc: 'Hidupkan imajinasi siswa dengan pengalaman belajar yang magis. Siswa dapat berjalan di antara dinosaurus, menjelajahi hutan hujan, atau mengunjungi planet lain tanpa meninggalkan kelas.',
      features: ['Meningkatkan kosa kata dan literasi', 'Visualisasi konsep abstrak', 'Pengalaman bercerita yang imersif'],
      imageColor: 'bg-green-100',
    },
    {
      id: 'menengah',
      label: 'Pendidikan Menengah',
      icon: Activity,
      color: 'red',
      title: 'Pendidikan Menengah (SMP/SMA)',
      desc: 'Bawa pelajaran Sains, Sejarah, dan Geografi ke tingkat berikutnya. Siswa dapat membedah katak virtual, mengunjungi situs bersejarah, atau melihat reaksi kimia molekuler secara langsung.',
      features: ['Simulasi laboratorium aman', 'Eksplorasi sejarah interaktif', 'Pemahaman konsep kompleks'],
      imageColor: 'bg-blue-100',
    },
    {
      id: 'kejuruan',
      label: 'Pendidikan Kejuruan',
      icon: Briefcase,
      color: 'orange',
      title: 'Pendidikan Kejuruan (SMK)',
      desc: 'Pelatihan keterampilan teknis yang aman dan hemat biaya. Simulasikan pengoperasian mesin berat, perbaikan otomotif, atau prosedur keselamatan kerja tanpa risiko fisik.',
      features: ['Pelatihan K3 (Keselamatan Kerja)', 'Simulasi mesin industri', 'Penghematan bahan praktek'],
      imageColor: 'bg-orange-100',
    },
    {
      id: 'tinggi',
      label: 'Pendidikan Tinggi',
      icon: Award,
      color: 'purple',
      title: 'Pendidikan Tinggi',
      desc: 'Fasilitasi riset tingkat lanjut dan studi profesional. Dari simulasi bedah kedokteran hingga perancangan arsitektur, VR membuka batas baru dalam akademisi.',
      features: ['Visualisasi data kompleks', 'Simulasi medis & anatomi', 'Desain & Prototyping'],
      imageColor: 'bg-purple-100',
    },
    {
      id: 'industri',
      label: 'Pendidikan Industri',
      icon: Factory,
      color: 'slate',
      title: 'Pelatihan Industri',
      desc: 'Tingkatkan kualitas SDM perusahaan dengan pelatihan yang konsisten dan terukur. Onboarding karyawan baru, pelatihan prosedur standar, dan soft skills.',
      features: ['Onboarding efisien', 'Simulasi situasi darurat', 'Standardisasi SOP'],
      imageColor: 'bg-slate-100',
    },
    {
      id: 'militer',
      label: 'Pendidikan Militer',
      icon: Shield,
      color: 'emerald',
      title: 'Pendidikan Militer',
      desc: 'Simulasi taktis dan pengenalan medan tempur yang realistis. Latih pengambilan keputusan cepat dalam situasi kritis tanpa membahayakan personil.',
      features: ['Simulasi taktis tempur', 'Pengenalan medan', 'Latihan pengambilan keputusan'],
      imageColor: 'bg-emerald-100',
    },
  ];

  const activeContent = educationTabs.find(tab => tab.id === activeTab);

  const [latestProducts, setLatestProducts] = useState([]);
  const [latestArticles, setLatestArticles] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, articlesRes] = await Promise.all([
          fetch('http://localhost:3001/api/products'),
          fetch('http://localhost:3001/api/articles')
        ]);
        
        const productsData = await productsRes.json();
        const articlesData = await articlesRes.json();

        if (productsData.data) {
            setLatestProducts(productsData.data.slice(0, 3));
        }
        if (articlesData.data) {
            setLatestArticles(articlesData.data.slice(0, 3));
        }
      } catch (error) {
        console.error('Error fetching data for home:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="font-sans text-gray-800">
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <iframe 
            className="w-full h-full object-cover scale-150 pointer-events-none"
            src="https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1&mute=1&loop=1&playlist=jfKfPfyJRdk&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3" 
            title="NalarXR Background" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>

        <div className="relative z-20 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
              Transform Learning with <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Virtual Reality</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto font-light">
              Engage Every Student, Every Lesson. Membawa pengalaman belajar imersif ke dalam ruang kelas Anda.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Link to="/produk" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center">
                Mulai Sekarang <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/kontak?agenda=demo" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-bold text-lg transition-all flex items-center">
                <Play className="mr-2 w-5 h-5" /> Lihat Demo
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Logo Slider */}
      <div className="bg-white py-12 border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-8">
          <p className="text-center text-sm font-bold text-gray-400 tracking-widest uppercase">Dipercaya oleh Institusi Pendidikan Terdepan</p>
        </div>
        
        <div className="relative w-full">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
          
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {/* Original Set */}
            <div className="flex items-center gap-16 px-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Globe className="w-8 h-8 text-blue-600" /> GLOBAL SCHOOL</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Award className="w-8 h-8 text-yellow-500" /> PRESTASI EDU</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><BookOpen className="w-8 h-8 text-green-600" /> PUSTAKA DIGITAL</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Shield className="w-8 h-8 text-purple-600" /> EDU GUARD</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Zap className="w-8 h-8 text-orange-500" /> TECH ACADEMY</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Monitor className="w-8 h-8 text-cyan-600" /> SMART CAMPUS</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Briefcase className="w-8 h-8 text-amber-700" /> VOCATIONAL PRO</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Factory className="w-8 h-8 text-slate-600" /> INDUSTRIAL TECH</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Activity className="w-8 h-8 text-red-500" /> SCIENCE LAB</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Database className="w-8 h-8 text-indigo-600" /> DATA CENTER UNIV</div>
            </div>

            {/* Duplicate Set for Loop */}
            <div className="flex items-center gap-16 px-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Globe className="w-8 h-8 text-blue-600" /> GLOBAL SCHOOL</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Award className="w-8 h-8 text-yellow-500" /> PRESTASI EDU</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><BookOpen className="w-8 h-8 text-green-600" /> PUSTAKA DIGITAL</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Shield className="w-8 h-8 text-purple-600" /> EDU GUARD</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Zap className="w-8 h-8 text-orange-500" /> TECH ACADEMY</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Monitor className="w-8 h-8 text-cyan-600" /> SMART CAMPUS</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Briefcase className="w-8 h-8 text-amber-700" /> VOCATIONAL PRO</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Factory className="w-8 h-8 text-slate-600" /> INDUSTRIAL TECH</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Activity className="w-8 h-8 text-red-500" /> SCIENCE LAB</div>
               <div className="flex items-center gap-3 font-bold text-xl text-gray-700"><Database className="w-8 h-8 text-indigo-600" /> DATA CENTER UNIV</div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Cards Selection */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pilih Solusi Pembelajaran</h2>
            <p className="text-xl text-gray-500">Dua pendekatan canggih untuk kebutuhan pendidikan yang berbeda.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Card 1: Digital Content */}
            <div className="group bg-white rounded-[2rem] p-10 shadow-lg hover:shadow-xl transition-all border border-gray-100 flex flex-col items-center text-center">
                <div className="w-full h-64 mb-8 flex items-center justify-center">
                     <img 
                      src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=500&auto=format&fit=crop" 
                      alt="Digital Content Computer" 
                      className="h-full w-auto object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500"
                     />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Digital Content</h3>
                <p className="text-gray-500 text-lg mb-8 leading-relaxed max-w-md">
                  Perpustakaan konten VR/AR terbesar yang selaras dengan kurikulum nasional. Jelajahi ribuan modul siap pakai.
                </p>
                <div className="mt-auto pt-4">
                    <button className="bg-slate-900 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-slate-800 transition-colors flex items-center shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200">
                      Eksplorasi Konten
                    </button>
                </div>
            </div>

            {/* Card 2: Mixed Reality */}
            <div className="group bg-white rounded-[2rem] p-10 shadow-lg hover:shadow-xl transition-all border border-gray-100 flex flex-col items-center text-center">
                <div className="w-full h-64 mb-8 flex items-center justify-center">
                     <img 
                      src="https://images.unsplash.com/photo-1592478411213-61535f94e0ca?q=80&w=500&auto=format&fit=crop" 
                      alt="Mixed Reality Headset" 
                      className="h-full w-auto object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500"
                     />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Mixed Reality</h3>
                <p className="text-gray-500 text-lg mb-8 leading-relaxed max-w-md">
                  Hadirkan laboratorium virtual ke ruang kelas nyata Anda. Interaksi langsung dengan objek 3D tanpa kehilangan konteks lingkungan.
                </p>
                 <div className="mt-auto pt-4">
                    <button className="bg-slate-900 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-slate-800 transition-colors flex items-center shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200">
                      Lihat Teknologi MR
                    </button>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interaktif LMS */}
      <section className="py-24 bg-white overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-20">
              <div className="lg:w-1/2 relative">
                 <div className="absolute -top-10 -left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                 <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
                 
                 <div className="relative bg-white rounded-3xl shadow-2xl p-2 border border-gray-100 rotate-2 hover:rotate-0 transition-transform duration-500 group">
                    <div className="bg-gray-900 rounded-2xl overflow-hidden aspect-video relative">
                        {/* Image Slider */}
                        <div className="w-full h-full relative">
                            {lmsImages.map((img, idx) => (
                                <div 
                                    key={idx}
                                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${currentLmsSlide === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                                >
                                    <img 
                                        src={img} 
                                        alt={`LMS Feature ${idx + 1}`} 
                                        className="w-full h-full object-cover"
                                    />
                                    {/* Overlay Gradient per slide if needed, or global */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                                </div>
                            ))}
                        </div>

                        {/* Navigation Arrows */}
                        <button 
                            onClick={(e) => { e.preventDefault(); prevSlide(); }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition-all opacity-0 group-hover:opacity-100 transform hover:scale-110"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button 
                            onClick={(e) => { e.preventDefault(); nextSlide(); }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition-all opacity-0 group-hover:opacity-100 transform hover:scale-110"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        {/* Dots Indicators */}
                        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
                            {lmsImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentLmsSlide(idx)}
                                    className={`h-2 rounded-full transition-all duration-300 ${currentLmsSlide === idx ? 'bg-white w-8' : 'bg-white/50 w-2 hover:bg-white/80'}`}
                                    aria-label={`Go to slide ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                 </div>
              </div>
              <div className="lg:w-1/2">
                 <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Platform Pendidikan Terintegrasi</span>
                 <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mt-2 mb-6 leading-tight">
                   LMS Interaktif <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">NalarXR</span>
                 </h2>
                 <p className="text-xl text-gray-500 mb-8 leading-relaxed">
                   Satu platform untuk mengelola seluruh pengalaman belajar. Guru memegang kendali penuh, siswa fokus pada materi.
                 </p>
                 
                 <div className="space-y-8">
                    <div className="flex gap-4">
                       <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                          <Users className="w-6 h-6" />
                       </div>
                       <div>
                          <h4 className="text-xl font-bold text-gray-900 mb-2">Manajemen Kelas Terpusat</h4>
                          <p className="text-gray-600">Kirim konten ke 30+ headset sekaligus, pantau status baterai, dan lihat apa yang siswa lihat secara real-time.</p>
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                          <Database className="w-6 h-6" />
                       </div>
                       <div>
                          <h4 className="text-xl font-bold text-gray-900 mb-2">Analitik Pembelajaran</h4>
                          <p className="text-gray-600">Lacak kemajuan siswa, skor kuis VR, dan tingkat partisipasi dengan laporan detail.</p>
                       </div>
                    </div>
                 </div>
                 
                 <div className="mt-10">
                    <Link to="/platform" className="text-blue-600 font-bold text-lg hover:text-blue-800 flex items-center group">
                       Pelajari Fitur LMS <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                 </div>
              </div>
            </div>
         </div>
      </section>

      {/* 5. Benefits / Stats (Moved up) */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Mengapa Menggunakan NalarXR?</h2>
            <p className="text-blue-200 text-lg">Dampak nyata teknologi imersif terhadap hasil belajar siswa.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-xl bg-blue-800 border border-blue-700">
              <div className="text-5xl font-extrabold text-yellow-400 mb-2">4x</div>
              <div className="text-xl font-bold mb-2">Lebih Fokus</div>
              <p className="text-blue-200">Siswa lebih terlibat dan minim distraksi saat belajar dalam VR.</p>
            </div>
            <div className="p-6 rounded-xl bg-blue-800 border border-blue-700">
              <div className="text-5xl font-extrabold text-yellow-400 mb-2">275%</div>
              <div className="text-xl font-bold mb-2">Lebih Percaya Diri</div>
              <p className="text-blue-200">Peningkatan kepercayaan diri siswa dalam menerapkan materi yang dipelajari.</p>
            </div>
            <div className="p-6 rounded-xl bg-blue-800 border border-blue-700">
              <div className="text-5xl font-extrabold text-yellow-400 mb-2">4x</div>
              <div className="text-xl font-bold mb-2">Lebih Cepat Paham</div>
              <p className="text-blue-200">Retensi pengetahuan yang lebih baik dibandingkan metode tradisional.</p>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-blue-300 opacity-60">
            *Berdasarkan riset implementasi VR dalam pendidikan (PWC Report)
          </div>
        </div>
      </section>

      {/* 6. Target Audience (Tabs) - Redesigned as Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Solusi Untuk Setiap Jenjang</h2>
            <p className="text-gray-500 text-lg">Kami mendukung ekosistem pendidikan dari dasar hingga profesional.</p>
          </div>

          {/* Tabs Navigation - Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {educationTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center p-6 rounded-2xl transition-all duration-300 border-2 cursor-pointer group ${
                  activeTab === tab.id
                    ? 'border-blue-600 bg-white shadow-xl scale-105 z-10'
                    : 'border-gray-100 bg-gray-50 hover:border-blue-200 hover:bg-white hover:shadow-md'
                }`}
              >
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-colors ${
                   activeTab === tab.id ? `bg-${tab.color}-100` : 'bg-white shadow-sm group-hover:bg-blue-50'
                }`}>
                   <tab.icon className={`w-10 h-10 ${activeTab === tab.id ? `text-${tab.color}-600` : 'text-gray-400 group-hover:text-blue-500'}`} />
                </div>
                <span className={`font-bold text-sm text-center leading-tight ${activeTab === tab.id ? 'text-gray-900' : 'text-gray-500'}`}>
                  {tab.label}
                </span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 min-h-[500px] animate-fade-in-up">
            <div className="flex flex-col lg:flex-row h-full">
              {/* Left Image Placeholder */}
              <div className={`lg:w-1/2 ${activeContent.imageColor} p-12 flex items-center justify-center min-h-[400px] relative overflow-hidden`}>
                 <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                 <div className="text-center relative z-10">
                   <div className="bg-white/30 backdrop-blur-sm p-8 rounded-full mb-6 inline-block">
                      <activeContent.icon className="w-32 h-32 text-gray-800/80" />
                   </div>
                   <h3 className="text-3xl font-black text-gray-900/40 uppercase tracking-widest">ILUSTRASI</h3>
                 </div>
              </div>
              
              {/* Right Content */}
              <div className="lg:w-1/2 p-10 lg:p-20 flex flex-col justify-center">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 w-fit bg-${activeContent.color}-100 text-${activeContent.color}-700`}>
                  Jenjang Pendidikan
                </span>
                <h3 className="text-4xl font-bold text-gray-900 mb-6">{activeContent.title}</h3>
                <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                  {activeContent.desc}
                </p>
                <ul className="space-y-4 mb-12">
                  {activeContent.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700 text-lg">
                      <div className={`mr-4 p-1 rounded-full bg-${activeContent.color}-100 text-${activeContent.color}-600`}>
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div>
                  <Link
                    to={`/xr-pendidikan/${activeContent.id}`}
                    className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl text-white bg-gray-900 hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                  >
                    Pelajari Selengkapnya <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Produk Terbaru</h2>
                    <p className="text-gray-500">Inovasi terbaru untuk pengalaman belajar yang lebih baik.</p>
                </div>
                <Link to="/produk" className="hidden md:flex items-center text-blue-600 font-bold hover:text-blue-800 transition-colors">
                    Lihat Semua Produk <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {latestProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col h-full">
                        <div className="relative h-48 overflow-hidden">
                             <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-gray-900/0 transition-colors z-10"></div>
                             <img 
                               src={product.image} 
                               alt={product.title} 
                               className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                             />
                             <div className="absolute top-4 left-4 z-20">
                                <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                                  <Tag className="w-3 h-3" /> {product.category}
                                </span>
                             </div>
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                                {product.title}
                            </h3>
                            <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-1">
                                {product.description}
                            </p>
                            <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                                {product.price > 0 && (
                                   <span className="font-bold text-green-600">
                                     {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(product.price)}
                                   </span>
                                )}
                                <Link to={`/produk/${product.id}`} className="text-blue-600 font-bold text-sm hover:underline">
                                    Detail
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
             <div className="mt-8 text-center md:hidden">
                <Link to="/produk" className="inline-flex items-center text-blue-600 font-bold hover:text-blue-800 transition-colors">
                    Lihat Semua Produk <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
            </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Wawasan & Berita</h2>
                    <p className="text-gray-500">Update terkini seputar teknologi pendidikan.</p>
                </div>
                <Link to="/artikel" className="hidden md:flex items-center text-blue-600 font-bold hover:text-blue-800 transition-colors">
                    Lihat Semua Artikel <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {latestArticles.map((article) => (
                    <div key={article.id} className="group cursor-pointer">
                        <div className="rounded-2xl overflow-hidden mb-4 h-56 relative">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
                            <img 
                                src={article.image} 
                                alt={article.title} 
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                            />
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                             <span className="flex items-center gap-1">
                               <Calendar className="w-3 h-3" /> 
                               {new Date(article.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                             </span>
                             <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">
                               {article.seo_keywords ? article.seo_keywords.split(',')[0] : 'Umum'}
                             </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                            {article.title}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                             {article.content ? article.content.substring(0, 100) + '...' : ''}
                        </p>
                        <Link to="/artikel" className="text-blue-600 font-bold text-sm hover:text-blue-800 flex items-center gap-1">
                            Baca Selengkapnya <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                ))}
            </div>
             <div className="mt-8 text-center md:hidden">
                <Link to="/artikel" className="inline-flex items-center text-blue-600 font-bold hover:text-blue-800 transition-colors">
                    Lihat Semua Artikel <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
            </div>
        </div>
      </section>

      {/* 7. Call to Action / Footer Area */}
      <section className="bg-gray-50 py-20 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Siap Mengubah Cara Belajar di Sekolah Anda?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Bergabunglah dengan ratusan sekolah di Indonesia yang telah menggunakan NalarXR.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link
               to="/kontak?agenda=demo"
               className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md transition-colors"
             >
               Hubungi Kami
             </Link>
             <a
               href="#"
               className="px-8 py-4 bg-white border border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition-colors"
             >
               Download Brosur
             </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
