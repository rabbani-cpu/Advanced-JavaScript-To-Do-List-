// Ambil elemen HTML yang akan digunakan
const input = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const pesanError = document.querySelector("#pesan-error");
const daftar = document.querySelector("#daftar");
const jumlahTugas = document.querySelector("#jumlah-tugas");
const pesanKosong = document.querySelector("#kosong");

// Ambil data dari localStorage. Jika belum ada, gunakan array kosong.
let daftarTugas = JSON.parse(localStorage.getItem("tugas")) || [];

// Simpan perubahan daftar tugas ke localStorage
function simpanTugas() {
  localStorage.setItem("tugas", JSON.stringify(daftarTugas));
}

// Tampilkan seluruh tugas ke halaman
function tampilkanTugas() {
  daftar.innerHTML = "";

  daftarTugas.forEach((tugas, index) => {
    const item = document.createElement("li");
    item.className = "task-item";

    // Checkbox untuk menandai tugas selesai/belum selesai
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = tugas.selesai;
    checkbox.setAttribute("aria-label", "Tandai tugas selesai");

    const teksTugas = document.createElement("span");
    teksTugas.className = "task-text";
    teksTugas.textContent = tugas.teks;

    if (tugas.selesai) {
      teksTugas.classList.add("selesai");
    }

    // UPDATE: ubah status selesai ketika checkbox diklik
    checkbox.addEventListener("change", () => {
      daftarTugas[index].selesai = checkbox.checked;
      simpanTugas();
      tampilkanTugas();
    });

    // DELETE: hapus tugas dari array
    const tombolHapus = document.createElement("button");
    tombolHapus.type = "button";
    tombolHapus.className = "btn-hapus";
    tombolHapus.textContent = "Hapus";
    tombolHapus.addEventListener("click", () => {
      daftarTugas.splice(index, 1);
      simpanTugas();
      tampilkanTugas();
    });

    item.appendChild(checkbox);
    item.appendChild(teksTugas);
    item.appendChild(tombolHapus);
    daftar.appendChild(item);
  });

  jumlahTugas.textContent = `${daftarTugas.length} tugas`;
  pesanKosong.hidden = daftarTugas.length > 0;
}

// CREATE: tambah tugas baru
function tambahTugas() {
  const teks = input.value.trim();

  // Validasi: input kosong atau hanya spasi tidak boleh ditambahkan
  if (teks === "") {
    pesanError.textContent = "Tugas tidak boleh kosong!";
    input.focus();
    return;
  }

  pesanError.textContent = "";
  daftarTugas.push({ teks: teks, selesai: false });
  simpanTugas();
  tampilkanTugas();

  input.value = "";
  input.focus();
}

btnTambah.addEventListener("click", tambahTugas);

// Bisa juga menambahkan tugas dengan menekan tombol Enter
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    tambahTugas();
  }
});

// Hilangkan pesan error saat pengguna mulai mengetik
input.addEventListener("input", () => {
  if (input.value.trim() !== "") {
    pesanError.textContent = "";
  }
});

// READ: tampilkan data yang tersimpan saat halaman dibuka
tampilkanTugas();
