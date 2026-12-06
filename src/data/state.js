// ============================================================
// state.js -> DATA MANAGER
// File ini HANYA mengurus data (array of objects) di memori.
// Tidak ada kode DOM di sini, supaya peran data & tampilan terpisah.
// ============================================================

import { generateId } from '../utils/helpers.js';

// "Database" sementara (in-memory). Data hilang kalau halaman di-refresh.
let services = [];

// Ambil semua data. Pakai spread operator supaya yang dikembalikan
// adalah salinan array, jadi array asli tidak bisa diubah dari luar.
export const getServices = () => [...services];

// Ganti seluruh data (dipakai saat "loading" data awal dari asyncSim)
export const setServices = (newData) => {
  services = [...newData];
};

// TAMBAH data baru -> pakai array method push()
export const addService = (data) => {
  // Spread operator: gabungkan id baru + semua field dari form
  const newService = { id: generateId(), ...data };
  services.push(newService);
  return newService;
};

// Cari 1 data berdasarkan id -> pakai find()
export const getServiceById = (id) => services.find((item) => item.id === id);

// EDIT data -> pakai findIndex() untuk cari posisinya,
// lalu spread operator untuk menimpa field lama dengan field baru
export const updateService = (id, newData) => {
  const index = services.findIndex((item) => item.id === id);
  if (index === -1) throw new Error('Data tidak ditemukan');

  services[index] = { ...services[index], ...newData };
  return services[index];
};

// HAPUS data -> pakai filter() untuk buang item dengan id tersebut
export const deleteService = (id) => {
  services = services.filter((item) => item.id !== id);
};

// Cari data berdasarkan keyword (nama / plat) -> pakai filter()
export const searchServices = (keyword) => {
  const key = keyword.toLowerCase();
  return services.filter(
    ({ ownerName, plate }) => // destructuring parameter
      ownerName.toLowerCase().includes(key) || plate.toLowerCase().includes(key)
  );
};

// Hitung total estimasi biaya -> pakai map() untuk ambil biaya
// lalu forEach() untuk menjumlahkan
export const getTotalCost = () => {
  let total = 0;
  services.map(({ cost }) => cost).forEach((cost) => {
    total += cost;
  });
  return total;
};
