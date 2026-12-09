/* ICON · flujo del webinar · configuración y piezas compartidas.
   Loick: todo lo que se toca está en CONFIG. */
window.ICON = (function(){
  const CONFIG = {
    capsula1ISO:  '2026-12-18T19:00:00+01:00',  // se abre la cápsula 1
    capsula2ISO:  '2026-12-26T19:00:00+01:00',  // se abre la cápsula 2
    directoISO:   '2026-12-28T19:00:00+01:00',  // empieza el directo
    directoFinISO:'2026-12-28T21:00:00+01:00',  // termina el directo
    salaDirecto:  '',               // enlace de la sala del directo
    whatsappICON: '34623925582',    // número de ICON (WhatsApp)
    kitUrl:       '',               // descarga del kit una vez abierto
    asistenteUrl: '',               // dónde se entrega el asistente
    password:     'ICON2027',       // OJO: en producción, validar en servidor
    videoPortal:'', videoCapsula1:'', videoCapsula2:'',   // URLs de embed
    replayISO:    '2026-12-29T12:00:00+01:00',  // se publica la retransmisión (la hora la confirma Luis)
    replayFinISO: '2026-12-30T23:59:00+01:00',  // se retira: está disponible dos días
    videoReplay:  '',               // URL de embed de la retransmisión
    agendaUrl:    '',               // calendario para agendar la llamada de la oferta
  };
  const qs=new URLSearchParams(location.search), preview=qs.has('preview');
  let nombre=(qs.get('nombre')||'').trim().slice(0,30);
  try{ if(nombre) localStorage.setItem('icon_nombre',nombre); else nombre=localStorage.getItem('icon_nombre')||''; }catch(_){}
  const T=iso=>new Date(iso).getTime(), now=()=>Date.now();
  const estado=()=>{const n=now(); return n>=T(CONFIG.directoFinISO)?'fin':n>=T(CONFIG.directoISO)?'directo':'antes'};
  const abierta=k=>preview||now()>=T(CONFIG[k+'ISO']);
  const link=p=>{const a=[];if(nombre)a.push('nombre='+encodeURIComponent(nombre));if(preview)a.push('preview');return p+(a.length?'?'+a.join('&'):'')};
  const wa=t=>'https://wa.me/'+CONFIG.whatsappICON+'?text='+encodeURIComponent(t);
  const fecha=(iso,o={weekday:'long',day:'numeric',month:'long'})=>new Date(iso).toLocaleDateString('es-ES',{...o,timeZone:'Europe/Madrid'});
  const pad=n=>String(n).padStart(2,'0');
  const parts=iso=>{let s=Math.max(0,Math.floor((T(iso)-now())/1000));const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;return{d,h,m:Math.floor(s/60),s:s%60}};
  const every=(fn,ms=1000)=>{fn();return setInterval(fn,ms)};
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const calendar=()=>{const f=d=>new Date(d).toISOString().replace(/[-:]|\.\d{3}/g,'');return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Directo ICON · De dónde sale el dinero en la música')+'&dates='+f(CONFIG.directoISO)+'/'+f(CONFIG.directoFinISO)+'&details='+encodeURIComponent('Al final del directo se da la contraseña del kit y de tu asistente.')};
  const WA='<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.07.9.92-2.98-.2-.31a8.2 8.2 0 1 1 6.84 3.72Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43l-.75-1.8c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.17-.47-.29Z"/></svg>';
  const EQ='<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';

  /* cabecera: logo + estado del directo */
  function top(el){
    el.innerHTML=`<a href="${link('portal.html')}"><img src="img/logo.png" alt="ICON Music Business School · tu portal" width="98" height="30"></a><a class="when" id="when" href="${link('portal.html')}"></a>`;
    const w=el.querySelector('#when');
    every(()=>{const e=estado();
      if(e==='directo'){w.className='when live';w.href=CONFIG.salaDirecto||'#';w.innerHTML='<span class="dot" style="background:#fff"></span>Estamos en directo · Entrar'}
      else if(e==='fin'){w.className='when';w.textContent='El directo ha terminado'}
      else{const p=parts(CONFIG.directoISO);w.className='when';w.innerHTML=`<span class="x">Directo · lunes 28 · 19:00 · </span>faltan <b>${p.d}d ${pad(p.h)}h ${pad(p.m)}m ${pad(p.s)}s</b>`}});
  }
  function help(){const a=document.createElement('a');a.className='help';a.href=wa('Hola, tengo una duda sobre el directo');a.setAttribute('aria-label','¿Tienes dudas? Escríbenos por WhatsApp');a.innerHTML=WA;document.body.appendChild(a);const f=document.querySelector('.foot');if(f){const d=document.createElement('a');d.className='doubt';d.href=a.href;d.innerHTML=WA+'¿Tienes dudas? Escríbenos por WhatsApp';f.prepend(d)}}
  /* carátula de cápsula */
  const sleeve=(n,locked)=>`<div class="sleeve ${n===2?'two':''} ${locked?'locked':''}"><span class="cap">Cápsula ${n}</span><img class="lg" src="img/logo.png" alt=""><span class="num">${n}</span><img class="p" src="img/luis-cut.png" alt=""><img class="lk" src="img/agentes/lock.png" alt=""></div>`;
  /* programa: cápsula 1, cápsula 2, directo, como entradas */
  function programa(el,actual){
    const e=estado(), dm=iso=>[fecha(iso,{day:'numeric'}),fecha(iso,{month:'short'}).replace('.','').toUpperCase()+' · 19:00'];
    const R=[
      {k:'capsula1',t:'Cápsula 1 · El mapa de la industria y el flujo del dinero de una canción',d:'Quién hace qué y cómo cobra cada uno.'},
      {k:'capsula2',t:'Cápsula 2 · Por qué 2027 es el mejor año para intentar vivir de la música',d:'Lo que está pasando ahora y lo que significa para ti.'},
      {k:'directo', t:'El directo · De dónde sale el dinero en la música',d:'Aquí se da la contraseña del documento y de tu asistente.'},
    ];
    el.innerHTML=R.map(r=>{
      const [d,m]=dm(CONFIG[r.k+'ISO']); let cls,lab,href=null;
      if(r.k==='directo'){ if(e==='directo'){cls='live';lab='<i class="dot"></i>Está pasando ahora';href=CONFIG.salaDirecto||'#'} else if(e==='fin'){cls='off';lab='Ya ha pasado'} else {cls='';lab='En directo, a las 19:00'} }
      else if(r.k===actual){cls='cur';lab=EQ+'Estás viendo'}
      else if(abierta(r.k)){cls='open';lab='Disponible ahora';href=link(r.k+'.html')}
      else {cls='off';lab='Se abre ese día'}
      const n=r.k==='capsula1'?1:2, th=r.k==='directo'?'<span class="livet"><i><span class="dot"></span>DIRECTO</i></span>':sleeve(n,cls==='off');
      const inner=`<span class="stub">${th}</span><span class="bd"><small class="lab">${lab}</small><b>${r.t}</b><span class="dt">${d} ${m.toLowerCase()}</span></span>${href?'<span class="go">›</span>':'<span></span>'}`;
      return href?`<a class="tk ${cls}" href="${esc(href)}">${inner}</a>`:`<div class="tk ${cls}">${inner}</div>`}).join('');
  }
  function player(el,url,etiqueta,texto){
    if(url){el.innerHTML=`<iframe src="${esc(url)}" title="${esc(etiqueta)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;z-index:4"></iframe>`;return}
    el.style.backgroundImage='url(img/video-poster.jpg)';
    el.innerHTML=`<button class="ov" type="button"><span class="snd"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>Toca para activar el sonido</span>${texto?`<span class="s">${texto}</span>`:''}</button><div class="bar"><i></i></div><span class="pend">Vídeo pendiente · ${esc(etiqueta)}</span>`;
  }
  return {CONFIG,nombre,preview,estado,abierta,link,wa,fecha,parts,pad,every,esc,calendar,top,help,sleeve,programa,player,WA,EQ};
})();
