import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Search, Database } from 'lucide-react';

const AdminArtikel = () => {
  const [articles, setArticles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image: '',
    seo_title: '',
    seo_desc: '',
    seo_keywords: ''
  });

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/articles');
      const data = await res.json();
      if (data.data) setArticles(data.data);
    } catch (error) {
      console.error('Error fetching articles:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({ title: '', content: '', image: '', seo_title: '', seo_desc: '', seo_keywords: '' });
    setIsEditing(false);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (article) => {
    setFormData({
      title: article.title,
      content: article.content,
      image: article.image || '',
      seo_title: article.seo_title || '',
      seo_desc: article.seo_desc || '',
      seo_keywords: article.seo_keywords || ''
    });
    setEditId(article.id);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const url = isEditing 
      ? `http://localhost:3001/api/articles/${editId}` 
      : 'http://localhost:3001/api/articles';
      
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        resetForm();
        fetchArticles();
      }
    } catch (error) {
      console.error('Error saving article:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
      try {
        await fetch(`http://localhost:3001/api/articles/${id}`, { method: 'DELETE' });
        fetchArticles();
      } catch (error) {
        console.error('Error deleting article:', error);
      }
    }
  };

  const handleSeed = async () => {
    if (window.confirm('Ini akan menghapus semua artikel lama dan membuat 20 artikel dummy. Lanjutkan?')) {
      try {
        const res = await fetch('http://localhost:3001/api/seed', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'articles' })
        });
        if (res.ok) {
          fetchArticles();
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
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Artikel</h1>
          <p className="mt-2 text-sm text-gray-600">
            Buat dan kelola artikel serta konfigurasi SEO.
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
            Tambah Artikel
          </button>
        </div>
      </header>

      {/* Form Modal / Section */}
      {showForm && (
        <div className="bg-white shadow rounded-lg p-6 mb-8 border border-gray-200">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            {isEditing ? 'Edit Artikel' : 'Buat Artikel Baru'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Judul Artikel</label>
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
                <label className="block text-sm font-medium text-gray-700">URL Gambar Cover</label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Konten</label>
              <textarea
                name="content"
                rows={5}
                required
                value={formData.content}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            <div className="border-t border-gray-200 pt-4 mt-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Konfigurasi SEO</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Meta Title</label>
                  <input
                    type="text"
                    name="seo_title"
                    value={formData.seo_title}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Meta Keywords</label>
                  <input
                    type="text"
                    name="seo_keywords"
                    value={formData.seo_keywords}
                    onChange={handleChange}
                    placeholder="xr, pendidikan, vr, ar"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Meta Description</label>
                  <textarea
                    name="seo_desc"
                    rows={2}
                    value={formData.seo_desc}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
              </div>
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
                {loading ? 'Menyimpan...' : (isEditing ? 'Update Artikel' : 'Simpan Artikel')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Articles List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {articles.length > 0 ? (
            articles.map((article) => (
              <li key={article.id}>
                <div className="px-4 py-4 sm:px-6 flex items-center justify-between">
                  <div className="flex items-center">
                    {article.image && (
                      <img className="h-10 w-10 rounded-full object-cover mr-3" src={article.image} alt="" />
                    )}
                    <div>
                      <h3 className="text-lg leading-6 font-medium text-gray-900">{article.title}</h3>
                      <div className="mt-1 flex items-center text-sm text-gray-500">
                        <span className="truncate max-w-md">{article.seo_desc || article.content.substring(0, 100)}...</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">
                      {new Date(article.created_at).toLocaleDateString()}
                    </span>
                    <button onClick={() => handleEdit(article)} className="text-indigo-600 hover:text-indigo-900">
                      <Edit2 className="h-5 w-5" />
                    </button>
                    <button onClick={() => handleDelete(article.id)} className="text-red-600 hover:text-red-900">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li className="px-4 py-10 text-center text-gray-500">
              Belum ada artikel. Klik tombol "Generate Dummy Data" atau "Tambah Artikel".
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default AdminArtikel;
