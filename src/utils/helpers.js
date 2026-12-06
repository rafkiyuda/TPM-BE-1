// ============================================================
// helpers.js -> fungsi-fungsi kecil yang bisa dipakai di mana saja
// ============================================================

// Bikin id unik sederhana dari waktu sekarang + angka random
export const generateId = () =>
  `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

// Format angka jadi Rupiah, contoh: 150000 -> "Rp 150.000"
export const formatRupiah = (number) =>
  `Rp ${number.toLocaleString('id-ID')}`;

// Validasi data form. Mengembalikan object berisi pesan error.
// Kalau object-nya kosong berarti semua input valid.
export const validateService = ({ ownerName, email, plate, serviceType, cost }) => {
  const errors = {};

  if (!ownerName.trim()) {
    errors.ownerName = 'Nama pemilik wajib diisi';
  } else if (ownerName.trim().length < 3) {
    errors.ownerName = 'Nama minimal 3 karakter';
  }

  // Regex sederhana untuk cek format email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim()) {
    errors.email = 'Email wajib diisi';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Format email tidak valid';
  }

  if (!plate.trim()) {
    errors.plate = 'Plat nomor wajib diisi';
  }

  if (!serviceType) {
    errors.serviceType = 'Pilih jenis servis';
  }

  if (Number.isNaN(cost) || cost <= 0) {
    errors.cost = 'Biaya harus berupa angka lebih dari 0';
  }

  return errors;
};
