import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Box, Tag, BookOpen, MessageCircle, ShoppingCart, CheckCircle, Info, Layers } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [parsedFeatures, setParsedFeatures] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:3001/api/products/${id}`);
        if (!res.ok) {
          throw new Error('Product not found');
        }
        const data = await res.json();
        
        // Handle features parsing
        let features = [];
        if (data.data.features) {
          try {
            features = JSON.parse(data.data.features);
          } catch (e) {
            features = [data.data.features];
          }
        }
        setParsedFeatures(features);
        setProduct(data.data);
      } catch (error) {
        console.error('Error fetching product:', error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md">
          <Info className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Produk Tidak Ditemukan</h2>
          <p className="text-gray-500 mb-6">Maaf, produk yang Anda cari tidak tersedia atau URL mungkin salah.</p>
          <button 
            onClick={() => navigate('/list-produk')}
            className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Kembali ke Katalog
          </button>
        </div>
      </div>
    );
  }

  const handleAsk = () => {
    const message = `Halo NalarXR, saya ingin bertanya lebih lanjut mengenai produk: *${product.title}*`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Navbar Placeholder/Back Button */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center text-gray-600 hover:text-blue-600 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5 mr-2" /> Kembali
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Image */}
          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-100 aspect-video relative group">
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10"></div>
              <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
                <span className="bg-white/90 backdrop-blur-md text-gray-900 text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                  <Tag className="w-4 h-4 text-blue-600" /> {product.category}
                </span>
              </div>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Layers className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-sm font-bold text-gray-700">Konten Modul</span>
                </div>
                <p className="text-2xl font-bold text-blue-900">{product.module_count} Modul</p>
                <p className="text-xs text-blue-600 mt-1">Materi interaktif lengkap</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <BookOpen className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-sm font-bold text-gray-700">Tingkatan</span>
                </div>
                <p className="text-xl font-bold text-green-900 line-clamp-1">{product.level}</p>
                <p className="text-xs text-green-600 mt-1">Sesuai kurikulum</p>
              </div>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="flex flex-col h-full">
            <div className="mb-8">
              <div className="flex justify-between items-start">
                <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-bold tracking-wider uppercase mb-4">
                  {product.type}
                </span>
                {product.price > 0 && (
                  <span className="text-2xl font-bold text-green-600">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(product.price)}
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                {product.title}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {product.description}
              </p>

              {parsedFeatures.length > 0 && (
                <div className="space-y-4 mb-8">
                  <h3 className="font-bold text-gray-900">Apa yang akan dipelajari?</h3>
                  <ul className="space-y-3">
                    {parsedFeatures.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-auto space-y-4 pt-8 border-t border-gray-100">
              <Link 
                to={`/formulir-pembelian?product=${product.id}`}
                className="w-full bg-blue-600 text-white font-bold text-lg py-4 rounded-xl hover:bg-blue-700 shadow-lg hover:shadow-blue-200 transition-all flex items-center justify-center gap-3 transform hover:-translate-y-1"
              >
                <ShoppingCart className="w-5 h-5" />
                Beli Sekarang
              </Link>
              
              <button 
                onClick={handleAsk}
                className="w-full bg-white text-gray-700 font-bold text-lg py-4 rounded-xl border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center gap-3"
              >
                <MessageCircle className="w-5 h-5" />
                Tanya tentang Produk
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
