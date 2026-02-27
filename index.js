const express = require("express");
const app = express();

app.use(express.json());

app.post("/webhook", (req, res) => {
  const hari = req.body.queryResult.parameters.hari;

  const jadwal = {
    senin: [
      { jam: "07.30", mapel: "Matematika" },
      { jam: "08.50", mapel: "PPKN" },
      { jam: "09.30", mapel: "Bahasa Bali" }
    ],
    selasa: [
      { jam: "07.30", mapel: "IPA" },
      { jam: "08.50", mapel: "IPS" }
    ]
  };

  if (jadwal[hari]) {
    let responseText = `Jadwal hari ${hari}:\n`;
    jadwal[hari].forEach(item => {
      responseText += `${item.jam} - ${item.mapel}\n`;
    });

    res.json({
      fulfillmentText: responseText
    });
  } else {
    res.json({
      fulfillmentText: `Maaf, jadwal untuk hari ${hari} tidak ditemukan`
    });
  }
});

app.listen(3000, () => {
  console.log("Server berjalan di port 3000");
});
