const header=document.querySelector('header')
const toggle=header.querySelector('button')
const menu=document.querySelector('nav')
const sections=[...document.querySelectorAll('main section')]
const modal=document.querySelector('dialog')
const policy=document.querySelector('#policy')
document.querySelector('#year').textContent=new Date().getFullYear()
function show(open){
 menu.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open)
 toggle.textContent=open?'×':'☰'
}
toggle.onclick=()=>show(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==toggle)show(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.classList.contains('open')){show(false);toggle.focus()}
})
let last=scrollY
function update(){
 const y=Math.max(0,scrollY)
 if(Math.abs(y-last)>3||y===0){
  header.classList.toggle('away',y>90&&y>last&&!menu.classList.contains('open'))
  last=y
 }
 const current=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.33).pop()||sections[0]
 for(const a of menu.children)a.classList.toggle('active',a.hash==='#'+current.id)
}
window.addEventListener('scroll',update,{passive:true})
update()
policy.onclick=e=>{e.preventDefault();modal.showModal()}
modal.onclose=()=>policy.focus({preventScroll:true})
modal.onclick=e=>{if(e.target===modal&&!modal.matches(':hover'))modal.close()}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.add('enter')
   observer.unobserve(entry.target)
  }
 })
 document.querySelectorAll('h2,article,figure,#sobre p,.info').forEach(el=>observer.observe(el))
}
