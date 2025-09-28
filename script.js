let books = [
  {id:1, nama:"brandon", gender:"pria", umur:14, jumlahBuku:23, kategori:"romance", lamaPinjam:6, member:"yes", aktivitas:"membaca"},
  {id:2, nama:"malone", gender:"pria", umur:47, jumlahBuku:112, kategori:"sains", lamaPinjam:14, member:"yes", aktivitas:"kerja tugas"},
  {id:3, nama:"justin", gender:"pria", umur:23, jumlahBuku:2, kategori:"math", lamaPinjam:0, member:"no", aktivitas:"kerja tugas"},
  {id:4, nama:"bad", gender:"pria", umur:55, jumlahBuku:155, kategori:"fantasy", lamaPinjam:34, member:"yes", aktivitas:"membaca"},
  {id:5, nama:"vernon", gender:"pria", umur:44, jumlahBuku:44, kategori:"edukasi", lamaPinjam:0, member:"no", aktivitas:"membaca"},
  {id:6, nama:"mingyu", gender:"pria", umur:78, jumlahBuku:34, kategori:"cerita rakyat", lamaPinjam:8, member:"yes", aktivitas:"membaca"},
  {id:7, nama:"lisa", gender:"wanita", umur:66, jumlahBuku:34, kategori:"romance", lamaPinjam:12, member:"yes", aktivitas:"membaca"},
  {id:8, nama:"kai", gender:"pria", umur:3, jumlahBuku:0, kategori:"sains", lamaPinjam:0, member:"no", aktivitas:"kerja tugas"},
  {id:9, nama:"taehyung", gender:"pria", umur:33, jumlahBuku:22, kategori:"edukasi", lamaPinjam:1, member:"yes", aktivitas:"membaca"},
  {id:10, nama:"jennie", gender:"wanita", umur:66, jumlahBuku:44, kategori:"fantasy", lamaPinjam:23, member:"yes", aktivitas:"membaca"},
  {id:11, nama:"jungkook", gender:"pria", umur:45, jumlahBuku:45, kategori:"math", lamaPinjam:4, member:"yes", aktivitas:"kerjatugas"},
  {id:12, nama:"stella", gender:"wanita", umur:16, jumlahBuku:0, kategori:"romance", lamaPinjam:0, member:"no", aktivitas:"membaca"},
  {id:13, nama:"flora", gender:"wanita", umur:88, jumlahBuku:122, kategori:"edukasi", lamaPinjam:0, member:"no", aktivitas:"membaca"},
  {id:14, nama:"bloom", gender:"wanita", umur:102, jumlahBuku:144, kategori:"fantasy", lamaPinjam:45, member:"yes", aktivitas:"membaca"},
  {id:15, nama:"tecna", gender:"wanita", umur:8, jumlahBuku:3, kategori:"sains", lamaPinjam:0, member:"no", aktivitas:"kerja tugas"},
  {id:16, nama:"layla", gender:"wanita", umur:73, jumlahBuku:33, kategori:"romance", lamaPinjam:23, member:"yes", aktivitas:"membaca"},
  {id:17, nama:"musa", gender:"wanita", umur:44, jumlahBuku:0, kategori:"cerita rakyat", lamaPinjam:7, member:"yes", aktivitas:"membaca"},
  {id:18, nama:"roxy", gender:"wanita", umur:33, jumlahBuku:56, kategori:"edukasi", lamaPinjam:1, member:"yes", aktivitas:"membaca"},
  {id:19, nama:"jisoo", gender:"wanita", umur:23, jumlahBuku:0, kategori:"math", lamaPinjam:23, member:"yes", aktivitas:"kerja tugas"},
  {id:20, nama:"rose", gender:"wanita", umur:44, jumlahBuku:44, kategori:"romace", lamaPinjam:3, member:"yes", aktivitas:"membaca"},
  {id:21, nama:"abel", gender:"pria", umur:45, jumlahBuku:23, kategori:"fantasy", lamaPinjam:9, member:"yes", aktivitas:"membaca"},
  {id:22, nama:"lily", gender:"wanita", umur:22, jumlahBuku:78, kategori:"edukasi", lamaPinjam:44, member:"yes", aktivitas:"kerja tugas"},
  {id:23, nama:"ariana", gender:"wanita", umur:56, jumlahBuku:99, kategori:"cerita rakyat", lamaPinjam:1, member:"yes", aktivitas:"membaca"},
  {id:24, nama:"billie", gender:"wanita", umur:22, jumlahBuku:2, kategori:"math", lamaPinjam:2, member:"yes", aktivitas:"tidur"},
  {id:25, nama:"taylor", gender:"wanita", umur:56, jumlahBuku:77, kategori:"fantasy", lamaPinjam:9, member:"yes", aktivitas:"membaca"},
  {id:26, nama:"sabrina", gender:"wanita", umur:73, jumlahBuku:12, kategori:"edukasi", lamaPinjam:5, member:"yes", aktivitas:"kerja tugas"},
  {id:27, nama:"sakura", gender:"wanita", umur:23, jumlahBuku:122, kategori:"sains", lamaPinjam:0, member:"no", aktivitas:"belajar"},
  {id:28, nama:"beyonce", gender:"wanita", umur:3, jumlahBuku:56, kategori:"comedi", lamaPinjam:33, member:"yes", aktivitas:"tidur"},
  {id:29, nama:"adelle", gender:"wanita", umur:1, jumlahBuku:1, kategori:"cerita rakyat", lamaPinjam:1, member:"yes", aktivitas:"membaca"},
  {id:30, nama:"offset", gender:"pria", umur:34, jumlahBuku:56, kategori:"fantasy", lamaPinjam:2, member:"yes", aktivitas:"membaca"},
  {id:31, nama:"cardi", gender:"wanita", umur:22, jumlahBuku:78, kategori:"edukasi", lamaPinjam:44, member:"yes", aktivitas:"kerja tugas"},
  {id:32, nama:"nicky", gender:"wanita", umur:22, jumlahBuku:78, kategori:"fantasy", lamaPinjam:2, member:"yes", aktivitas:"membaca"},
  {id:33, nama:"doja", gender:"wanita", umur:67, jumlahBuku:3, kategori:"math", lamaPinjam:0, member:"yes", aktivitas:"belajar"},
  {id:34, nama:"selena", gender:"wanita", umur:98, jumlahBuku:30, kategori:"edukasi", lamaPinjam:9, member:"yes", aktivitas:"membaca"},
  {id:35, nama:"gaga", gender:"wanita", umur:40, jumlahBuku:20, kategori:"fantasy", lamaPinjam:0, member:"no", aktivitas:"membaca"},
  {id:36, nama:"yuna", gender:"wanita", umur:8, jumlahBuku:12, kategori:"math", lamaPinjam:12, member:"yes", aktivitas:"belajar"},
  {id:37, nama:"wony", gender:"wanita", umur:11, jumlahBuku:10, kategori:"cerita rakyat", lamaPinjam:0, member:"no", aktivitas:"membaca"},
  {id:38, nama:"yujin", gender:"wanita", umur:22, jumlahBuku:7, kategori:"comedi", lamaPinjam:2, member:"yes", aktivitas:"membaca"},
  {id:39, nama:"ruka", gender:"wanita", umur:12, jumlahBuku:19, kategori:"sains", lamaPinjam:1, member:"yes", aktivitas:"belajar"},
  {id:40, nama:"minji", gender:"wanita", umur:22, jumlahBuku:78, kategori:"edukasi", lamaPinjam:44, member:"yes", aktivitas:"kerja tugas"},
  {id:41, nama:"melanie", gender:"wanita", umur:50, jumlahBuku:55, kategori:"romance", lamaPinjam:2, member:"yes", aktivitas:"membaca"},
  {id:42, nama:"karina", gender:"wanita", umur:122, jumlahBuku:45, kategori:"sains", lamaPinjam:4, member:"yes", aktivitas:"kerja kelompok"},
  {id:43, nama:"giselle", gender:"wanita", umur:23, jumlahBuku:0, kategori:"math", lamaPinjam:2, member:"yes", aktivitas:"kerja kelompok"},
  {id:44, nama:"winter", gender:"wanita", umur:66, jumlahBuku:34, kategori:"romance", lamaPinjam:12, member:"yes", aktivitas:"membaca"},
  {id:45, nama:"ningning", gender:"wanita", umur:16, jumlahBuku:0, kategori:"romance", lamaPinjam:0, member:"no", aktivitas:"membaca"},
  {id:46, nama:"yeji", gender:"wanita", umur:16, jumlahBuku:0, kategori:"romance", lamaPinjam:0, member:"no", aktivitas:"membaca"},
  {id:47, nama:"cimoy", gender:"wanita", umur:66, jumlahBuku:34, kategori:"romance", lamaPinjam:12, member:"yes", aktivitas:"membaca"},
  {id:48, nama:"sam", gender:"pria", umur:2, jumlahBuku:24, kategori:"romance", lamaPinjam:2, member:"yes", aktivitas:"tidur"},
  {id:49, nama:"jake", gender:"pria", umur:45, jumlahBuku:90, kategori:"comedi", lamaPinjam:2, member:"yes", aktivitas:"membaca"},
  {id:50, nama:"jimin", gender:"pria", umur:22, jumlahBuku:0, kategori:"sains", lamaPinjam:0, member:"no", aktivitas:"belajar"},
  {id:51, nama:"jin", gender:"pria", umur:10, jumlahBuku:5, kategori:"cerita rakyat", lamaPinjam:0, member:"no", aktivitas:"membaca"},
  {id:52, nama:"oxy", gender:"pria", umur:45, jumlahBuku:45, kategori:"math", lamaPinjam:4, member:"yes", aktivitas:"kerjatugas"},
  {id:53, nama:"ryo", gender:"pria", umur:2, jumlahBuku:1, kategori:"edukasi", lamaPinjam:2, member:"yes", aktivitas:"belajar"},
  {id:54, nama:"alex", gender:"pria", umur:44, jumlahBuku:0, kategori:"romance", lamaPinjam:0, member:"no", aktivitas:"membaca"},
  {id:55, nama:"kahirul", gender:"pria", umur:23, jumlahBuku:2, kategori:"fantasy", lamaPinjam:2, member:"yes", aktivitas:"tidur"},
  {id:56, nama:"ade", gender:"pria", umur:4, jumlahBuku:90, kategori:"math", lamaPinjam:90, member:"yes", aktivitas:"belajar"},
  {id:57, nama:"dirga", gender:"pria", umur:45, jumlahBuku:0, kategori:"math", lamaPinjam:4, member:"yes", aktivitas:"kerjatugas"},
  {id:58, nama:"alfin", gender:"pria", umur:1, jumlahBuku:0, kategori:"sains", lamaPinjam:0, member:"no", aktivitas:"membaca"},
  {id:59, nama:"michael", gender:"pria", umur:16, jumlahBuku:35, kategori:"romance", lamaPinjam:3, member:"yes", aktivitas:"membaca"},
  {id:60, nama:"dinda", gender:"wanita", umur:73, jumlahBuku:33, kategori:"romance", lamaPinjam:23, member:"yes", aktivitas:"membaca"},
  {id:61, nama:"dinar", gender:"wanita", umur:22, jumlahBuku:78, kategori:"edukasi", lamaPinjam:44, member:"yes", aktivitas:"kerja tugas"},
  {id:62, nama:"evei", gender:"wanita", umur:66, jumlahBuku:34, kategori:"romance", lamaPinjam:12, member:"yes", aktivitas:"membaca"},
  {id:63, nama:"lana", gender:"wanita", umur:111, jumlahBuku:5, kategori:"comedi", lamaPinjam:0, member:"no", aktivitas:"tidur"},
  {id:64, nama:"sza", gender:"wanita", umur:73, jumlahBuku:33, kategori:"romance", lamaPinjam:23, member:"yes", aktivitas:"membaca"},
  {id:65, nama:"madison", gender:"wanita", umur:90, jumlahBuku:90, kategori:"edukasi", lamaPinjam:0, member:"no", aktivitas:"belajar"},
  {id:66, nama:"natty", gender:"wanita", umur:32, jumlahBuku:62, kategori:"cerita rakyat", lamaPinjam:1, member:"yes", aktivitas:"membaca"},
  {id:67, nama:"belle", gender:"wanita", umur:11, jumlahBuku:34, kategori:"sains", lamaPinjam:0, member:"no", aktivitas:"belajar"},
  {id:68, nama:"zico", gender:"pria", umur:45, jumlahBuku:45, kategori:"math", lamaPinjam:4, member:"yes", aktivitas:"kerjatugas"},
  {id:69, nama:"tyla", gender:"wanita", umur:0, jumlahBuku:0, kategori:"cerita rakyat", lamaPinjam:0, member:"no", aktivitas:"membaca"}
];


// Render tabel
function renderTable(filter = "") {
  const tbody = document.querySelector("#dataTable tbody");
  tbody.innerHTML = "";

  books
    .filter(b => Object.values(b).some(v => String(v).toLowerCase().includes(filter.toLowerCase())))
    .forEach((b, i) => {
      const tr = document.createElement("tr");
      Object.values(b).forEach(val => {
        const td = document.createElement("td");
        td.textContent = val;
        tr.appendChild(td);
      });
      const tdAksi = document.createElement("td");
      tdAksi.innerHTML = `
        <button onclick="editBook(${i})">Edit</button>
        <button onclick="deleteBook(${i})">Hapus</button>`;
      tr.appendChild(tdAksi);
      tbody.appendChild(tr);
    });
}

// Tambah/Edit data
document.getElementById("bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const idx = document.getElementById("rowIndex").value;

  const newBook = {
    id: idx === "" ? books.length + 1 : books[idx].id,
    nama: document.getElementById("nama").value,
    gender: document.getElementById("gender").value,
    umur: parseInt(document.getElementById("umur").value),
    jumlahBuku: parseInt(document.getElementById("jumlahBuku").value),
    kategori: document.getElementById("kategori").value,
    lamaPinjam: parseInt(document.getElementById("lamaPinjam").value),
    member: document.getElementById("member").value,
    aktivitas: document.getElementById("aktivitas").value
  };

  if (idx === "") {
    books.push(newBook);
  } else {
    books[idx] = newBook;
    document.getElementById("formTitle").textContent = "Tambah Data";
  }

  renderTable();
  e.target.reset();
  document.getElementById("rowIndex").value = "";
});

// Edit data
function editBook(i) {
  const b = books[i];
  document.getElementById("nama").value = b.nama;
  document.getElementById("gender").value = b.gender;
  document.getElementById("umur").value = b.umur;
  document.getElementById("jumlahBuku").value = b.jumlahBuku;
  document.getElementById("kategori").value = b.kategori;
  document.getElementById("lamaPinjam").value = b.lamaPinjam;
  document.getElementById("member").value = b.member;
  document.getElementById("aktivitas").value = b.aktivitas;
  document.getElementById("rowIndex").value = i;
  document.getElementById("formTitle").textContent = "Edit Data";
}

// Hapus data
function deleteBook(i) {
  if (confirm("Yakin hapus data ini?")) {
    books.splice(i, 1);
    renderTable();
  }
}

// Jalankan awal
renderTable();