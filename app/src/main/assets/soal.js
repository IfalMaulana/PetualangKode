const L=[["Pemula",[
["p","Kepanjangan CPU adalah…","","Central Processing Unit","CPU adalah otak komputer.",["Central Processing Unit","Computer Personal Unit","Central Program Utility"]],
["p","Tebak output","print(2 + 3 * 2)","8","Perkalian dikerjakan lebih dulu.",["10","8","7"]],
["i","Lengkapi kode agar tampil Halo","_____(\"Halo\")","print","print() menampilkan teks di Python.","Berarti “cetak” dalam bahasa Inggris"],
["i","Teka-teki acak huruf: tempat menyimpan nilai","B A L E I R A V","variabel","Variabel menyimpan data.","Diawali huruf V"],
["u","Susun algoritma membuat teh","","Ambil gelas kosong|Masukkan teh celup ke gelas|Tuang air panas ke teh|Minum teh","Algoritma adalah langkah yang berurutan.","Mulai dari gelas"]]],
["Menengah",[
["p","Temukan baris yang salah","1: x = 5\n2: if x > 3\n3:     print(x)","Baris 2","if harus diakhiri titik dua (:).",["Baris 1","Baris 2","Baris 3"]],
["i","Tebak output","for i in range(3):\n    print(i, end=\"\")","012","range(3) menghasilkan 0, 1, 2.","Hitungan mulai dari 0"],
["i","Ubah biner ke desimal","1010","10","8 + 2 = 10.","Nilai posisi: 8 4 2 1"],
["u","Susun program luas persegi panjang","","p = 4|l = p - 1|luas = p * l|print(luas)","Variabel dibuat sebelum dipakai; l dihitung dari p, jadi p harus lebih dulu.","Urutan: panjang, lebar, hitung, tampil"],
["p","Teka-teki: aku punya kepala dan ekor, dan datang pertama keluar pertama. Siapakah aku?","","Queue","Queue (antrean) bersifat FIFO.",["Stack","Queue","Tree"]]]],
["Mahir",[
["p","Kompleksitas pencarian biner","","O(log n)","Data dibagi dua di setiap langkah.",["O(n)","O(log n)","O(n²)"]],
["i","Tebak output","def f(n):\n    if n <= 1: return 1\n    return n * f(n-1)\nprint(f(4))","24","Rekursi: 4×3×2×1.","Faktorial"],
["p","Perintah SQL untuk mengambil data","","SELECT","SELECT membaca data dari tabel.",["GET","SELECT","FETCHALL"]],
["i","Sandi Caesar: geser tiap huruf mundur 1","LPEF","kode","L→K, P→O, E→D, F→E.","Huruf pertama K"],
["u","Susun pencarian nilai terbesar","a = [3, 9, 5]","maks = a[0]|for x in a:|    if x > maks:|        maks = x|print(maks)","Bandingkan setiap elemen dengan maks.","Tentukan nilai awal dulu"]]]];

// Soal 6-10 level Pemula
L[0][1].push(
["p","Alat untuk mengetik huruf adalah…","","Keyboard","Keyboard adalah perangkat masukan.",["Keyboard","Monitor","Speaker"]],
["p","Tag HTML untuk judul terbesar","","h1","h1 adalah judul tingkat pertama.",["p","h1","h6"]],
["i","Tebak output","print(10 - 4)","6","10 dikurangi 4 adalah 6.","Pengurangan biasa"],
["p","Tebak output","print(\"2\" + \"3\")","23","Teks digabung, bukan dijumlahkan.",["5","23","Error"]],
["i","Acak huruf: kesalahan dalam program","G U B","bug","Mencari dan memperbaikinya disebut debugging.","Diawali huruf B"]);

// Soal 6-10 level Menengah
L[1][1].push(
["i","Tebak output","print(17 % 5)","2","% menghasilkan sisa bagi.","Sisa bagi 17 oleh 5"],
["i","Tebak output","print(len(\"coding\"))","6","len() menghitung jumlah karakter.","Hitung hurufnya"],
["p","Tebak output","a = [10, 20, 30]\nprint(a[1])","20","Indeks list mulai dari 0.",["10","20","30"]],
["p","Protokol web yang terenkripsi adalah…","","HTTPS","Huruf S berarti Secure.",["FTP","HTTPS","SMTP"]],
["u","Susun program rata-rata","","a = 80|b = a + 10|rata = (a + b) / 2|print(rata)","Variabel harus dibuat sebelum dipakai.","Mulai dari a"]);

// Soal 6-10 level Mahir
L[2][1].push(
["p","Struktur data dengan prinsip LIFO","","Stack","Yang terakhir masuk, pertama keluar.",["Stack","Queue","Array"]],
["i","Ubah biner ke desimal","11111","31","16+8+4+2+1 = 31.","Jumlahkan 16 8 4 2 1"],
["p","Tebak output","print([x*x for x in range(4) if x % 2 == 0])","[0, 4]","Hanya 0 dan 2 yang genap, lalu dikuadratkan.",["[0, 4]","[4, 16]","[0, 1, 4, 9]"]],
["p","Perintah SQL untuk menghapus baris data","","DELETE","DELETE menghapus baris, DROP menghapus tabel.",["DELETE","DROP","REMOVE"]],
["i","Tebak output","x = 1\nfor i in range(5):\n    x *= 2\nprint(x)","32","x digandakan 5 kali.","2 pangkat 5"]);
