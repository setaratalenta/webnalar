import { educationData } from '../data/educationData';

// Helper to generate consistent mock module count based on title
const getMockModuleCount = (str) => {
  const hash = str.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return (hash % 12) + 4; // Returns 4 to 15 modules
};

export const getAllProducts = () => {
  let products = [];
  
  Object.entries(educationData).forEach(([key, data]) => {
    let levelName = data.title.split('(')[0].trim();

    if (data.modules) {
      data.modules.forEach(module => {
        products.push({
          ...module,
          id: `mod-${module.title.replace(/\s+/g, '-').toLowerCase()}`,
          level: levelName,
          levelKey: key,
          type: 'Modul Pembelajaran',
          category: module.category || 'Umum',
          moduleCount: getMockModuleCount(module.title)
        });
      });
    }

    if (data.jurusan) {
      data.jurusan.forEach(jurusan => {
        products.push({
          title: `Simulasi VR ${jurusan.name}`,
          id: `jur-${jurusan.name.replace(/\s+/g, '-').toLowerCase()}`,
          category: jurusan.name,
          desc: jurusan.desc,
          image: jurusan.image,
          level: levelName,
          levelKey: key,
          type: 'Simulasi Kejuruan',
          moduleCount: getMockModuleCount(jurusan.name) * 2 // Jurusan has more modules
        });
      });
    }
  });
  
  return products;
};

export const getProductById = (id) => {
  const products = getAllProducts();
  return products.find(p => p.id === id);
};
