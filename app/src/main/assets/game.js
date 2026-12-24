
// Format: [jenis, pertanyaan, kode, jawaban, penjelasan, pilihan/petunjuk]
// jenis: p=pilihan ganda, i=isian, u=urutkan (baris ditulis dalam urutan benar)
const $=h=>m.innerHTML=h, B=(t,f,c="")=>`<button class="${c}" onclick="${f}">${t}</button>`, esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const get=(k,d)=>{try{return JSON.parse(localStorage[k])}catch(e){return d}}, set=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}};
let lv,no,skor,benar,nyawaBantu,waktu,T,pilih,acak,ac,suara=true;
const shuf=a=>[...a].sort(()=>Math.random()-.5);
function bunyi(f){if(!suara)return;try{ac=ac||new AudioContext();let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.1;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.2)}catch(e){}}
function menu(){clearInterval(T);$(`<h1>Petualang Kode</h1><p>Belajar coding lewat teka-teki.</p>`+B("Main","level()","u")+B("Petunjuk","bantu()")+B("Peringkat","rank()")+B("Efek suara: "+(suara?"nyala":"mati"),"suara=!suara;menu()"))}
function bantu(){$(`<h1>Petunjuk</h1><ul><li>Pilih level. Level berikutnya terbuka jika benar minimal 6 dari 10.</li><li>Ada pilihan ganda, isian, dan susun baris (ketuk sesuai urutan).</li><li>Waktu 60 detik per soal.</li><li>Benar: 10 poin + bonus waktu.</li><li>Bantuan tersedia 3 kali per level, biayanya 5 poin.</li></ul>`+B("Kembali","menu()"))}
function level(){let o=get("buka",0);$("<h1>Pilih level</h1>"+L.map((l,i)=>`<button ${i>o?"disabled":""} onclick="mulai(${i})">${l[0]}${i>o?" (terkunci)":""}</button>`).join("")+B("Kembali","menu()"))}
function mulai(i){lv=i;no=skor=benar=0;nyawaBantu=3;soal()}
function soal(){let q=L[lv][1][no];pilih=[];acak=q[0]=="u"?shuf(q[3].split("|")):q[0]=="p"?shuf(q[5]):[];
if(q[0]=="u"&&acak.join("|")==q[3])acak.reverse();waktu=60;gambar();clearInterval(T);T=setInterval(()=>{waktu--;t.textContent=waktu;if(!waktu)cek(null)},1000)}
function gambar(){let q=L[lv][1][no],h=`<p>${L[lv][0]}, soal ${no+1}/10. Skor ${skor}. Sisa <b id="t">${waktu}</b> detik</p><h2>${q[1]}</h2>`+(q[2]?`<pre>${esc(q[2])}</pre>`:"");
if(q[0]=="p")h+=acak.map((a,i)=>B(a,`cek(acak[${i}])`)).join("");
if(q[0]=="i")h+=`<input id="j" placeholder="Ketik jawaban" autocomplete="off" autocapitalize="off">`+B("Jawab","cek(j.value)","u");
if(q[0]=="u")h+=`<pre>${esc(pilih.map(i=>acak[i]).join("\n"))||"Ketuk baris sesuai urutan"}</pre>`+acak.map((a,i)=>pilih.includes(i)?"":B(esc(a).replace(/ /g,"&nbsp;"),`pilih.push(${i});gambar()`)).join("")+B("Ulangi susunan","pilih=[];gambar()")+B("Jawab","cek(pilih.map(i=>acak[i]).join('|'))","u");
$(h+`<div id="h"></div>`+B(`Bantuan (${nyawaBantu})`,"tolong(this)")+B("Menu utama","menu()"))}
function tolong(b){let q=L[lv][1][no];if(!nyawaBantu||b.disabled)return;nyawaBantu--;skor=Math.max(0,skor-5);b.disabled=true;
h.textContent="Petunjuk: "+(q[0]=="p"?"salah satu yang keliru adalah "+q[5].find(a=>a!=q[3]):q[5])}
function cek(j){clearInterval(T);let q=L[lv][1][no],ok=j!==null&&(q[0]=="i"?j.trim().toLowerCase()==q[3]:j==q[3]);
if(ok){benar++;skor+=10+Math.floor(waktu/10)}bunyi(ok?880:180);
$(`<button class="${ok?"b":"s"}">${ok?"Benar!":j===null?"Waktu habis":"Belum tepat"}</button>`+(ok?"":`<p>Jawaban:</p><pre>${esc(q[3].split("|").join("\n"))}</pre>`)+`<p>${q[4]}</p>`+B("Lanjut",++no<10?"soal()":"hasil()","u"))}
function hasil(){let lulus=benar>=6;if(lulus)set("buka",Math.max(get("buka",0),Math.min(lv+1,2)));
$(`<h1>Hasil akhir</h1><h2>${"★".repeat(benar)+"☆".repeat(10-benar)}</h2><p>Benar ${benar} dari 10. Skor ${skor}.</p><p>${lulus?(lv<2?"Level berikutnya terbuka.":"Kamu menamatkan level tertinggi."):"Perlu 6 jawaban benar. Coba lagi."}</p><input id="n" placeholder="Nama kamu" maxlength="15">`+B("Simpan skor","simpan()","u")+B("Main lagi","mulai(lv)")+B("Menu utama","menu()"))}
function simpan(){let r=get("rank",[]);r.push([n.value.trim()||"Pemain",skor,L[lv][0]]);set("rank",r.sort((a,b)=>b[1]-a[1]).slice(0,10));rank()}
function rank(){$("<h1>Peringkat</h1><ol>"+get("rank",[]).map(r=>`<li>${esc(r[0])}: ${r[1]} (${r[2]})</li>`).join("")+"</ol>"+B("Kembali","menu()"))}
menu()
