// Soal 1

const nilai = 56;

if (nilai >= 80) {
    console.log ("Nilai A")
} else if (nilai >= 70) {
    console.log ("Nilai B")
} else if (nilai >= 55) {
    console.log ("Nilai C")
} else {
    console.log ("Nilai D")
}

// Soal 2

const angka1 = 15;
const angka2 = 3;
const operator = "*";

switch (operator) {
    case "+":
        console.log (angka1 + angka2);
        break;
    
    case "-":
        console.log (angka1 - angka2);
        break;

    case "*":
        console.log (angka1 * angka2);
        break;
}

// Soal 3

for (let i = 0; i < 20; i += 2) {
    console.log ("Perulangan Genap " + i);
}

// Soal 4 

let sisaStok = 10;

while (sisaStok > 0) {
    console.log ("Sisa: " + sisaStok);
    sisaStok--;
}

console.log ("Selesai!");