// Array menyimpan daftar menu & pesanan
let daftarMenu = [];
let daftarPesanan = [];

// Ambil elemen DOM
const formMenu = document.getElementById('formMenu');
const inputNama = document.getElementById('nama');
const inputHarga = document.getElementById('harga');
const inputDeskripsi = document.getElementById('deskripsi');
const inputFoto = document.getElementById('foto');
const menuList = document.getElementById('menuList');
const orderList = document.getElementById('orderList');
const totalHarga = document.getElementById('totalHarga');

formMenu.addEventListener('submit', function(e) {
  e.preventDefault();

  const makanan = {
    id: Date.now(),
    nama: inputNama.value.trim(),
    harga: parseInt(inputHarga.value),
    deskripsi: inputDeskripsi.value.trim(),
    foto: inputFoto.value.trim() || "https://via.placeholder.com/300x200?text=Food"
  };

  if (!makanan.nama || isNaN(makanan.harga) || makanan.harga <= 0) {
    alert("Nama & harga harus benar!");
    return;
  }

  daftarMenu.push(makanan);
  formMenu.reset();
  renderMenu();
});

function renderMenu() {
  menuList.innerHTML = '';

  daftarMenu.forEach(makanan => {
    const card = document.createElement('div');
    card.className = "bg-white shadow rounded-lg overflow-hidden";

    card.innerHTML = `
      <img src="${makanan.foto}" class="h-40 w-full object-cover">
      <div class="p-3">
        <h3 class="font-semibold text-lg">${makanan.nama}</h3>
        <p class="text-sm text-gray-500">${makanan.deskripsi || "-"}</p>
        <p class="font-bold menu-price mt-2">Rp ${makanan.harga.toLocaleString()}</p>
      </div>
      <button class="btn-accent text-white p-2 w-full">Tambah ke Pesanan</button>
    `;

    card.querySelector("button").addEventListener("click", () => tambahPesanan(makanan));
    menuList.appendChild(card);
  });
}

function tambahPesanan(makanan) {
  const found = daftarPesanan.find(item => item.id === makanan.id);
  if (found) found.jumlah++;
  else daftarPesanan.push({ ...makanan, jumlah: 1 });

  renderPesanan();
}

function renderPesanan() {
  orderList.innerHTML = '';
  let total = 0;

  daftarPesanan.forEach(item => {
    const li = document.createElement('li');
    li.className = "flex justify-between items-center py-2";

    li.innerHTML = `
      <div>
        <p class="font-semibold">${item.nama}</p>
        <p class="text-sm text-gray-500">Rp ${item.harga.toLocaleString()} × ${item.jumlah}</p>
      </div>
      <div class="flex gap-2">
        <button class="btn-accent text-white px-2 rounded increase">+</button>
        <button class="btn-accent text-white px-2 rounded decrease">-</button>
        <button class="btn-danger text-white px-2 rounded delete">Hapus</button>
      </div>
    `;

    li.querySelector(".increase").addEventListener("click", () => ubahJumlah(item.id, 1));
    li.querySelector(".decrease").addEventListener("click", () => ubahJumlah(item.id, -1));
    li.querySelector(".delete").addEventListener("click", () => hapusPesanan(item.id));

    total += item.harga * item.jumlah;
    orderList.appendChild(li);
  });

  totalHarga.textContent = `Total: Rp ${total.toLocaleString()}`;
}

function hapusPesanan(id) {
  daftarPesanan = daftarPesanan.filter(item => item.id !== id);
  renderPesanan();
}

function ubahJumlah(id, delta) {
  const item = daftarPesanan.find(i => i.id === id);
  if (!item) return;
  item.jumlah += delta;
  if (item.jumlah <= 0) hapusPesanan(id);
  else renderPesanan();
}
