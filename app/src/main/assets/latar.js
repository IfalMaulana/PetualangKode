// Latar bergerak: bintang, simbol kode, dan warna tema per level
["{ }","</>","01","#","( )","&&","if","for","[ ]",";"].forEach((s,i)=>{const e=document.createElement("span");e.className="simbol";e.textContent=s;e.style.cssText=`left:${i*10+2}%;animation-duration:${14+i%5*3}s;animation-delay:-${i*2.3}s`;document.body.append(e)});
for(let i=0;i<30;i++){const e=document.createElement("span");e.className="bintang";e.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s`;document.body.append(e)}
const mulaiLama=mulai,menuLama=menu;
mulai=i=>{document.body.className="tema"+i;mulaiLama(i)};
menu=()=>{document.body.className="";menuLama()};
menu();
