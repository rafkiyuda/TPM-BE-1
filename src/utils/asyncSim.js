// ============================================================
// asyncSim.js -> SIMULASI ASYNCHRONOUS
// Pura-puranya ini adalah request ke server/database.
// Kita pakai Promise + setTimeout supaya ada "delay" seperti
// saat mengambil data dari internet.
// ============================================================

// Fungsi delay: mengembalikan Promise yang selesai setelah `ms` milidetik
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Data awal (seolah-olah diambil dari database)
const initialData = [
  {
    id: 'seed-1',
    ownerName: 'Andi Wijaya',
    email: 'andi@mail.com',
    plate: 'B 1234 ABC',
    serviceType: 'Servis Rutin',
    cost: 120000,
  },
  {
    id: 'seed-2',
    ownerName: 'Siti Rahma',
    email: 'siti@mail.com',
    plate: 'D 5678 XYZ',
    serviceType: 'Ganti Oli',
    cost: 65000,
  },
];

// Simulasi LOAD data awal (delay 1.5 detik)
export const fetchServices = async () => {
  await delay(1500);
  return initialData;
};

// Simulasi SIMPAN data ke server (delay 1 detik).
// Ada peluang 10% gagal supaya kita bisa latihan try...catch.
export const saveToServer = async (data) => {
  await delay(1000);

  if (Math.random() < 0.1) {
    // throw di dalam async function = Promise di-reject
    throw new Error('Gagal menyimpan ke server (simulasi error). Coba lagi.');
  }

  return data;
};
