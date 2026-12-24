// Musik latar santai (dibuat langsung oleh kode, tanpa file mp3)
let musikNyala=get("musik",true),mc,ketuk=0,dijeda=false;
const nada=[262,294,330,392,440,523];
function petik(f,lama,keras){const o=mc.createOscillator(),g=mc.createGain(),t0=mc.currentTime;o.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(keras,t0+.15);g.gain.linearRampToValueAtTime(0,t0+lama);o.connect(g);g.connect(mc.destination);o.start(t0);o.stop(t0+lama)}
setInterval(()=>{if(!mc||!musikNyala||dijeda)return;if(ketuk%8==0)petik([131,110,87,98][ketuk/8%4],4.5,.05);petik(nada[[0,2,3,4,3,2,1,3,5,4,2,0][ketuk%12]],1.2,.03);ketuk++},600);
function mulaiAudio(){if(!mc)mc=new AudioContext();if(!dijeda)mc.resume()}
function jeda(x){dijeda=x;if(mc)x?mc.suspend():mc.resume()}
const tombol=document.createElement("button");tombol.id="musik";
const label=()=>tombol.textContent=musikNyala?"🎵 Musik ON":"🔇 Musik OFF";
tombol.onclick=()=>{musikNyala=!musikNyala;set("musik",musikNyala);label();mulaiAudio()};
label();document.body.append(tombol);
document.addEventListener("pointerdown",mulaiAudio);
document.addEventListener("visibilitychange",()=>jeda(document.hidden));
