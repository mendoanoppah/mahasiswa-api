import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json()); // parse json agar body bs dibca dn tidk undefined

const mahasiswa = [
  { nim: "0000001", nama: "Jhon Doer" },
  { nim: "0000002", nama: "Sam Aleman" },
  { nim: "0000003", nama: "Dadang Zuckibrik" },
  { nim: "0000004", nama: "Ucup Musk" },
  { nim: "0000005", nama: "Dudung" },
  { nim: "0000006", nama: "Eman" },
  { nim: "0000007", nama: "Jajang" },
  { nim: "0000008", nama: "Sule" },
  { nim: "0000009", nama: "Idris" },
  { nim: "0000010", nama: "Amin" },
  { nim: "0000011", nama: "Azis" },
  { nim: "0000012", nama: "Ujang" },
  { nim: "0000013", nama: "Otong" },
  { nim: "0000014", nama: "Hendi" },
  { nim: "0000015", nama: "Herman" },
  { nim: "0000016", nama: "Samsul" },
  { nim: "0000017", nama: "Joni" },
  { nim: "0000018", nama: "Anton" },
  { nim: "0000019", nama: "Budi" },
  { nim: "0000020", nama: "Caca" },
];

app.get("/mahasiswa", (req, res) => {
  res.status(200).json({ mahasiswa });
});

app.post("/mahasiswa", (req, res) => {
  const { nim, nama } = req.body;
  // console.log(body);

  // validasi klo ada field yg kosong
  if (!nim || !nama) return res.json({ message: "nim dan nama harus diisi" });

  // validasi klo nim udh ada
  const cekNimSama = mahasiswa.find((mhs) => mhs.nim === nim);
  if (cekNimSama) return res.json({ message: "nim sudah terdaftar" });

  // passed
  mahasiswa.push({ nim, nama });
  return res.status(201).json({
    data: { nim, nama },
    message: "data mahasiswa berhasil ditambahkan",
  });
});

app.delete("/mahasiswa/:nim", (req, res) => {
  const { nim } = req.params;

  const indexNim = mahasiswa.findIndex((mhs) => mhs.nim === nim);
  if (indexNim === -1) return res.json({ message: "nim tidak ditemukan" }); // -1 g ada

  mahasiswa.splice(indexNim, 1);
  return res.json({ message: "data mahasiswa berhasil dihapus" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
