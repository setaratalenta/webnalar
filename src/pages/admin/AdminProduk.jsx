import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Package, Database } from 'lucide-react';

const AdminProduk = () => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'XR Pendidikan',
    level: 'SMK',
    type: 'Modul Pembelajaran',
    module_count: 0,
    price: 0,
    features: '',
    image: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/products');
      const data = await res.json();
      if (data.data) setProducts(data.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'number' ? parseInt(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const resetForm = () => {
    setFormData({ 
      title: '', 
      description: '', 
      category: 'XR Pendidikan', 
      level: 'SMK', 
      type: 'Modul Pembelajaran',
      module_count: 0, 
      price: 0,
      features: '',
      image: '' 
    });
    setIsEditing(false);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (product) => {
    let parsedFeatures = '';
    try {
        parsedFeatures = JSON.parse(product.features).join('\n');
    } catch (e) {
        parsedFeatures = product.features || '';
    }

    setFormData({
      title: product.title,
      description: product.description,
      category: product.category,
      level: product.level || 'SMK',
      type: product.type || 'Modul Pembelajaran',
      module_count: product.module_count,
      price: product.price || 0,
      features: parsedFeatures,
      image: product.image || ''
    });
    setEditId(product.id);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const url = isEditing
      ? `http://localhost:3001/api/products/${editId}`
      : 'http://localhost:3001/api/products';
      
    const method = isEditing ? 'PUT' : 'POST';

    // Convert features text to JSON array
    const featuresArray = formData.features.split('\n').filter(line => line.trim() !== '');
    const payload = {
        ...formData,
        features: JSON.stringify(featuresArray)
    };

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        resetForm();
        fetchProducts();
      }
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      try {
        await fetch(`http://localhost:3001/api/products/${id}`, { method: 'DELETE' });
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const handleSeed = async () => {
    if (window.confirm('Ini akan menghapus semua produk lama dan membuat 20 produk dummy. Lanjutkan?')) {
      try {
        const res = await fetch('http://localhost:3001/api/seed', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'products' })
        });
        if (res.ok) {
          fetchProducts();
          alert('Berhasil membuat data dummy!');
        }
      } catch (error) {
        console.error('Error seeding data:', error);
      }
    }
  };

  return (
    <div>
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Produk</h1>
          <p className="mt-2 text-sm text-gray-600">
            Tambah dan kelola daftar produk NalarXR.
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleSeed}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
          >
            <Database className="mr-2 h-4 w-4" />
            Generate Dummy Data
          </button>
          <button
            onClick={() => { resetForm(); setShowForm(true); }}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
          >
            <Plus className="mr-2 h-4 w-4" />
            Tambah Produk
          </button>
        </div>
      </header>

      {/* Form Modal / Section */}
      {showForm && (
        <div className="bg-white shadow rounded-lg p-6 mb-8 border border-gray-200">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            {isEditing ? 'Edit Produk' : 'Tambah Produk Baru'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Nama Produk</label>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Kategori</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="XR Pendidikan">XR Pendidikan</option>
                  <option value="LMS">LMS (Manajemen Kelas)</option>
                  <option value="Hardware">Hardware</option>
                  <option value="Software">Software</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Tingkatan</label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="SMK">SMK</option>
                  <option value="Universitas">Universitas</option>
                  <option value="Umum">Umum</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Jumlah Modul / Stok</label>
                <input
                  type="number"
                  name="module_count"
                  value={formData.module_count}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                <label className="block text-sm font-medium text-gray-700">Tipe Produk</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="Modul Pembelajaran">Modul Pembelajaran</option>
                  <option value="Simulasi Kejuruan">Simulasi Kejuruan</option>
                  <option value="Alat Peraga">Alat Peraga</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Harga (Rp)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Fitur Utama (Pisahkan dengan baris baru)</label>
              <textarea
                name="features"
                rows={4}
                value={formData.features}
                onChange={handleChange}
                placeholder="Fitur 1&#10;Fitur 2&#10;Fitur 3"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">URL Gambar Produk</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/product.jpg"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Deskripsi</label>
              <textarea
                name="description"
                rows={3}
                required
                value={formData.description}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={resetForm}
                className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:opacity-50"
              >
                {loading ? 'Menyimpan...' : (isEditing ? 'Update Produk' : 'Simpan Produk')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {products.length > 0 ? (
            products.map((product) => (
              <li key={product.id}>
                <div className="px-4 py-4 sm:px-6 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                      {product.image ? (
                        <img className="h-full w-full object-cover" src={product.image} alt="" />
                      ) : (
                        <Package className="h-6 w-6 text-gray-400" />
                      )}
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg leading-6 font-medium text-gray-900">{product.title}</h3>
                      <div className="mt-1 text-sm text-gray-500">
                        <span className="mr-4 text-blue-600 font-medium">{product.category}</span>
                        {product.module_count > 0 && <span>{product.module_count} Modul</span>}
                      </div>
                      <p className="mt-1 text-sm text-gray-500 truncate max-w-lg">{product.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">
                      {new Date(product.created_at).toLocaleDateString()}
                    </span>
                    <button onClick={() => handleEdit(product)} className="text-indigo-600 hover:text-indigo-900">
                      <Edit2 className="h-5 w-5" />
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-900">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li className="px-4 py-10 text-center text-gray-500">
              Belum ada produk. Klik tombol "Generate Dummy Data" atau "Tambah Produk".
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default AdminProduk;
