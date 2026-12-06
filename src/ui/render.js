// ============================================================
// render.js -> TAMPILAN (DOM RENDERING)
// File ini HANYA mengurus tampilan. Data diterima lewat parameter,
// bukan diambil/diubah langsung di sini.
//
// PENTING: kita TIDAK memakai innerHTML untuk data dari user,
// tapi createElement + textContent, supaya aman dari DOM-based XSS.
// (contoh: kalau user mengetik <script>, itu hanya tampil sebagai teks)
// ============================================================

import { formatRupiah } from '../utils/helpers.js';

const listEl = document.querySelector('#service-list');
const summaryEl = document.querySelector('#summary');
const statusEl = document.querySelector('#status');

// Helper kecil: bikin 1 sel <td> berisi teks
const createCell = (text) => {
  const td = document.createElement('td');
  td.textContent = text; // aman, tidak dieksekusi sebagai HTML
  return td;
};

// Helper kecil: bikin tombol dengan data-id dan data-action
const createButton = (label, action, id) => {
  const btn = document.createElement('button');
  btn.textContent = label;
  btn.className = action;
  btn.dataset.action = action; // dipakai di app.js untuk tahu tombol apa yang diklik
  btn.dataset.id = id;
  return btn;
};

// Tampilkan seluruh daftar antrian ke tabel
export const renderList = (services) => {
  // Kosongkan isi tabel dulu (pakai replaceChildren, bukan innerHTML = '')
  listEl.replaceChildren();

  if (services.length === 0) {
    const tr = document.createElement('tr');
    const td = createCell('Belum ada data antrian.');
    td.colSpan = 6;
    tr.appendChild(td);
    listEl.appendChild(tr);
    return;
  }

  // forEach untuk membuat 1 baris per data
  services.forEach(({ id, ownerName, email, plate, serviceType, cost }, index) => {
    const tr = document.createElement('tr');

    tr.appendChild(createCell(index + 1));
    // Template literal untuk gabung nama + email
    tr.appendChild(createCell(`${ownerName} (${email})`));
    tr.appendChild(createCell(plate));
    tr.appendChild(createCell(serviceType));
    tr.appendChild(createCell(formatRupiah(cost)));

    const actionTd = document.createElement('td');
    actionTd.appendChild(createButton('Edit', 'edit', id));
    actionTd.appendChild(createButton('Hapus', 'delete', id));
    tr.appendChild(actionTd);

    listEl.appendChild(tr);
  });
};

// Tampilkan ringkasan jumlah antrian & total biaya
export const renderSummary = (count, totalCost) => {
  summaryEl.textContent = `Total antrian: ${count} motor | Total estimasi: ${formatRupiah(totalCost)}`;
};

// Tampilkan pesan status. type: 'info' | 'success' | 'error'
export const showStatus = (message, type = 'info') => {
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;
};

// Tampilkan pesan error validasi di bawah tiap input
export const showErrors = (errors) => {
  const fields = ['ownerName', 'email', 'plate', 'serviceType', 'cost'];

  fields.forEach((field) => {
    const input = document.querySelector(`#${field}`);
    const errorEl = document.querySelector(`#error-${field}`);
    const message = errors[field] || '';

    errorEl.textContent = message;
    // Tambah/hapus class "invalid" supaya border jadi merah
    input.classList.toggle('invalid', Boolean(message));
  });
};

// Ganti tampilan form antara mode "Tambah" dan mode "Edit"
export const setFormMode = (isEdit) => {
  document.querySelector('#form-title').textContent = isEdit
    ? 'Edit Antrian Servis'
    : 'Tambah Antrian Servis';
  document.querySelector('#submit-btn').textContent = isEdit ? 'Simpan Perubahan' : 'Tambah';
  document.querySelector('#cancel-btn').classList.toggle('hidden', !isEdit);
};

// Matikan/nyalakan tombol submit saat proses loading
export const setLoading = (isLoading) => {
  document.querySelector('#submit-btn').disabled = isLoading;
};
