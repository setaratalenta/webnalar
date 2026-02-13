import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Download, FileText, CheckCircle, Calendar, MessageSquare, BookOpen, Monitor } from 'lucide-react';

const Kontak = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    institution: '',
    phone: '',
    agenda: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const agendaParam = params.get('agenda');
    const promoParam = params.get('promo');
    
    if (agendaParam === 'demo') {
      setFormData(prev => ({ ...prev, agenda: 'Request Demo' }));
    }
    if (promoParam) {
      setFormData(prev => ({ ...prev, message: `Saya tertarik dengan promo: ${promoParam}` }));
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo(0, 0);
    }, 1000);
  };

  const downloads = [
    {
      title: "Company Profile 2024",
      type: "PDF",
      size: "4.2 MB",
      desc: "Profil lengkap NalarXR, visi misi, dan portofolio proyek.",
      icon: FileText
    },
    {
      title: "Katalog Produk Pendidikan",
      type: "PDF",
      size: "12.5 MB",
      desc: "Daftar lengkap modul VR/AR untuk SD, SMP, SMA, dan SMK.",
      icon: BookOpen
    },
    {
      title: "Spesifikasi Teknis Hardware",
      type: "PDF",
      size: "1.8 MB",
      desc: "Persyaratan perangkat keras minimal untuk menjalankan NalarXR.",
      icon: Monitor
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Header */}
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Hubungi Tim NalarXR</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Punya pertanyaan tentang implementasi VR di sekolah Anda? Atau ingin menjadwalkan demo langsung? Kami siap membantu.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Pesan Terkirim!</h3>
                  <p className="text-gray-500 mb-8">
                    Terima kasih telah menghubungi kami. Tim kami akan merespons dalam waktu 1x24 jam kerja.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-blue-600 font-semibold hover:underline"
                  >
                    Kirim pesan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 text-blue-600" />
                    Kirim Pesan
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors outline-none"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Institusi</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors outline-none"
                        placeholder="nama@sekolah.sch.id"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nama Sekolah / Instansi</label>
                      <input 
                        type="text" 
                        name="institution"
                        required
                        value={formData.institution}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors outline-none"
                        placeholder="SMK Negeri 1 Jakarta"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nomor WhatsApp</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors outline-none"
                        placeholder="0812..."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Agenda / Topik</label>
                    <select 
                      name="agenda"
                      value={formData.agenda}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors outline-none bg-white"
                    >
                      <option value="General Inquiry">Pertanyaan Umum</option>
                      <option value="Request Demo">Permintaan Demo Produk</option>
                      <option value="Partnership">Kerjasama / Partnership</option>
                      <option value="Support">Bantuan Teknis</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pesan Tambahan</label>
                    <textarea 
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors outline-none"
                      placeholder="Ceritakan kebutuhan spesifik sekolah Anda..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" /> Kirim Pesan
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Info & Downloads */}
          <div className="space-y-12">
            {/* Info */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Kantor Pusat</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0 mt-1">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900">NalarXR Headquarters</h4>
                    <p className="text-gray-500 mt-1">
                      Gedung Cyber 2, Lt. 17<br/>
                      Jl. H.R. Rasuna Said Blok X-5 No. 13<br/>
                      Jakarta Selatan, 12950
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0 mt-1">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900">Email</h4>
                    <p className="text-gray-500 mt-1">halo@nalarxr.com</p>
                    <p className="text-gray-500">support@nalarxr.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0 mt-1">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900">Telepon</h4>
                    <p className="text-gray-500 mt-1">(021) 500-XR-EDU</p>
                    <p className="text-gray-500">Senin - Jumat, 09:00 - 17:00 WIB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Downloads Section */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Download className="w-6 h-6 text-blue-600" />
                Download Area
              </h3>
              <div className="space-y-4">
                {downloads.map((item, idx) => (
                  <div key={idx} className="group flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-red-500 shadow-sm mr-4 group-hover:scale-110 transition-transform">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 group-hover:text-blue-700">{item.title}</h4>
                        <p className="text-xs text-gray-500">{item.type} • {item.size}</p>
                      </div>
                    </div>
                    <button className="p-2 text-gray-400 group-hover:text-blue-600 transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Kontak;
