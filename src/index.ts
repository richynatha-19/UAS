// Import library readline-sync untuk membaca input pengguna dari terminal
import * as readlineSync from "readline-sync";

// =========================================================================
// BAGIAN 1: DEFINISI STRUKTUR DATA & SEED DATA (Oleh: Muhammad Faizin Akbar)
// =========================================================================

// Mendefinisikan tipe data (interface) untuk entitas Kayu sesuai rancangan Bab I
interface Kayu {
  id: string;           // Kode unik varian kayu (contoh: "KY-01")
  jenis: string;        // Nama jenis kayu (contoh: "Kayu Jati")
  grade: string;        // Tingkat kualitas kayu ("A", "B", atau "C")
  hargaSatuan: number;  // Harga jual per batang dalam Rupiah
  stok: number;         // Jumlah ketersediaan stok di gudang
  tersedia: boolean;    // Status ketersediaan (true jika stok > 0)
}

// Inisialisasi array of objects berisi 5 data awal (seed data) inventaris kayu
let daftarKayu: Kayu[] = [
  { id: "KY-01", jenis: "Kayu Jati", grade: "A", hargaSatuan: 500000, stok: 25, tersedia: true },
  { id: "KY-02", jenis: "Kayu Mahoni", grade: "B", hargaSatuan: 350000, stok: 40, tersedia: true },
  { id: "KY-03", jenis: "Kayu Meranti", grade: "B", hargaSatuan: 275000, stok: 60, tersedia: true },
  { id: "KY-04", jenis: "Kayu Ulin", grade: "A", hargaSatuan: 650000, stok: 15, tersedia: true },
  { id: "KY-05", jenis: "Kayu Sengon", grade: "C", hargaSatuan: 150000, stok: 0, tersedia: false }
];

// =========================================================================
// BAGIAN 2: KERANGKA FUNGSI BERTIPE (Oleh: Muhammad Naufal Adiputra)
// =========================================================================

// Fungsi untuk menampilkan daftar pilihan menu utama ke layar terminal
function tampilkanDaftarMenu(): void {
  console.log("\n=======================================================");
  console.log("   SISTEM INVENTARIS & KASIR TOKO KAYU SEJAHTERA      ");
  console.log("=======================================================");
  console.log("1. Tambah Varian Kayu Baru (Create)");
  console.log("2. Lihat Semua Katalog Kayu (Read All)");
  console.log("3. Lihat Detail Kayu by ID (Read Detail)");
  console.log("4. Ubah Data & Resupply Stok (Update)");
  console.log("5. Hapus Data Kayu (Delete)");
  console.log("6. Cari & Filter Kayu (Search)");
  console.log("7. Transaksi Kasir Penjualan");
  console.log("0. Keluar Aplikasi");
  console.log("=======================================================");
}

// Fungsi untuk menampilkan seluruh daftar katalog inventaris kayu (Read All - Progress 4)
function tampilkanKatalogKayu(data: Kayu[]): void {
  console.log("\n--- KATALOG INVENTARIS KAYU ---");
  if (data.length === 0) {
    console.log("Data inventaris kayu masih kosong.");
    return;
  }

  let nomor: number = 1;
  let totalAsetGudang: number = 0;

  // Menggunakan perulangan for...of untuk menampilkan seluruh data & menghitung total aset
  for (const item of data) {
    const statusTeks: string = item.tersedia ? "Tersedia" : "Habis";
    const nilaiAsetItem: number = item.hargaSatuan * item.stok;
    totalAsetGudang += nilaiAsetItem;

    console.log(
      `${nomor}. [${item.id}] ${item.jenis} | Grade ${item.grade} | Rp${item.hargaSatuan.toLocaleString("id-ID")} | Stok: ${item.stok} (${statusTeks}) | Aset: Rp${nilaiAsetItem.toLocaleString("id-ID")}`
    );
    nomor++;
  }

  console.log("-------------------------------------------------------");
  console.log(`Total Varian: ${data.length} jenis | Total Nilai Aset Gudang: Rp${totalAsetGudang.toLocaleString("id-ID")}`);
}

// Fungsi helper untuk mencari satu objek kayu berdasarkan ID
function cariKayuById(idCari: string): Kayu | undefined {
  return daftarKayu.find(
    (item: Kayu) => item.id.toLowerCase() === idCari.trim().toLowerCase()
  );
}

// Fungsi Create (Progress 3): Menambah varian kayu baru dengan ID unik & validasi input dasar
function tambahKayuBaru(): void {
  console.log("\n--- TAMBAH VARIAN KAYU BARU (CREATE) ---");

  // 1. Validasi Input ID Unik (tidak kosong & tidak duplikat)
  let idBaru: string = "";
  while (true) {
    idBaru = readlineSync.question("Masukkan Kode ID Kayu (contoh: KY-06): ").trim().toUpperCase();
    if (idBaru === "") {
      console.log("[!] Error: Kode ID kayu tidak boleh kosong.");
      continue;
    }
    if (cariKayuById(idBaru) !== undefined) {
      console.log(`[!] Error: Kode ID "${idBaru}" sudah terdaftar! Gunakan ID unik lainnya.`);
      continue;
    }
    break;
  }

  // 2. Validasi Input Nama Jenis Kayu (tidak boleh kosong)
  let jenisBaru: string = "";
  while (true) {
    jenisBaru = readlineSync.question("Masukkan Nama Jenis Kayu (contoh: Kayu Kamper): ").trim();
    if (jenisBaru === "") {
      console.log("[!] Error: Nama jenis kayu tidak boleh kosong.");
      continue;
    }
    break;
  }

  // 3. Validasi Input Grade Kualitas (harus A, B, atau C)
  let gradeBaru: string = "";
  while (true) {
    gradeBaru = readlineSync.question("Masukkan Grade Kualitas (A / B / C): ").trim().toUpperCase();
    if (gradeBaru !== "A" && gradeBaru !== "B" && gradeBaru !== "C") {
      console.log("[!] Error: Grade kualitas harus berupa huruf 'A', 'B', atau 'C'.");
      continue;
    }
    break;
  }

  // 4. Validasi Input Harga Satuan (bukan kosong, bukan NaN, dan tidak negatif / > 0)
  let hargaBaru: number = 0;
  while (true) {
    const hargaInput: string = readlineSync.question("Masukkan Harga Satuan per Batang (Rp): ").trim();
    hargaBaru = Number(hargaInput);
    if (hargaInput === "" || isNaN(hargaBaru) || hargaBaru <= 0) {
      console.log("[!] Error: Harga satuan harus berupa angka valid lebih dari 0.");
      continue;
    }
    break;
  }

  // 5. Validasi Input Stok Awal (bukan kosong, bukan NaN, dan tidak negatif / >= 0)
  let stokBaru: number = 0;
  while (true) {
    const stokInput: string = readlineSync.question("Masukkan Jumlah Stok Awal (batang): ").trim();
    stokBaru = Number(stokInput);
    if (stokInput === "" || isNaN(stokBaru) || stokBaru < 0 || !Number.isInteger(stokBaru)) {
      console.log("[!] Error: Jumlah stok harus berupa bilangan bulat tidak negatif (0 atau lebih).");
      continue;
    }
    break;
  }

  // 6. Simpan objek kayu baru ke dalam array daftarKayu menggunakan push()
  const kayuBaru: Kayu = {
    id: idBaru,
    jenis: jenisBaru,
    grade: gradeBaru,
    hargaSatuan: hargaBaru,
    stok: stokBaru,
    tersedia: stokBaru > 0
  };

  daftarKayu.push(kayuBaru);

  console.log("\n[SUKSES] Data varian kayu baru berhasil ditambahkan ke inventaris!");
  console.log(
    `Detail: [${kayuBaru.id}] ${kayuBaru.jenis} | Grade ${kayuBaru.grade} | Rp${kayuBaru.hargaSatuan.toLocaleString("id-ID")} | Stok: ${kayuBaru.stok} (${kayuBaru.tersedia ? "Tersedia" : "Habis"})`
  );
}

// Fungsi Read Detail by ID (Progress 4): Menampilkan detail lengkap 1 data menggunakan findIndex
function lihatDetailKayu(): void {
  if (daftarKayu.length === 0) {
    console.log("\n[Info] Data inventaris kayu masih kosong.");
    return;
  }

  const idInput: string = readlineSync.question("Masukkan ID Kayu (contoh: KY-01): ").trim();
  if (idInput === "") {
    console.log("[!] Error: ID Kayu tidak boleh kosong.");
    return;
  }

  const indeks: number = daftarKayu.findIndex(
    (item: Kayu) => item.id.toLowerCase() === idInput.toLowerCase()
  );

  if (indeks === -1) {
    console.log(`[!] Data kayu dengan ID "${idInput}" tidak ditemukan.`);
    return;
  }

  const hasil: Kayu = daftarKayu[indeks]!;
  console.log("\n--- DETAIL DATA KAYU ---");
  console.log(`Indeks Array : #${indeks}`);
  console.log(`ID           : ${hasil.id}`);
  console.log(`Jenis Kayu   : ${hasil.jenis}`);
  console.log(`Grade        : ${hasil.grade}`);
  console.log(`Harga Satuan : Rp${hasil.hargaSatuan.toLocaleString("id-ID")}`);
  console.log(`Jumlah Stok  : ${hasil.stok} batang`);
  console.log(`Total Aset   : Rp${(hasil.hargaSatuan * hasil.stok).toLocaleString("id-ID")}`);
  console.log(`Status       : ${hasil.tersedia ? "Tersedia" : "Stok Habis"}`);
}

// Fungsi Update (Progress 5 - Oleh: Muhammad Faizin Akbar):
// Mengubah data berdasarkan ID, menampilkan data lama, melewati kolom kosong, & validasi input baru
function ubahDataKayu(): void {
  console.log("\n--- UBAH DATA & RESUPPLY STOK KAYU (UPDATE) ---");

  if (daftarKayu.length === 0) {
    console.log("[Info] Data inventaris kayu masih kosong.");
    return;
  }

  const idInput: string = readlineSync.question("Masukkan ID Kayu yang akan diubah (contoh: KY-01): ").trim().toUpperCase();
  if (idInput === "") {
    console.log("[!] Error: ID Kayu tidak boleh kosong.");
    return;
  }

  const indeks: number = daftarKayu.findIndex(
    (item: Kayu) => item.id.toUpperCase() === idInput
  );

  if (indeks === -1) {
    console.log(`[!] Data kayu dengan ID "${idInput}" tidak ditemukan.`);
    return;
  }

  const kayuTarget: Kayu = daftarKayu[indeks]!;

  // Menampilkan data lama sebelum perubahan
  console.log("\nData Saat Ini:");
  console.log(`- ID           : ${kayuTarget.id}`);
  console.log(`- Jenis Kayu   : ${kayuTarget.jenis}`);
  console.log(`- Grade        : ${kayuTarget.grade}`);
  console.log(`- Harga Satuan : Rp${kayuTarget.hargaSatuan.toLocaleString("id-ID")}`);
  console.log(`- Jumlah Stok  : ${kayuTarget.stok} batang`);
  console.log("\n(Tekan ENTER langsung jika tidak ingin mengubah kolom tertentu)");

  // 1. Ubah Nama Jenis Kayu (opsional, lewati jika kosong)
  const jenisBaru: string = readlineSync.question(`Nama Jenis Kayu baru [${kayuTarget.jenis}]: `).trim();
  if (jenisBaru !== "") {
    kayuTarget.jenis = jenisBaru;
  }

  // 2. Ubah Grade Kualitas (opsional, lewati jika kosong, tetap divalidasi A/B/C)
  while (true) {
    const gradeBaru: string = readlineSync.question(`Grade Kualitas baru (A / B / C) [${kayuTarget.grade}]: `).trim().toUpperCase();
    if (gradeBaru === "") {
      break;
    }
    if (gradeBaru !== "A" && gradeBaru !== "B" && gradeBaru !== "C") {
      console.log("[!] Error: Grade kualitas harus berupa huruf 'A', 'B', atau 'C'.");
      continue;
    }
    kayuTarget.grade = gradeBaru;
    break;
  }

  // 3. Ubah Harga Satuan (opsional, lewati jika kosong, tetap divalidasi > 0)
  while (true) {
    const hargaInput: string = readlineSync.question(`Harga Satuan baru (Rp) [${kayuTarget.hargaSatuan}]: `).trim();
    if (hargaInput === "") {
      break;
    }
    const hargaBaru: number = Number(hargaInput);
    if (isNaN(hargaBaru) || hargaBaru <= 0) {
      console.log("[!] Error: Harga satuan harus berupa angka valid lebih dari 0.");
      continue;
    }
    kayuTarget.hargaSatuan = hargaBaru;
    break;
  }

  // 4. Resupply / Penambahan Stok Masuk (opsional, menggunakan compound assignment +=)
  while (true) {
    const resupplyInput: string = readlineSync.question("Tambah Stok Masuk / Resupply (batang) [0]: ").trim();
    if (resupplyInput === "") {
      break;
    }
    const tambahStok: number = Number(resupplyInput);
    if (isNaN(tambahStok) || tambahStok < 0 || !Number.isInteger(tambahStok)) {
      console.log("[!] Error: Penambahan stok harus berupa bilangan bulat tidak negatif (0 atau lebih).");
      continue;
    }
    kayuTarget.stok += tambahStok;
    break;
  }

  // Perbarui status ketersediaan otomatis
  kayuTarget.tersedia = kayuTarget.stok > 0;

  console.log("\n[SUKSES] Data kayu berhasil diperbarui!");
  console.log(
    `Detail Terbaru: [${kayuTarget.id}] ${kayuTarget.jenis} | Grade ${kayuTarget.grade} | Rp${kayuTarget.hargaSatuan.toLocaleString("id-ID")} | Stok: ${kayuTarget.stok} (${kayuTarget.tersedia ? "Tersedia" : "Habis"})`
  );
}

// Fungsi Delete (Progress 5 - Oleh: Muhammad Naufal Adiputra):
// Menghapus data berdasarkan ID dengan konfirmasi Y/N menggunakan splice()
function hapusDataKayu(): void {
  console.log("\n--- HAPUS DATA KAYU (DELETE) ---");

  if (daftarKayu.length === 0) {
    console.log("[Info] Data inventaris kayu masih kosong.");
    return;
  }

  const idHapus: string = readlineSync.question("Masukkan ID Kayu yang akan dihapus (contoh: KY-05): ").trim().toUpperCase();
  if (idHapus === "") {
    console.log("[!] Error: ID Kayu tidak boleh kosong.");
    return;
  }

  const indeks: number = daftarKayu.findIndex(
    (item: Kayu) => item.id.toUpperCase() === idHapus
  );

  if (indeks === -1) {
    console.log(`[!] Data kayu dengan ID "${idHapus}" tidak ditemukan.`);
    return;
  }

  const targetHapus: Kayu = daftarKayu[indeks]!;
  console.log("\nData yang akan dihapus:");
  console.log(
    `[${targetHapus.id}] ${targetHapus.jenis} | Grade ${targetHapus.grade} | Rp${targetHapus.hargaSatuan.toLocaleString("id-ID")} | Stok: ${targetHapus.stok}`
  );

  // Konfirmasi penghapusan Y/N
  while (true) {
    const konfirmasi: string = readlineSync.question("Apakah Anda yakin ingin menghapus data ini? (Y/N): ").trim().toUpperCase();
    if (konfirmasi === "Y") {
      daftarKayu.splice(indeks, 1);
      console.log(`[SUKSES] Data kayu [${targetHapus.id}] ${targetHapus.jenis} telah dihapus dari inventaris.`);
      break;
    } else if (konfirmasi === "N") {
      console.log("[Info] Penghapusan data dibatalkan.");
      break;
    } else {
      console.log("[!] Input tidak valid. Silakan ketik 'Y' untuk ya atau 'N' untuk batal.");
    }
  }
}

// Fungsi Search & Filter (Progress 6 - Oleh: Muhammad Faizin Akbar & Muhammad Naufal Adiputra):
// Mencari data kayu berdasarkan kata kunci nama jenis (case-insensitive) + filter tambahan grade & status stok
function cariDanFilterKayu(): void {
  console.log("\n--- CARI & FILTER DATA KAYU (SEARCH) ---");

  if (daftarKayu.length === 0) {
    console.log("[Info] Data inventaris kayu masih kosong.");
    return;
  }

  // 1. Input kata kunci nama jenis kayu (case-insensitive, boleh dikosongkan untuk menampilkan semua)
  const kataKunci: string = readlineSync
    .question("Masukkan kata kunci nama jenis kayu (kosongkan untuk semua): ")
    .trim()
    .toLowerCase();

  // 2. Filter tambahan 1: Grade Kualitas (A / B / C / ENTER untuk semua)
  let filterGrade: string = "";
  while (true) {
    const inputGrade: string = readlineSync
      .question("Filter Grade Kualitas (A / B / C atau ENTER untuk semua): ")
      .trim()
      .toUpperCase();

    if (inputGrade === "" || inputGrade === "A" || inputGrade === "B" || inputGrade === "C") {
      filterGrade = inputGrade;
      break;
    }
    console.log("[!] Error: Pilihan grade hanya 'A', 'B', 'C', atau tekan ENTER.");
  }

  // 3. Filter tambahan 2: Status Ketersediaan Stok (1 = Tersedia, 2 = Habis, ENTER = Semua)
  let filterStatus: string = "";
  while (true) {
    const inputStatus: string = readlineSync
      .question("Filter Status Stok (1 = Tersedia, 2 = Habis, ENTER = Semua): ")
      .trim();

    if (inputStatus === "" || inputStatus === "1" || inputStatus === "2") {
      filterStatus = inputStatus;
      break;
    }
    console.log("[!] Error: Pilih '1', '2', atau tekan ENTER untuk semua status.");
  }

  // 4. Penyaringan array menggunakan method filter()
  const hasilPencarian: Kayu[] = daftarKayu.filter((item: Kayu) => {
    const cocokNama: boolean =
      kataKunci === "" || item.jenis.toLowerCase().includes(kataKunci);
    const cocokGrade: boolean =
      filterGrade === "" || item.grade.toUpperCase() === filterGrade;
    const cocokStatus: boolean =
      filterStatus === "" ||
      (filterStatus === "1" && item.tersedia) ||
      (filterStatus === "2" && !item.tersedia);

    return cocokNama && cocokGrade && cocokStatus;
  });

  // 5. Menampilkan hasil pencarian lengkap dengan jumlah data ditemukan atau pesan jika nihil
  console.log("\n--- HASIL PENCARIAN & FILTER KAYU ---");
  if (hasilPencarian.length === 0) {
    console.log("[Info] Tidak ditemukan data kayu yang sesuai dengan kriteria pencarian.");
    return;
  }

  let nomor: number = 1;
  for (const item of hasilPencarian) {
    const statusTeks: string = item.tersedia ? "Tersedia" : "Habis";
    const nilaiAsetItem: number = item.hargaSatuan * item.stok;
    console.log(
      `${nomor}. [${item.id}] ${item.jenis} | Grade ${item.grade} | Rp${item.hargaSatuan.toLocaleString("id-ID")} | Stok: ${item.stok} (${statusTeks}) | Aset: Rp${nilaiAsetItem.toLocaleString("id-ID")}`
    );
    nomor++;
  }

  console.log("-------------------------------------------------------");
  console.log(`Ditemukan ${hasilPencarian.length} varian kayu yang sesuai.`);
}

// =========================================================================
// BAGIAN 3: MODUL KALKULASI KASIR PENJUALAN (Oleh: Richy Natha)
// =========================================================================

// Fungsi helper untuk menghitung total bayar setelah diskon (diskon 10% jika pembelian >= 10 batang)
function hitungTotalTransaksi(hargaSatuan: number, jumlahBeli: number): {
  subtotal: number;
  diskon: number;
  totalAkhir: number;
} {
  const subtotal: number = hargaSatuan * jumlahBeli;
  const diskon: number = jumlahBeli >= 10 ? subtotal * 0.1 : 0;
  const totalAkhir: number = subtotal - diskon;
  return { subtotal, diskon, totalAkhir };
}

// Fungsi utama modul kasir penjualan kayu
function prosesTransaksiKasir(): void {
  console.log("\n--- TRANSAKSI KASIR PENJUALAN ---");
  tampilkanKatalogKayu(daftarKayu);

  const idBeli: string = readlineSync.question("\nMasukkan ID Kayu yang dibeli (contoh: KY-01): ");
  const kayuDipilih: Kayu | undefined = cariKayuById(idBeli);

  if (!kayuDipilih) {
    console.log(`[!] Transaksi dibatalkan: ID Kayu "${idBeli}" tidak ditemukan.`);
    return;
  }

  if (!kayuDipilih.tersedia || kayuDipilih.stok <= 0) {
    console.log(`[!] Transaksi dibatalkan: Stok ${kayuDipilih.jenis} sedang habis.`);
    return;
  }

  const jumlahInput: string = readlineSync.question(`Masukkan jumlah pembelian (${kayuDipilih.jenis}, sisa stok ${kayuDipilih.stok}): `);
  const jumlahBeli: number = Number(jumlahInput);

  if (isNaN(jumlahBeli) || jumlahBeli <= 0 || !Number.isInteger(jumlahBeli)) {
    console.log("[!] Transaksi dibatalkan: Jumlah pembelian harus berupa bilangan bulat positif.");
    return;
  }

  if (jumlahBeli > kayuDipilih.stok) {
    console.log(`[!] Transaksi dibatalkan: Stok tidak mencukupi (tersedia ${kayuDipilih.stok} batang).`);
    return;
  }

  // Hitung rincian pembayaran menggunakan fungsi kalkulasi kasir
  const rincian = hitungTotalTransaksi(kayuDipilih.hargaSatuan, jumlahBeli);

  console.log("\n--- RINCIAN PEMBAYARAN ---");
  console.log(`Item         : ${kayuDipilih.jenis} (Grade ${kayuDipilih.grade})`);
  console.log(`Jumlah Beli  : ${jumlahBeli} batang @ Rp${kayuDipilih.hargaSatuan.toLocaleString("id-ID")}`);
  console.log(`Subtotal     : Rp${rincian.subtotal.toLocaleString("id-ID")}`);
  console.log(`Diskon (10%) : Rp${rincian.diskon.toLocaleString("id-ID")}`);
  console.log(`Total Bayar  : Rp${rincian.totalAkhir.toLocaleString("id-ID")}`);

  const uangInput: string = readlineSync.question("Masukkan nominal uang pembayaran (Rp): ");
  const uangBayar: number = Number(uangInput);

  if (isNaN(uangBayar) || uangBayar < rincian.totalAkhir) {
    console.log("[!] Transaksi dibatalkan: Uang pembayaran tidak valid atau kurang.");
    return;
  }

  const kembalian: number = uangBayar - rincian.totalAkhir;

  // Perbarui stok inventaris secara otomatis setelah transaksi berhasil
  kayuDipilih.stok -= jumlahBeli;
  if (kayuDipilih.stok === 0) {
    kayuDipilih.tersedia = false;
  }

  console.log("\n=======================================================");
  console.log("              STRUK TRANSAKSI BERHASIL                 ");
  console.log("=======================================================");
  console.log(`Total Tagihan : Rp${rincian.totalAkhir.toLocaleString("id-ID")}`);
  console.log(`Uang Tunai    : Rp${uangBayar.toLocaleString("id-ID")}`);
  console.log(`Kembalian     : Rp${kembalian.toLocaleString("id-ID")}`);
  console.log(`Sisa Stok     : ${kayuDipilih.stok} batang`);
  console.log("=======================================================");
}

// =========================================================================
// BAGIAN 4: PERULANGAN MENU UTAMA (Oleh: Muhammad Faizin Akbar)
// =========================================================================

// Fungsi utama untuk menjalankan siklus perulangan menu aplikasi
function jalankanAplikasi(): void {
  let isRunning: boolean = true;

  while (isRunning) {
    tampilkanDaftarMenu();
    const pilihan: string = readlineSync.question("Pilih menu (0-7): ");

    switch (pilihan) {
      case "1":
        tambahKayuBaru();
        break;
      case "2":
        tampilkanKatalogKayu(daftarKayu);
        break;
      case "3":
        lihatDetailKayu();
        break;
      case "4":
        ubahDataKayu();
        break;
      case "5":
        hapusDataKayu();
        break;
      case "6":
        cariDanFilterKayu();
        break;
      case "7":
        prosesTransaksiKasir();
        break;
      case "0":
        console.log("\nTerima kasih telah menggunakan Sistem Inventaris & Kasir Toko Kayu.");
        isRunning = false;
        break;
      default:
        console.log("\n[!] Pilihan tidak valid. Silakan masukkan angka 0 sampai 7.");
        break;
    }
  }
}

// Memanggil fungsi utama untuk memulai eksekusi program
jalankanAplikasi();
