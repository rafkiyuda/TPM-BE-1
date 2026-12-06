// ============================================================
// app.js -> ENTRY POINT + EVENT HANDLERS
// Menghubungkan data manager (state.js), tampilan (render.js),
// dan simulasi async (asyncSim.js).
// ============================================================

import {
  getServices,
  setServices,
  addService,
  getServiceById,
  updateService,
  deleteService,
  searchServices,
  getTotalCost,
} from './data/state.js';
import { validateService } from './utils/helpers.js';
import { fetchServices, saveToServer } from './utils/asyncSim.js';
import {
  renderList,
  renderSummary,
  showStatus,
  showErrors,
  setFormMode,
  setLoading,
} from './ui/render.js';

// Ambil elemen-elemen yang dibutuhkan
const form = document.querySelector('#service-form');
const cancelBtn = document.querySelector('#cancel-btn');
const listEl = document.querySelector('#service-list');
const searchInput = document.querySelector('#search');

// Menyimpan id data yang sedang diedit (null = mode tambah)
let editingId = null;

// Render ulang tabel + ringkasan sesuai data & kata kunci pencarian
const refresh = () => {
  const keyword = searchInput.value;
  const data = keyword ? searchServices(keyword) : getServices();
  renderList(data);
  renderSummary(getServices().length, getTotalCost());
};

// Baca semua nilai dari form, lalu kembalikan dalam bentuk object
const getFormData = () => {
  const formData = new FormData(form);
  return {
    ownerName: formData.get('ownerName').trim(),
    email: formData.get('email').trim(),
    plate: formData.get('plate').trim().toUpperCase(),
    serviceType: formData.get('serviceType'),
    cost: Number(formData.get('cost')), // ubah string jadi number
  };
};

// Kembalikan form ke kondisi awal (mode tambah)
const resetForm = () => {
  form.reset();
  editingId = null;
  setFormMode(false);
  showErrors({});
};

// ---------------- EVENT: submit form (Tambah / Edit) ----------------
form.addEventListener('submit', async (event) => {
  event.preventDefault(); // cegah halaman reload

  const data = getFormData();
  const errors = validateService(data);
  showErrors(errors);

  // Kalau ada error, hentikan proses
  if (Object.keys(errors).length > 0) {
    showStatus('Periksa kembali input yang masih salah.', 'error');
    return;
  }

  // try...catch untuk menangani error dari proses async
  try {
    setLoading(true);
    showStatus('Menyimpan data ke server...');

    // await: tunggu sampai "server" selesai (non-blocking, UI tetap jalan)
    await saveToServer(data);

    if (editingId) {
      updateService(editingId, data);
      showStatus(`Data ${data.plate} berhasil diperbarui!`, 'success');
    } else {
      addService(data);
      showStatus(`Antrian ${data.plate} berhasil ditambahkan!`, 'success');
    }

    resetForm();
    refresh();
  } catch (error) {
    showStatus(error.message, 'error');
  } finally {
    // finally selalu dijalankan, berhasil atau gagal
    setLoading(false);
  }
});

// ---------------- EVENT: tombol Edit & Hapus di tabel ----------------
// Pakai "event delegation": cukup 1 listener di <tbody>,
// lalu cek tombol mana yang diklik lewat data-action.
listEl.addEventListener('click', (event) => {
  const { action, id } = event.target.dataset; // destructuring
  if (!action) return;

  if (action === 'edit') {
    const service = getServiceById(id);
    if (!service) return;

    // Isi form dengan data lama
    const { ownerName, email, plate, serviceType, cost } = service;
    form.ownerName.value = ownerName;
    form.email.value = email;
    form.plate.value = plate;
    form.serviceType.value = serviceType;
    form.cost.value = cost;

    editingId = id;
    setFormMode(true);
    showStatus(`Sedang mengedit data ${plate}`);
    form.scrollIntoView({ behavior: 'smooth' });
  }

  if (action === 'delete') {
    const service = getServiceById(id);
    if (service && confirm(`Hapus antrian ${service.plate}?`)) {
      deleteService(id);
      // Kalau data yang dihapus sedang diedit, reset form-nya
      if (editingId === id) resetForm();
      showStatus(`Antrian ${service.plate} dihapus.`, 'success');
      refresh();
    }
  }
});

// ---------------- EVENT: tombol batal edit ----------------
cancelBtn.addEventListener('click', () => {
  resetForm();
  showStatus('Edit dibatalkan.');
});

// ---------------- EVENT: pencarian ----------------
searchInput.addEventListener('input', refresh);

// ---------------- INISIALISASI: load data awal ----------------
const init = async () => {
  try {
    showStatus('Memuat data antrian...');
    setLoading(true);
    const data = await fetchServices(); // tunggu simulasi loading
    setServices(data);
    showStatus('Data berhasil dimuat.', 'success');
  } catch (error) {
    showStatus(`Gagal memuat data: ${error.message}`, 'error');
  } finally {
    setLoading(false);
    refresh();
  }
};

init();
