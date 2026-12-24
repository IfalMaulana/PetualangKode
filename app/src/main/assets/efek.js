// Efek tambahan: animasi, bar waktu, kombo, konfeti, melodi, getar
let beruntun=0;
const dasar={menu,mulai,soal,gambar,cek,hasil};
const robot=e=>m.insertAdjacentHTML("afterbegin",`<div class="robot">${e}</div>`);
const animasi=c=>{m.className="";void m.offsetWidth;m.className=c};
const melodi=n=>n.forEach((f,i)=>setTimeout(()=>bunyi(f),i*150));
const getar=p=>{if(navigator.vibrate)navigator.vibrate(p)};
function konfeti(n){for(let i=0;i<n;i++){const k=document.createElement("b");k.className="konfeti";k.style.cssText=`left:${Math.random()*100}vw;background:hsl(${Math.random()*360},90%,60%);animation-delay:${Math.random()*.5}s`;document.body.append(k);setTimeout(()=>k.remove(),2300)}}
menu=()=>{dasar.menu();robot("🤖");animasi("masuk")};
mulai=i=>{beruntun=0;dasar.mulai(i)};
soal=()=>{dasar.soal();animasi("masuk")};
gambar=()=>{dasar.gambar();m.insertAdjacentHTML("afterbegin",`<div class="bar"><i style="width:${no*10}%"></i></div><div class="bar"><i id="wb" style="width:${waktu/.6}%"></i></div>`)};
setInterval(()=>{const b=document.getElementById("wb");if(b){b.style.width=waktu/.6+"%";b.classList.toggle("kritis",waktu<=10)}},200);
cek=j=>{const lama=benar;dasar.cek(j);const ok=benar>lama;beruntun=ok?beruntun+1:0;
if(ok){konfeti(25);getar(60);melodi([660,880]);if(beruntun>=3){skor+=5;m.insertAdjacentHTML("afterbegin",`<h2>🔥 Kombo ${beruntun}x, bonus 5 poin</h2>`)}}else getar([100,60,100]);
robot(ok?"🥳":"🤔");animasi(ok?"masuk":"goyang")};
hasil=()=>{dasar.hasil();const lulus=benar>=6;robot(lulus?"🏆":"💪");animasi("masuk");if(lulus){konfeti(80);melodi([523,659,784,1047])}};
menu();
