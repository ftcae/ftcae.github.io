document.addEventListener('DOMContentLoaded',()=>{
 // Brand logo preloader: reveal each page once its assets finish loading.
 const preloader=document.getElementById('site-preloader');
 if(preloader){
   const hidePreloader=()=>{preloader.classList.add('is-hidden');preloader.setAttribute('aria-hidden','true');setTimeout(()=>preloader.remove(),550);};
   if(document.readyState==='complete') hidePreloader();
   else window.addEventListener('load',hidePreloader,{once:true});
   // Safety fallback for slow video or third-party resources.
   setTimeout(hidePreloader,3500);
 }

 const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');
 if(menu&&nav){
   menu.addEventListener('click',()=>{
     const open=nav.classList.toggle('open');
     menu.setAttribute('aria-expanded',String(open));
     menu.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
   });
   nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
     nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation menu');
   }));
   document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target)){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
 }
 const top=document.querySelector('.top');
 if(top){addEventListener('scroll',()=>top.classList.toggle('show',scrollY>500));top.onclick=()=>scrollTo({top:0,behavior:'smooth'});}
 const modal=document.querySelector('#quoteModal');
 const close=()=>{if(modal){modal.classList.remove('open');document.body.style.overflow='';}};
 document.querySelectorAll('[data-quote]').forEach(x=>x.onclick=e=>{e.preventDefault();if(modal){modal.classList.add('open');document.body.style.overflow='hidden';}});
 document.querySelectorAll('[data-close]').forEach(x=>x.onclick=close);
 if(modal)modal.onclick=e=>{if(e.target===modal)close();};
 addEventListener('keydown',e=>{if(e.key==='Escape'){close();if(nav&&menu){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}}});
 const form=document.querySelector('#quoteForm');
 if(form)form.onsubmit=e=>{
   e.preventDefault();const d=new FormData(form);
   const subject=encodeURIComponent('Website Enquiry - Fantastic Transport & Contracting');
   const body=encodeURIComponent(`Name: ${d.get('name')}\nCompany: ${d.get('company')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')}\nService: ${d.get('service')}\nProject Location: ${d.get('location')}\nMessage:\n${d.get('message')}`);
   location.href=`mailto:info@fantasticae.com?subject=${subject}&body=${body}`;
 };

 // Services mega-menu: tap to open on touch devices, Escape closes it.
 const mega=document.querySelector('.mega-dropdown'),megaBtn=mega?.querySelector('.dropbtn');
 if(mega&&megaBtn){megaBtn.addEventListener('click',e=>{e.stopPropagation();const open=mega.classList.toggle('expanded');megaBtn.setAttribute('aria-expanded',String(open));});document.addEventListener('click',e=>{if(!mega.contains(e.target)){mega.classList.remove('expanded');megaBtn.setAttribute('aria-expanded','false');}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){mega.classList.remove('expanded');megaBtn.setAttribute('aria-expanded','false');}});mega.querySelectorAll('.mega-grid a,.mega-heading a').forEach(a=>a.addEventListener('click',()=>{mega.classList.remove('expanded');megaBtn.setAttribute('aria-expanded','false');}));}
 document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
 // Accessible, pause-on-hover homepage slider.
 const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.slider-dot')],counter=document.querySelector('[data-current]');
 if(slides.length>1){
   let current=0,timer=null;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const show=i=>{current=(i+slides.length)%slides.length;slides.forEach((s,k)=>{s.classList.toggle('active',k===current);s.setAttribute('aria-hidden',String(k!==current));});dots.forEach((d,k)=>{d.classList.toggle('active',k===current);d.setAttribute('aria-pressed',String(k===current));});if(counter)counter.textContent=String(current+1).padStart(2,'0');};
   const stop=()=>{if(timer)clearInterval(timer);timer=null;};
   const start=()=>{stop();if(!reduced)timer=setInterval(()=>show(current+1),6500);};
   dots.forEach(d=>d.addEventListener('click',()=>{show(Number(d.dataset.go));start();}));
   document.querySelector('[data-next]')?.addEventListener('click',()=>{show(current+1);start();});
   document.querySelector('[data-prev]')?.addEventListener('click',()=>{show(current-1);start();});
   const slider=document.querySelector('.hero-slider');if(slider){slider.addEventListener('mouseenter',stop);slider.addEventListener('mouseleave',start);slider.addEventListener('focusin',stop);slider.addEventListener('focusout',start);}
   show(0);start();
 }
});
