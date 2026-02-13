import React, { useState, useEffect } from 'react';
import { Search, Filter, ArrowRight, Tag, BookOpen, ChevronDown, ChevronUp, Check, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const ListProduk = () => {
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedModuleRanges, setSelectedModuleRanges] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // State for collapsible sidebar sections
  const [openSections, setOpenSections] = useState({
    modules: true,
    level: true,
    category: true
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Module ranges definition
  const moduleRanges = [
    { id: 'small', label: '< 5 Modul', min: 0, max: 5 },
    { id: 'medium', label: '5 - 10 Modul', min: 5, max: 10 },
    { id: 'large', label: '> 10 Modul', min: 10, max: Infinity }
  ];

  // 1. Get All Products
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/products');
        const data = await res.json();
        if (data.data) {
          const mapped = data.data.map(p => ({
            ...p,
            moduleCount: p.module_count,
            // Ensure level is present, default to SMK if missing (though we added it to DB)
            level: p.level || 'SMK' 
          }));
          setAllProducts(mapped);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  // 2. Extract Unique Options
  const levels = [...new Set(allProducts.map(p => p.level))];
  const categories = [...new Set(allProducts.map(p => p.category))].sort();

  // 3. Filter Logic
  const filteredProducts = allProducts.filter(product => {
    // Search Filter
    const matchSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        product.category.toLowerCase().includes(searchQuery.toLowerCase());

    // Level Filter
    const matchLevel = selectedLevels.length === 0 || selectedLevels.includes(product.level);

    // Category Filter
    const matchCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);

    // Module Count Filter
    const matchModules = selectedModuleRanges.length === 0 || selectedModuleRanges.some(rangeId => {
      const range = moduleRanges.find(r => r.id === rangeId);
      return product.moduleCount >= range.min && product.moduleCount < range.max;
    });

    return matchSearch && matchLevel && matchCategory && matchModules;
  });

  // Handlers for checkboxes
  const handleCheckboxChange = (value, state, setState) => {
    if (state.includes(value)) {
      setState(state.filter(item => item !== value));
    } else {
      setState([...state, value]);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Katalog Produk</h1>
              <p className="text-sm text-gray-500">Menampilkan {filteredProducts.length} produk</p>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="Cari modul, jurusan, atau topik..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
              />
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
            
            {/* Filter: Module Count */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <div 
                className="flex items-center justify-between mb-3 cursor-pointer"
                onClick={() => toggleSection('modules')}
              >
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-600" /> Jumlah Modul
                </h3>
                {openSections.modules ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </div>
              
              {openSections.modules && (
                <div className="space-y-2">
                  {moduleRanges.map(range => (
                    <label key={range.id} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox"
                          checked={selectedModuleRanges.includes(range.id)}
                          onChange={() => handleCheckboxChange(range.id, selectedModuleRanges, setSelectedModuleRanges)}
                          className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded checked:bg-blue-600 checked:border-blue-600 transition-colors"
                        />
                        <Check className="absolute w-3.5 h-3.5 text-white left-0.5 opacity-0 peer-checked:opacity-100 pointer-events-none" />
                      </div>
                      <span className="text-sm text-gray-600 group-hover:text-blue-600 transition-colors">{range.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Filter: Level */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <div 
                className="flex items-center justify-between mb-3 cursor-pointer"
                onClick={() => toggleSection('level')}
              >
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-600" /> Tingkatan
                </h3>
                {openSections.level ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </div>
              
              {openSections.level && (
                <div className="space-y-2">
                  {levels.map(level => (
                    <label key={level} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox"
                          checked={selectedLevels.includes(level)}
                          onChange={() => handleCheckboxChange(level, selectedLevels, setSelectedLevels)}
                          className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded checked:bg-blue-600 checked:border-blue-600 transition-colors"
                        />
                        <Check className="absolute w-3.5 h-3.5 text-white left-0.5 opacity-0 peer-checked:opacity-100 pointer-events-none" />
                      </div>
                      <span className="text-sm text-gray-600 group-hover:text-blue-600 transition-colors">{level}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Filter: Category */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <div 
                className="flex items-center justify-between mb-3 cursor-pointer"
                onClick={() => toggleSection('category')}
              >
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <Filter className="w-4 h-4 text-blue-600" /> Bidang & Jurusan
                </h3>
                {openSections.category ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </div>
              
              {openSections.category && (
                <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  {categories.map(category => (
                    <label key={category} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => handleCheckboxChange(category, selectedCategories, setSelectedCategories)}
                          className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded checked:bg-blue-600 checked:border-blue-600 transition-colors"
                        />
                        <Check className="absolute w-3.5 h-3.5 text-white left-0.5 opacity-0 peer-checked:opacity-100 pointer-events-none" />
                      </div>
                      <span className="text-sm text-gray-600 group-hover:text-blue-600 transition-colors">{category}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Reset Filters */}
            {(selectedLevels.length > 0 || selectedCategories.length > 0 || selectedModuleRanges.length > 0) && (
              <button 
                onClick={() => {
                  setSelectedLevels([]);
                  setSelectedCategories([]);
                  setSelectedModuleRanges([]);
                  setSearchQuery('');
                }}
                className="w-full py-2 text-sm text-red-500 font-medium hover:bg-red-50 rounded-lg transition-colors"
              >
                Reset Semua Filter
              </button>
            )}

          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, idx) => (
                  <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-gray-100">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-gray-900/0 transition-colors z-10"></div>
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                        <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                          <Tag className="w-3 h-3" /> {product.category}
                        </span>
                      </div>
                      <div className="absolute bottom-4 right-4 z-20">
                         <span className="bg-blue-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-lg shadow-sm flex items-center gap-1">
                           <Layers className="w-3 h-3" /> {product.moduleCount} Modul
                         </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded bg-blue-50 text-blue-600`}>
                          {product.level}
                        </span>
                        {product.price > 0 && (
                          <span className="text-sm font-bold text-green-600">
                            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(product.price)}
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {product.title}
                      </h3>
                      
                      <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-1">
                        {product.description}
                      </p>

                      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-400 flex items-center gap-1">
                          <BookOpen className="w-3 h-3" /> {product.type}
                        </span>
                        <Link 
                          to={`/produk/${product.id}`} 
                          className="text-blue-600 hover:text-blue-800 font-bold text-sm flex items-center"
                        >
                          Detail <ArrowRight className="ml-1 w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-dashed border-gray-300">
                  <div className="inline-block p-6 rounded-full bg-gray-50 mb-4">
                    <Search className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Tidak ada produk ditemukan</h3>
                  <p className="text-gray-500 max-w-md mx-auto mt-2">
                    Kami tidak dapat menemukan produk yang sesuai dengan filter Anda. Coba kurangi filter atau gunakan kata kunci lain.
                  </p>
                  <button 
                    onClick={() => {
                      setSelectedLevels([]);
                      setSelectedCategories([]);
                      setSelectedModuleRanges([]);
                      setSearchQuery('');
                    }}
                    className="mt-6 px-6 py-2 bg-blue-50 text-blue-600 font-bold rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListProduk;
