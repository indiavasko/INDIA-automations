
document.addEventListener('DOMContentLoaded', function(){
  const header = document.querySelector('.header');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY>40) header.classList.add('scrolled'); else header.classList.remove('scrolled');
  });

  const typeTarget = document.querySelector('.typewriter');
  const text = "Automatiza inteligente. IA real. Resultados medibles.";
  let i=0;
  function type(){
    if(!typeTarget) return;
    if(i<=text.length){
      typeTarget.textContent = text.slice(0,i);
      i++;
      setTimeout(type, 45);
    }
  }
  type();

  const canvas = document.getElementById('particles-js');
  if(canvas){
    const ctx = canvas.getContext('2d');
    let w=canvas.width = window.innerWidth;
    let h=canvas.height = window.innerHeight;
    const points = [];
    const num = Math.floor((w*h)/90000);
    for(let p=0;p<num;p++){
      points.push({x: Math.random()*w, y: Math.random()*h, r: Math.random()*1.6 + 0.4, vx:(Math.random()-0.5)/2, vy:(Math.random()-0.5)/2});
    }
    function resize(){ w=canvas.width=window.innerWidth; h=canvas.height=window.innerHeight; }
    window.addEventListener('resize', resize);
    function step(){
      ctx.clearRect(0,0,w,h);
      for(let a=0;a<points.length;a++){
        const p = points[a];
        p.x += p.vx; p.y += p.vy;
        if(p.x<0)p.x=w; if(p.x>w)p.x=0; if(p.y<0)p.y=h; if(p.y>h)p.y=0;
        ctx.beginPath();
        ctx.fillStyle = "rgba(127,61,255,0.15)";
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
        for(let b=a+1;b<points.length;b++){
          const q = points[b];
          const dx = p.x-q.x, dy=p.y-q.y, d = Math.sqrt(dx*dx+dy*dy);
          if(d<120){
            ctx.beginPath(); ctx.strokeStyle = "rgba(127,61,255,"+(0.12 - d/120*0.12)+")"; ctx.lineWidth=0.8;
            ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke();
          }
        }
      }
      requestAnimationFrame(step);
    }
    step();
  }

  const form = document.querySelector('#contact-form');
  if(form){
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const data = {
        source: "web",
        name: form.name.value,
        email: form.email.value,
        phone: form.phone.value,
        company: form.company.value,
        plan_interest: form.plan.value,
        message: form.message.value,
        consent: form.consent.checked
      };
      try{
        const res = await fetch(window.indiaConfig.webhook, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)});
        if(res.ok){
          form.innerHTML = '<div class="success"><strong>¡Gracias!</strong> Hemos recibido tu solicitud. Te contactaremos pronto.</div>';
        }else{
          alert('Error al enviar. Intenta más tarde.');
        }
      }catch(err){
        alert('Error al enviar. Revisa tu conexión.');
      }
    });
  }
});
