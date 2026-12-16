/* ==========================================================================
   LOGIKA APLIKASI - WEBSITE PENDAFTARAN ANGGOTA ORGANISASI (ABSEN 4)
   Menerapkan: Navigasi Multi-Halaman (SPA View Switching), JavaScript
   (Variabel, Tipe Data, Operator, Percabangan, Fungsi, Array, Perulangan +
   break/continue, DOM, Event Handling, localStorage) serta jQuery & AJAX.
   ========================================================================== */

// 1. KONSTANTA & DATA AWAL (Variabel, Tipe Data Array & Object)
const STORAGE_KEY = 'hmsi_anggota_2026';
const VALID_PAGES = ['beranda', 'tentang', 'persyaratan', 'divisi', 'daftar', 'daftar-anggota'];

const DEFAULT_MEMBERS = [
  {
    id: 1700001,
    nama: 'Andi Wijaya',
    nim: '221011400011',
    email: 'andi.wijaya@unpam.ac.id',
    telepon: '081298765432',
    semester: '3',
    divisi: 'Pengembangan Teknologi & Web',
    jadwal: '2026-12-18',
    alasan: 'Ingin mengasah kemampuan pemrograman web dan berkontribusi dalam proyek IT kampus.'
  },
  {
    id: 1700002,
    nama: 'Bunga Lestari',
    nim: '221011400025',
    email: 'bunga.lestari@unpam.ac.id',
    telepon: '085611223344',
    semester: '5',
    divisi: 'Hubungan Masyarakat & Media',
    jadwal: '2026-12-19',
    alasan: 'Tertarik mengelola publikasi media sosial dan komunikasi eksternal organisasi.'
  },
  {
    id: 1700003,
    nama: 'Cahyo Ramadhan',
    nim: '221011400048',
    email: 'cahyo.ramadhan@unpam.ac.id',
    telepon: '082177889900',
    semester: '1',
    divisi: 'Akademik & Penalaran Ilmiah',
    jadwal: '2026-12-20',
    alasan: 'Ingin aktif mengikuti diskusi ilmiah, seminar, dan kompetisi karya tulis.'
  }
];

// Array penampung data anggota terdaftar
let membersList = [];

// 2. FUNGSI NAVIGASI ANTAR HALAMAN (PAGE VIEW ROUTING)
function navigateToPage(pageName, updateHash = true) {
  const targetPage = VALID_PAGES.includes(pageName) ? pageName : 'beranda';

  // Sembunyikan semua halaman lalu tampilkan halaman yang dipilih dengan efek fadeIn jQuery
  $('.page-view').hide().removeClass('active');
  $(`#page-${targetPage}`).fadeIn(200).addClass('active');

  // Perbarui status aktif pada menu navigasi
  $('.nav-link').removeClass('active');
  $(`.nav-link[data-page="${targetPage}"]`).addClass('active');

  // Tutup menu mobile jika sedang terbuka
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  if (navMenu && navToggle) {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  // Perbarui URL hash jika diperlukan
  if (updateHash && window.location.hash !== `#${targetPage}`) {
    history.replaceState(null, '', `#${targetPage}`);
  }

  // Gulir ke atas halaman
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 3. FUNGSI PENGELOLAAN LOCALSTORAGE
function loadMembersFromStorage() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData) {
    try {
      const parsed = JSON.parse(savedData);
      if (Array.isArray(parsed)) {
        membersList = parsed;
        return;
      }
    } catch (err) {
      console.warn('Gagal membaca localStorage, menggunakan data awal.', err);
    }
  }
  membersList = DEFAULT_MEMBERS.slice();
  saveMembersToStorage();
}

function saveMembersToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(membersList));
}

// 4. VALIDASI INPUT FORMULIR (Percabangan, Operator, Regex, Perulangan + break)
function isNimRegistered(nimValue) {
  let found = false;
  for (let i = 0; i < membersList.length; i++) {
    if (membersList[i].nim === nimValue) {
      found = true;
      break;
    }
  }
  return found;
}

function setFieldError(inputId, errorId, message) {
  const inputEl = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);

  if (message) {
    inputEl.classList.add('input-invalid');
    errorEl.textContent = message;
  } else {
    inputEl.classList.remove('input-invalid');
    errorEl.textContent = '';
  }
}

function validateRegistrationForm(formData) {
  let isValid = true;

  if (formData.nama.length < 3) {
    setFieldError('nama', 'error-nama', 'Nama lengkap wajib diisi minimal 3 karakter.');
    isValid = false;
  } else {
    setFieldError('nama', 'error-nama', '');
  }

  const nimRegex = /^[0-9]{8,15}$/;
  if (!nimRegex.test(formData.nim)) {
    setFieldError('nim', 'error-nim', 'NIM harus berupa angka 8 sampai 15 digit.');
    isValid = false;
  } else if (isNimRegistered(formData.nim)) {
    setFieldError('nim', 'error-nim', 'NIM tersebut sudah terdaftar pada daftar anggota.');
    isValid = false;
  } else {
    setFieldError('nim', 'error-nim', '');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    setFieldError('email', 'error-email', 'Masukkan format email yang valid (contoh: nama@domain.com).');
    isValid = false;
  } else {
    setFieldError('email', 'error-email', '');
  }

  const phoneRegex = /^(08|628)[0-9]{8,12}$/;
  if (!phoneRegex.test(formData.telepon)) {
    setFieldError('telepon', 'error-telepon', 'Nomor telepon harus angka 10-14 digit dan diawali 08 atau 628.');
    isValid = false;
  } else {
    setFieldError('telepon', 'error-telepon', '');
  }

  if (formData.semester === '') {
    setFieldError('semester', 'error-semester', 'Silakan pilih semester saat ini.');
    isValid = false;
  } else {
    setFieldError('semester', 'error-semester', '');
  }

  if (formData.divisi === '') {
    setFieldError('divisi-select', 'error-divisi', 'Silakan pilih divisi minat.');
    isValid = false;
  } else {
    setFieldError('divisi-select', 'error-divisi', '');
  }

  if (formData.jadwal === '') {
    setFieldError('jadwal', 'error-jadwal', 'Tanggal jadwal wawancara wajib dipilih.');
    isValid = false;
  } else {
    const todayStr = new Date().toISOString().split('T')[0];
    if (formData.jadwal < todayStr) {
      setFieldError('jadwal', 'error-jadwal', 'Jadwal wawancara tidak boleh kurang dari hari ini.');
      isValid = false;
    } else {
      setFieldError('jadwal', 'error-jadwal', '');
    }
  }

  if (formData.alasan.length < 15) {
    setFieldError('alasan', 'error-alasan', 'Tuliskan alasan bergabung minimal 15 karakter.');
    isValid = false;
  } else {
    setFieldError('alasan', 'error-alasan', '');
  }

  return isValid;
}

// 5. RENDER DAFTAR ANGGOTA KE TABEL (DOM, Array, Perulangan for + continue)
function renderMembersTable() {
  const tbody = document.getElementById('anggota-tbody');
  const searchKeyword = document.getElementById('search-anggota').value.trim().toLowerCase();
  const filterDivisi = document.getElementById('filter-divisi').value;

  tbody.innerHTML = '';

  let displayedCount = 0;

  for (let i = 0; i < membersList.length; i++) {
    const member = membersList[i];

    if (filterDivisi !== 'ALL' && member.divisi !== filterDivisi) {
      continue;
    }

    const matchName = member.nama.toLowerCase().includes(searchKeyword);
    const matchNim = member.nim.toLowerCase().includes(searchKeyword);
    if (searchKeyword !== '' && !matchName && !matchNim) {
      continue;
    }

    displayedCount++;

    const tr = document.createElement('tr');
    tr.setAttribute('data-id', member.id);

    tr.innerHTML = `
      <td>${displayedCount}</td>
      <td><strong>${escapeHtml(member.nama)}</strong><br /><small>Semester ${escapeHtml(member.semester)}</small></td>
      <td>${escapeHtml(member.nim)}</td>
      <td>${escapeHtml(member.email)}<br /><small>${escapeHtml(member.telepon)}</small></td>
      <td>${escapeHtml(member.divisi)}</td>
      <td>${escapeHtml(member.jadwal)}</td>
      <td><span class="badge-status">Terdaftar</span></td>
      <td>
        <div class="action-group">
          <button type="button" class="btn btn-info btn-sm btn-detail-member" data-id="${member.id}">Detail</button>
          <button type="button" class="btn btn-danger btn-sm btn-delete-member" data-id="${member.id}">Hapus</button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  }

  // Perbarui statistik jumlah pendaftar pada DOM & Badge Navbar
  document.getElementById('total-anggota').textContent = membersList.length;
  document.getElementById('filtered-count').textContent = displayedCount;
  document.getElementById('stat-pendaftar').textContent = membersList.length;
  document.getElementById('nav-member-count').textContent = membersList.length;

  if (displayedCount === 0) {
    $('#empty-state').show();
  } else {
    $('#empty-state').hide();
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 6. PENGAMBILAN DATA DIVISI MENGGUNAKAN JQUERY AJAX ($.ajax)
function loadDivisionsViaAjax() {
  const $status = $('#ajax-status');
  const $container = $('#divisi-container');

  $status
    .removeClass('alert-success alert-error')
    .text('Sedang memuat data divisi dari data/divisi.json...')
    .fadeIn(200);

  $.ajax({
    url: 'data/divisi.json',
    method: 'GET',
    dataType: 'json',
    success: function (response) {
      $container.empty();
      const daftarDivisi = response.divisi || [];

      $('#stat-divisi').text(daftarDivisi.length);

      $.each(daftarDivisi, function (_index, item) {
        let prokerHtml = '';
        for (let j = 0; j < item.proker.length; j++) {
          prokerHtml += `<li>${escapeHtml(item.proker[j])}</li>`;
        }

        const sisaKuota = item.kuota - item.terisi;
        const cardHtml = `
          <article class="card divisi-card">
            <div>
              <div class="divisi-top">
                <span class="divisi-kode">${escapeHtml(item.kode)}</span>
                <span class="divisi-kuota">Sisa Kuota: ${sisaKuota}/${item.kuota}</span>
              </div>
              <h3>${escapeHtml(item.nama)}</h3>
              <p>${escapeHtml(item.deskripsi)}</p>
              <ul class="divisi-proker">${prokerHtml}</ul>
            </div>
            <div class="divisi-footer">
              <span class="divisi-koord">Koord: <strong>${escapeHtml(item.koordinator)}</strong></span>
              <button type="button" class="btn btn-primary btn-sm btn-pilih-divisi" data-divisi="${escapeHtml(item.nama)}">
                Pilih Divisi
              </button>
            </div>
          </article>
        `;

        $container.append(cardHtml);
      });

      $status
        .addClass('alert-success')
        .html(`Data <strong>${daftarDivisi.length} divisi</strong> berhasil dimuat melalui AJAX tanpa memuat ulang halaman.`)
        .fadeIn(250);
    },
    error: function (_xhr, statusText) {
      $status
        .addClass('alert-error')
        .html(
          `Gagal memuat <code>data/divisi.json</code> (${statusText}). ` +
          `Pastikan website dijalankan melalui Web Server (Live Server / GitHub Pages / http://localhost) agar AJAX berjalan normal.`
        )
        .fadeIn(250);
    }
  });
}

// 7. EVENT HANDLING VANILLA JS & JQUERY SAAT HALAMAN SIAP
document.addEventListener('DOMContentLoaded', function () {
  loadMembersFromStorage();
  renderMembersTable();
  loadDivisionsViaAjax();

  // Tentukan halaman awal berdasarkan URL hash (jika ada)
  const initialHash = window.location.hash.replace('#', '');
  navigateToPage(initialHash || 'beranda', false);

  // Dengarkan perubahan hash browser (tombol Back/Forward)
  window.addEventListener('hashchange', function () {
    const hashPage = window.location.hash.replace('#', '');
    navigateToPage(hashPage || 'beranda', false);
  });

  // Toggle Menu Navigasi Mobile
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  navToggle.addEventListener('click', function () {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Event klik navigasi halaman (menu navbar, tombol CTA, footer)
  $(document).on('click', '.nav-link, .nav-page-trigger', function (event) {
    event.preventDefault();
    const targetPage = $(this).data('page');
    navigateToPage(targetPage);
  });

  // Event Submit Formulir Pendaftaran
  const regForm = document.getElementById('registration-form');
  regForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = {
      id: Date.now(),
      nama: document.getElementById('nama').value.trim(),
      nim: document.getElementById('nim').value.trim(),
      email: document.getElementById('email').value.trim(),
      telepon: document.getElementById('telepon').value.trim(),
      semester: document.getElementById('semester').value,
      divisi: document.getElementById('divisi-select').value,
      jadwal: document.getElementById('jadwal').value,
      alasan: document.getElementById('alasan').value.trim()
    };

    const $feedback = $('#form-feedback');

    if (!validateRegistrationForm(formData)) {
      $feedback
        .removeClass('alert-success')
        .addClass('alert-error')
        .text('Pendaftaran gagal: mohon periksa kembali kolom yang masih belum valid.')
        .fadeIn(200);
      return;
    }

    membersList.push(formData);
    saveMembersToStorage();
    renderMembersTable();

    $feedback
      .removeClass('alert-error')
      .addClass('alert-success')
      .html(
        `Pendaftaran atas nama <strong>${escapeHtml(formData.nama)}</strong> berhasil disimpan! ` +
        `<a href="#daftar-anggota" class="nav-page-trigger" data-page="daftar-anggota" style="font-weight:700;color:inherit;text-decoration:underline;margin-left:6px;">Lihat di Daftar Anggota &rarr;</a>`
      )
      .fadeIn(250);

    regForm.reset();
  });

  // Event Reset Formulir
  document.getElementById('btn-reset-form').addEventListener('click', function () {
    regForm.reset();
    $('.error-msg').text('');
    $('.input-invalid').removeClass('input-invalid');
    $('#form-feedback').fadeOut(150);
  });

  // Event Filter Divisi
  document.getElementById('filter-divisi').addEventListener('change', function () {
    renderMembersTable();
  });

  // Efek .slideToggle() pada FAQ Accordion
  $('.faq-question').click(function () {
    const $answer = $(this).next('.faq-answer');
    const $arrow = $(this).find('.faq-arrow');

    $answer.slideToggle(220);
    $arrow.text($arrow.text() === '+' ? '-' : '+');
  });

  // Pencarian real-time daftar anggota dengan .keyup()
  $('#search-anggota').keyup(function () {
    renderMembersTable();
  });

  // Highlight kolom formulir saat .focus() dan .blur()
  $('#registration-form input, #registration-form select, #registration-form textarea')
    .focus(function () {
      $(this).addClass('input-focused');
    })
    .blur(function () {
      $(this).removeClass('input-focused');
    });

  // Tombol muat ulang AJAX
  $('#btn-reload-ajax').click(function () {
    loadDivisionsViaAjax();
  });

  // Tombol pulihkan data contoh
  $('#btn-reset-data').click(function () {
    membersList = DEFAULT_MEMBERS.slice();
    saveMembersToStorage();
    $('#search-anggota').val('');
    $('#filter-divisi').val('ALL');
    renderMembersTable();
  });

  // Event delegasi .on() pada kartu divisi dinamis
  $('#divisi-container')
    .on('mouseenter', '.divisi-card', function () {
      $(this).addClass('is-hovered');
    })
    .on('mouseleave', '.divisi-card', function () {
      $(this).removeClass('is-hovered');
    })
    .on('click', '.btn-pilih-divisi', function () {
      const selectedDivisi = $(this).data('divisi');
      navigateToPage('daftar');
      $('#divisi-select').val(selectedDivisi).focus();
    });

  // Event delegasi .on() untuk tombol Hapus & Detail pada baris tabel dinamis
  $('#anggota-tbody')
    .on('click', '.btn-delete-member', function () {
      const targetId = Number($(this).data('id'));

      for (let i = 0; i < membersList.length; i++) {
        if (membersList[i].id === targetId) {
          membersList.splice(i, 1);
          break;
        }
      }

      saveMembersToStorage();
      $(this).closest('tr').fadeOut(200, function () {
        $(this).remove();
        renderMembersTable();
      });
    })
    .on('click', '.btn-detail-member', function () {
      const targetId = Number($(this).data('id'));
      let foundMember = null;

      for (let i = 0; i < membersList.length; i++) {
        if (membersList[i].id === targetId) {
          foundMember = membersList[i];
          break;
        }
      }

      if (foundMember) {
        $('#modal-body').html(`
          <p><strong>Nama Lengkap:</strong> ${escapeHtml(foundMember.nama)}</p>
          <p><strong>NIM:</strong> ${escapeHtml(foundMember.nim)}</p>
          <p><strong>Email:</strong> ${escapeHtml(foundMember.email)}</p>
          <p><strong>Telepon / WhatsApp:</strong> ${escapeHtml(foundMember.telepon)}</p>
          <p><strong>Semester:</strong> Semester ${escapeHtml(foundMember.semester)}</p>
          <p><strong>Divisi Pilihan:</strong> ${escapeHtml(foundMember.divisi)}</p>
          <p><strong>Jadwal Wawancara:</strong> ${escapeHtml(foundMember.jadwal)}</p>
          <p><strong>Alasan Bergabung:</strong><br />${escapeHtml(foundMember.alasan)}</p>
        `);
        $('#member-modal').fadeIn(200);
      }
    });

  $('#btn-close-modal').click(function () {
    $('#member-modal').fadeOut(180);
  });

  $('#member-modal').click(function (event) {
    if (event.target === this) {
      $(this).fadeOut(180);
    }
  });
});
