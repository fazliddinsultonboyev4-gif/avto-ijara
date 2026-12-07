
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Buyurtmalarni vaqtincha saqlash
let buyurtmalar = [];

// Serverni tekshirish
app.get("/", (req, res) => {
    res.send("Avto Ijara serveri ishlayapti!");
});

// Yangi buyurtma qabul qilish
app.post("/buyurtmalar", (req, res) => {

    let buyurtma = req.body;

    if (
        !buyurtma.ism ||
        !buyurtma.telefon ||
        !buyurtma.avtomobil ||
        !buyurtma.kun ||
        !buyurtma.narx
    ) {
        return res.status(400).json({
            xabar: "Buyurtma ma'lumotlari to'liq emas!"
        });
    }

    buyurtmalar.push(buyurtma);

    console.log("Yangi buyurtma:", buyurtma);

    res.json({
        xabar: "Buyurtma muvaffaqiyatli saqlandi!"
    });

});

// Barcha buyurtmalarni olish
app.get("/buyurtmalar", (req, res) => {
    res.json(buyurtmalar);
});

// Serverni ishga tushirish
app.listen(3000, () => {
    console.log("Server 3000-portda ishlayapti!");
});
