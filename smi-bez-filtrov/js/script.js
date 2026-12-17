const menu=document.querySelector('nav')
const button=document.querySelector('button')
const links=[...menu.children]
const sections=links.map(a=>document.querySelector(a.hash))
const progress=document.querySelector('.progress')
function toggle(open){
  menu.classList.toggle('open',open)
  button.setAttribute('aria-expanded',String(open))
  button.textContent=open?'Закрыть':'Меню'
}
button.onclick=()=>toggle(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==button)toggle(false)})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggle(false)})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('open')){toggle(false);button.focus()}
})
let active=-2
function update(){
  const fraction=scrollY/(document.documentElement.scrollHeight-innerHeight||1)
  progress.style.transform='scaleX('+Math.min(1,Math.max(0,fraction))+')'
  const index=fraction>=.999?sections.length-1:sections.reduce((n,s,i)=>s.getBoundingClientRect().top<=100?i:n,-1)
  if(index===active)return
  active=index
  links.forEach((a,i)=>{
    a.classList.toggle('active',i===index)
    if(i===index)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
addEventListener('scroll',update,{passive:true})
addEventListener('resize',()=>{if(innerWidth>1190)toggle(false);update()})
addEventListener('load',update)
update()
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting)return
    entry.target.animate([{opacity:.6,transform:'translateY(12px)'},{opacity:1,transform:'none'}],500)
    observer.unobserve(entry.target)
  }))
  document.querySelectorAll('.intro img,.text figure,.contents,.study img').forEach(el=>observer.observe(el))
}


document.querySelectorAll('.qa').forEach(section=>{
  const items=[...section.querySelectorAll('details')]
  const control=section.querySelector('button')
  const allOpen=()=>items.every(item=>item.open)
  control.hidden=false
  control.onclick=()=>{
    const open=!allOpen()
    items.forEach(item=>item.open=open)
  }
  items.forEach(item=>item.addEventListener('toggle',()=>{
    control.textContent=allOpen()?'Свернуть все':'Раскрыть все'
    update()
  }))
})
