import React from 'react';

const PagePlaceholder = ({ title }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">{title}</h1>
      <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 min-h-[300px] flex items-center justify-center">
        <p className="text-gray-500 text-lg">Konten untuk halaman <span className="font-semibold">{title}</span> sedang dalam pengembangan.</p>
      </div>
    </div>
  );
};

export default PagePlaceholder;
