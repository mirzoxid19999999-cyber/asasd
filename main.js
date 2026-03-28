// 1. Berilgan boshlang'ich array
let sonlar = [2, 4, 9, 10, 45, 67, 8, 90];

// 2. Juft sonlarni yig'ish uchun bo'sh array yaratamiz
let juftSonlar = [];

// 3. For sikli yordamida har bir elementni tekshiramiz
for (let i = 0; i < sonlar.length; i++) {
    // Agar sonni 2 ga bo'lgandagi qoldiq 0 bo'lsa
    if (sonlar[i] % 2 === 0) {
        juftSonlar.push(sonlar[i]); // Uni yangi arrayga qo'shamiz
    }
}

// 4. Natijani konsolga chiqaramiz
console.log("Asl array:", sonlar);
console.log("Juft sonlar arrayi:", juftSonlar);