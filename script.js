
$(document).ready(function () {

    console.log("jQuery muvaffaqiyatli ulandi!");

    // 1. AVTOMOBILLAR
    let avtomobillar = {
        cobalt: {
            nom: "Chevrolet Cobalt",
            narx: 250000
        },

        gentra: {
            nom: "Chevrolet Gentra",
            narx: 350000
        },

        malibu: {
            nom: "Chevrolet Malibu",
            narx: 500000
        }
    };

    let tanlanganAvto = null;
    let buyurtmalar = [];

    // Takroriy buyurtma yuborilishining oldini olish
    let buyurtmaYuborilmoqda = false;


    // 2. TUNGI REJIM
    $("#rejim-tugmasi").click(function () {

        $("body").toggleClass("dark-mode");

        if ($("body").hasClass("dark-mode")) {

            $(this).text("Kunduzgi rejim");

        } else {

            $(this).text("Tungi rejim");

        }

    });


    // 3. AVTOMOBIL TANLASH
    $(".rent-button").click(function () {

        let kod = $(this).data("car");

        tanlanganAvto = avtomobillar[kod];

        if (!tanlanganAvto) {

            $("#tanlangan-avto").text(
                "Avtomobil topilmadi!"
            );

            return;
        }

        $("#tanlangan-avto").text(
            "Tanlangan avtomobil: " + tanlanganAvto.nom
        );

        hisoblash();

        $("#ijara")[0].scrollIntoView({
            behavior: "smooth"
        });

    });


    // 4. IJARA NARXINI HISOBLASH
    function hisoblash() {

        let kun = Number($("#ijara-kunlari").val());

        if (!tanlanganAvto) {

            $("#hisob-natija").text(
                "Avval avtomobil tanlang!"
            );

            return;
        }

        if (!Number.isInteger(kun) || kun < 1 || kun > 31) {

            $("#hisob-natija").text(
                "Kun soni 1 dan 31 gacha bo'lishi kerak!"
            );

            return;
        }

        let jami = tanlanganAvto.narx * kun;

        $("#hisob-natija").text(
            "Umumiy narx: " +
            jami.toLocaleString("uz-UZ") +
            " so'm"
        );

    }


    // Kun o'zgarganda hisoblash
    $("#ijara-kunlari").on("input", function () {

        hisoblash();

    });


    // 5. BUYURTMA YUBORISH
    $("#buyurtma-forma").submit(function (event) {

        event.preventDefault();

        // Agar buyurtma yuborilayotgan bo'lsa, qayta yubormaydi
        if (buyurtmaYuborilmoqda) {

            return;

        }

        if (!tanlanganAvto) {

            $("#xabar").text(
                "Avval avtomobil tanlang!"
            );

            return;
        }

        let ism = $("#ism").val().trim();

        let telefon = $("#telefon").val().trim();

        let kun = Number($("#ijara-kunlari").val());


        // Ma'lumotlarni tekshirish
        if (!ism || !telefon) {

            $("#xabar").text(
                "Barcha maydonlarni to'ldiring!"
            );

            return;
        }

        if (!Number.isInteger(kun) || kun < 1 || kun > 31) {

            $("#xabar").text(
                "Kun sonini 1 dan 31 gacha kiriting!"
            );

            return;
        }


        // Buyurtma ma'lumotlari
        let buyurtma = {

            ism: ism,

            telefon: telefon,

            avtomobil: tanlanganAvto.nom,

            kun: kun,

            narx: tanlanganAvto.narx * kun

        };


        // 6. AJAX ORQALI SERVERGA YUBORISH

        buyurtmaYuborilmoqda = true;

        $("#xabar").text(
            "Buyurtma yuborilmoqda..."
        );

        let yuborishTugmasi =
            $("#buyurtma-forma button[type='submit']");

        yuborishTugmasi.prop("disabled", true);


        $.ajax({

            url: "http://localhost:3000/buyurtmalar",

            method: "POST",

            contentType: "application/json",

            dataType: "json",

            data: JSON.stringify(buyurtma),


            // Muvaffaqiyatli yuborilganda
            success: function (javob) {

                $("#xabar").text(
                    javob.xabar ||
                    "Buyurtma muvaffaqiyatli saqlandi!"
                );

                // Formani tozalash
                $("#buyurtma-forma")[0].reset();

                // Serverdan yangilangan buyurtmalarni olish
                buyurtmalarniOlish();

                // Tanlangan avtomobilni saqlab qolish
                $("#tanlangan-avto").text(
                    "Tanlangan avtomobil: " + tanlanganAvto.nom
                );

                // Narxni qayta ko'rsatish
                hisoblash();

            },


            // Xatolik yuz berganda
            error: function (xhr) {

                $("#xabar").text(
                    "Server bilan aloqa o'rnatilmadi!"
                );

                console.log(
                    "AJAX xatosi:",
                    xhr
                );

            },


            // So'rov tugaganda
            complete: function () {

                buyurtmaYuborilmoqda = false;

                yuborishTugmasi.prop("disabled", false);

            }

        });

    });


    // 7. JADVALNI YANGILASH
    function jadvalniYangilash() {

        $("#royxat").empty();

        $.each(buyurtmalar, function (index, buyurtma) {

            let qator = $("<tr>");

            $("<td>")
                .text(index + 1)
                .appendTo(qator);

            $("<td>")
                .text(buyurtma.ism)
                .appendTo(qator);

            $("<td>")
                .text(buyurtma.telefon)
                .appendTo(qator);

            $("<td>")
                .text(buyurtma.avtomobil)
                .appendTo(qator);

            $("<td>")
                .text(buyurtma.kun)
                .appendTo(qator);

            $("<td>")
                .text(
                    Number(buyurtma.narx).toLocaleString("uz-UZ") +
                    " so'm"
                )
                .appendTo(qator);

            $("#royxat").append(qator);

        });

    }


    // 8. SERVERDAN BUYURTMALARNI OLISH
    function buyurtmalarniOlish() {

        $.ajax({

            url: "http://localhost:3000/buyurtmalar",

            method: "GET",

            dataType: "json",

            success: function (javob) {

                buyurtmalar = javob;

                jadvalniYangilash();

                console.log(
                    "Buyurtmalar serverdan olindi!"
                );

            },

            error: function (xhr) {

                console.log(
                    "Serverdan buyurtmalarni olishda xatolik!",
                    xhr
                );

            }

        });

    }


    // 9. SAHIFA OCHILGANDA BUYURTMALARNI YUKLASH
    buyurtmalarniOlish();


});
