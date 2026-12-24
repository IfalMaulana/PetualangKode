# Petualang Kode

## Isi file
- app/src/main/assets/game_coding.html : halaman utama
- assets/game.css : warna, tampilan, animasi
- assets/soal.js : daftar soal
- assets/game.js : aturan permainan, timer, skor
- assets/efek.js : konfeti, kombo, getar, melodi
- assets/latar.js : latar bergerak dan tema level
- assets/musik.js : musik latar dan tombol on/off
- app/src/main/java/com/game/coding/MainActivity.java : pembuka game di Android
- app/src/main/AndroidManifest.xml : nama dan pengaturan aplikasi
- .github/workflows/buat-apk.yml : pembuat APK otomatis

## Cara A: Android Studio
1. Ekstrak ZIP, lalu Open folder GameCoding. Tunggu sinkronisasi (perlu internet; jika diminta versi Gradle, pilih 8.7).
2. Menu Build > Build APK(s).
3. Hasil: app/build/outputs/apk/debug/app-debug.apk

## Cara B: GitHub (tanpa instal apa pun)
1. Buat repository baru, unggah semua isi folder GameCoding.
   Folder .github sering tersembunyi. Jika tidak terunggah, pilih Add file > Create new file, beri nama .github/workflows/buat-apk.yml, lalu tempel isinya.
2. Buka tab Actions > Buat APK > Run workflow.
3. Setelah selesai, unduh PetualangKode-APK.

## Pasang di HP
Kirim APK, buka, lalu izinkan "Instal aplikasi tidak dikenal". Berlaku untuk Android 5.0 ke atas (bukan iPhone).
