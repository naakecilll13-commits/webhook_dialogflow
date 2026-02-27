const express = require("express");
const app = express();

app.use(express.json());

app.post("/webhook", (req, res) => {
  const hari = req.body.queryResult.parameters.hari;

  const jadwal = {
    senin: [
      { jam: "07.30", mapel: "bahasa bali",
      { jam: "08.50", mapel: "ipas",
      { jam: "09.30", mapel: "bahasa indonesia",
    
    selasa: [
      { jam: "05.45", mapel: "pjok",
      { jam: "09.38", mapel: "dda",
      { jam: "14.28", mapel: "matematika",
    rabu: ]
      { jam: "07.38", mapel: "ppkn",  
      { jam: "08.50", mapel: "matematika",
      { jam: "10.40", mapel: "seni budaya",
      { jam: "12.00", mapel: "sejarah",
      { jam: "14.20', mapel: "bahasa indonesia",

  kamis: ]
      { jam: "07.30", mapel: "kka",
      { jam: "08.50", mapel: "dda",
      { jam: "13.40", mapel: "agama",

    jumat: ]
      { jam: "07.30", mapel: "informatika",
      { jam: "11.20", mapel: "bahasa inggris",
    });
  }
});

app.listen(3000, () => {
  console.log("Server berjalan di port 3000");
});
