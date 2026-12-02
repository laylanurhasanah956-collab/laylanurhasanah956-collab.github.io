const items=[...document.querySelectorAll('.gallery-item')];
const lightbox=document.getElementById('lightbox');
const img=document.getElementById('lightboxImg');
let current=0;

function show(i){
  current=(i+items.length)%items.length;
  img.src=items[current].dataset.src;
  img.alt=`Kenangan XII RPL B foto ${current+1}`;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
}
function close(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  img.src='';
}
items.forEach((item,i)=>item.addEventListener('click',()=>show(i)));
document.getElementById('closeLightbox').addEventListener('click',close);
document.getElementById('prevPhoto').addEventListener('click',()=>show(current-1));
document.getElementById('nextPhoto').addEventListener('click',()=>show(current+1));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)close()});
document.addEventListener('keydown',e=>{
  if(!lightbox.classList.contains('open')) return;
  if(e.key==='Escape') close();
  if(e.key==='ArrowLeft') show(current-1);
  if(e.key==='ArrowRight') show(current+1);
});
