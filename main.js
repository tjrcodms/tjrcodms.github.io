const $=(s,e=document)=>e.querySelector(s);
const all=(s,e=document)=>Array.from(e.querySelectorAll(s));
const viewer=$('#viewer'),pic=$('img',viewer),clip=$('video',viewer),label=$('.caption',viewer);
function display(video){
 pic.hidden=video;clip.hidden=!video;
 viewer.showModal();
}
all('.preview .shot').forEach(shot=>{
 shot.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  pic.src=shot.href;
  pic.alt=label.textContent=shot.dataset.caption;
  display(false);
 };
});
$('.close').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
viewer.onclose=()=>{clip.pause();clip.removeAttribute('src');clip.load()};
$('.links a[href$=".mp4"]').onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();clip.src=e.currentTarget.href;
 label.textContent='Perching test with the rotors and pump off';display(true);clip.play().catch(()=>{});
};
const anchors=all('nav a[href^="#"]');
function updateNav(){
 let current=anchors.filter(a=>$(a.hash).getBoundingClientRect().top<105).pop()||anchors[0];
 if(window.innerHeight+window.scrollY>=document.body.scrollHeight-3)current=anchors.at(-1);
 for(const a of anchors){a.classList.toggle('active',a===current);if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
window.addEventListener('scroll',updateNav,{passive:true});window.addEventListener('resize',updateNav);window.addEventListener('load',updateNav);updateNav();

const upcoming = document.querySelector('#news .upcoming');
if (upcoming && Date.now() >= Date.parse('2027-01-06T17:00:00-08:00')) {
 upcoming.parentElement.textContent = 'Selected by SKKU to attend the AI Youth Talent Talk Concert at CES 2027.';
}
