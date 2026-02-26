let autoincrement = 1;
let productArray = [];
let editingIndex = null;

function saveForm() {
  const kodeProduk =
    editingIndex !== null
      ? productArray[editingIndex].kodeProduk // Ambil kode produk lama jika sedang mengedit
      : "MD-000" + autoincrement++; // Buat kode produk baru jika tidak mengedit

  const namaProduk = document.getElementById("nama-produk").value;
  const hargaProduk = document.getElementById("harga-produk").value;
  const satuan = document.getElementById("satuan").value;
  const kategori = document.getElementById("kategori").value;
  const url = document.getElementById("url").value;
  const stokAwal = document.getElementById("stok-awal").value;

  // Validasi input
  if (
    !namaProduk ||
    !hargaProduk ||
    !satuan ||
    !kategori ||
    !url ||
    !stokAwal
  ) {
    alert("Semua field harus diisi!");
    return;
  }

  if (isNaN(hargaProduk) || hargaProduk.trim() === "") {
    alert("Harga produk harus berupa angka!");
    return;
  }

  // Menyimpan data
  if (editingIndex !== null) {
    // Update produk yang sedang diedit
    productArray[editingIndex] = {
      kodeProduk,
      namaProduk,
      hargaProduk,
      satuan,
      kategori,
      url,
      stokAwal,
    };
    editingIndex = null; // Reset editingIndex setelah selesai mengedit
  } else {
    // Tambahkan produk baru
    productArray.push({
      kodeProduk,
      namaProduk,
      hargaProduk,
      satuan,
      kategori,
      url,
      stokAwal,
    });
  }

  resetForm();
  rendertable(); // Update tabel
}

function rendertable() {
  const tablebody = document.querySelector("#productTable tbody");
  tablebody.innerHTML = ""; // Bersihkan tabel sebelum merender ulang

  productArray.forEach((produk, index) => {
    const row = tablebody.insertRow();

    row.innerHTML = `<td>${index + 1}</td>
                         <td>${produk.kodeProduk}</td>
                         <td>${produk.namaProduk}</td>
                         <td>${produk.hargaProduk}</td>
                         <td>${produk.satuan}</td>
                         <td>${produk.kategori}</td>
                         <td><img src="${
                           produk.url
                         }" alt="Gambar Produk" width="50"></td>
                         <td class="${
                           produk.stokAwal < 5 ? "red-background" : ""
                         }">${produk.stokAwal}</td>
                         <td>
                             <button onclick="editproduk(${index})">Edit</button>
                             <button onclick="deleteProduk(${index})">Hapus</button>
                         </td>
                        `;
  });
}

function deleteProduk(index) {
  const ask = confirm("Apakah Anda yakin ingin menghapus?");
  if (ask) {
    productArray.splice(index, 1);
    rendertable();
  }
}

function editproduk(index) {
  const produk = productArray[index];

  document.getElementById("kode-produk").value = produk.kodeProduk;
  document.getElementById("nama-produk").value = produk.namaProduk;
  document.getElementById("harga-produk").value = produk.hargaProduk;
  document.getElementById("satuan").value = produk.satuan;
  document.getElementById("kategori").value = produk.kategori;
  document.getElementById("url").value = produk.url;
  document.getElementById("stok-awal").value = produk.stokAwal;

  editingIndex = index; // Simpan index untuk pengeditan
}

function resetForm() {
  document.getElementById("form").reset();
  document.getElementById("kode-produk").value = "MD-000" + autoincrement; // Tetap gunakan autoincrement
}
