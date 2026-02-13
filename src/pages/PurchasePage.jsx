import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getProductById } from '../utils/productUtils';
import { ArrowLeft, Send, Building, User, Phone, FileText } from 'lucide-react';

const PurchasePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const productId = searchParams.get('product');

  const [product, setProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    institution: '',
    role: 'Guru',
    phone: '',
    notes: ''
  });

  useEffect(() => {
    if (productId) {
      const foundProduct = getProductById(productId);
      if (foundProduct) {
        setProduct(foundProduct);
      }
    }
  }, [productId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const productName = product ? product.title : 'Produk NalarXR';
    
    const message = `Halo Admin NalarXR, saya berminat untuk memesan/membeli produk berikut:

*Produk: ${productName}*
${product ? `(ID: ${product.id})` : ''}

*Data Pemesan:*
Nama: ${formData.name}
Instansi: ${formData.institution}
Jabatan: ${formData.role}
No. HP: ${formData.phone}

*Catatan:*
${formData.notes || '-'}

Mohon informasi lebih lanjut mengenai harga dan prosedur pembelian. Terima kasih.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-600 hover:text-blue-600 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Kembali
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-blue-600 px-8 py-6">
            <h1 className="text-2xl font-bold text-white">Formulir Pemesanan</h1>
            <p className="text-blue-100 mt-2">Isi data diri Anda untuk terhubung dengan tim sales kami via WhatsApp.</p>
          </div>

          <div className="p-8">
            {product && (
              <div className="mb-8 bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-4">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-20 h-20 object-cover rounded-lg hidden sm:block"
                />
                <div>
                  <h3 className="text-sm text-blue-800 font-bold uppercase mb-1">Produk yang dipilih</h3>
                  <h2 className="text-xl font-bold text-gray-900">{product.title}</h2>
                  <p className="text-gray-600 text-sm mt-1">{product.category} • {product.level}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="Contoh: Budi Santoso"
                    />
                    <User className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nomor WhatsApp</label>
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="0812xxxx"
                    />
                    <Phone className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama Instansi / Sekolah</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="institution"
                      required
                      value={formData.institution}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="Contoh: SMAN 1 Jakarta"
                    />
                    <Building className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Jabatan</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                  >
                    <option value="Guru">Guru / Pengajar</option>
                    <option value="Kepala Sekolah">Kepala Sekolah</option>
                    <option value="Staff IT / Lab">Staff IT / Lab</option>
                    <option value="Pengadaan / Sarpras">Pengadaan / Sarpras</option>
                    <option value="Umum">Umum / Lainnya</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Catatan Tambahan (Opsional)</label>
                <div className="relative">
                  <textarea
                    name="notes"
                    rows="3"
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Pertanyaan khusus atau detail kebutuhan..."
                  ></textarea>
                  <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white font-bold py-3.5 rounded-xl hover:bg-green-700 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1"
                >
                  <Send className="w-5 h-5" />
                  Kirim Pesan ke WhatsApp
                </button>
                <p className="text-center text-gray-500 text-xs mt-3">
                  Anda akan diarahkan ke WhatsApp untuk mengirim pesan otomatis ke tim kami.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchasePage;
