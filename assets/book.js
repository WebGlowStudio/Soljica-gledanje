/* WebGlow Studio · demo "Zakaži termin" + fiksna donja traka. Sve je samo za prikaz: ništa se ne šalje i ne čuva. */
(function(){
  var C = window.BOOK_CFG || {};
  var MONTHS=["Januar","Februar","Mart","April","Maj","Jun","Jul","Avgust","Septembar","Oktobar","Novembar","Decembar"];
  var DOW=["Pon","Uto","Sre","Čet","Pet","Sub","Ned"];
  var DAYN=["nedelja","ponedeljak","utorak","sreda","četvrtak","petak","subota"];
  var MON_GEN=["januara","februara","marta","aprila","maja","juna","jula","avgusta","septembra","oktobra","novembra","decembra"];
  var IC={
    ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
    tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h3.5l1.7 4.3-2.2 1.5a11 11 0 0 0 6.2 6.2l1.5-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4Z"/></svg>',
    cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  var $=function(s,r){return (r||document).querySelector(s)};
  var el=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
  var pad=function(n){return n<10?"0"+n:""+n};
  var ymd=function(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
  function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)}

  /* ---------- donja traka (samo mobilni) ---------- */
  var bar=el("div","mbar");bar.setAttribute("role","navigation");bar.setAttribute("aria-label","Brze akcije");
  bar.innerHTML='<a class="mb-i" href="'+(C.ig||"https://instagram.com/")+'" target="_blank" rel="noopener" aria-label="Instagram poruka">'+IC.ig+'</a>'+
    '<a class="mb-i" href="tel:'+(C.tel||"+381600000000")+'" aria-label="Pozovi">'+IC.tel+'</a>'+
    '<button class="mb-cta" type="button" data-book>'+IC.cal+'<span>Zakaži termin</span></button>';
  document.body.appendChild(bar);

  /* ---------- modal ---------- */
  var st={step:1,svc:null,date:null,time:null,view:null};
  var today=new Date();today.setHours(0,0,0,0);
  st.view=new Date(today.getFullYear(),today.getMonth(),1);
  var root=el("div","bk");root.hidden=true;root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-labelledby","bk-t");
  root.setAttribute("data-v",C.variant||"");
  root.innerHTML='<div class="bk-ov" data-x></div><div class="bk-box" tabindex="-1">'+
   '<div class="bk-top"><div><span class="bk-demo">DEMO</span><h2 id="bk-t">Zakaži termin</h2></div><button class="bk-close" type="button" data-x aria-label="Zatvori">'+IC.x+'</button></div>'+
   '<div class="bk-dots" aria-hidden="true"><i></i><i></i><i></i></div>'+
   '<div class="bk-body"></div></div>';
  document.body.appendChild(root);
  var body=$(".bk-body",root),box=$(".bk-box",root),dots=root.querySelectorAll(".bk-dots i");
  var lastFocus=null;

  function open(preSvc){
    lastFocus=document.activeElement;
    if(typeof preSvc==="string"&&C.services&&C.services.indexOf(preSvc)>-1)st.svc=preSvc;
    st.step=1;render();root.hidden=false;document.documentElement.classList.add("bk-open");
    requestAnimationFrame(function(){root.classList.add("on");box.focus()});
  }
  function close(){root.classList.remove("on");document.documentElement.classList.remove("bk-open");setTimeout(function(){root.hidden=true},260);if(lastFocus&&lastFocus.focus)lastFocus.focus()}
  document.addEventListener("click",function(e){
    var b=e.target.closest("[data-book]");
    if(b){e.preventDefault();open(b.getAttribute("data-book")||undefined);return}
    if(e.target.closest("[data-x]")&&root.contains(e.target))close();
  });
  document.addEventListener("keydown",function(e){
    if(root.hidden)return;
    if(e.key==="Escape")close();
    if(e.key==="Tab"){var f=root.querySelectorAll('button:not([disabled]),input,textarea,select,a[href]');if(!f.length)return;var a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
  });
  if(location.hash==="#zakazi")setTimeout(function(){open()},400);

  function isClosed(d){return (C.closed||[0]).indexOf(d.getDay())>-1}
  function slotsFor(d){
    var out=[],h0=(C.hours||[9,19])[0],h1=(C.hours||[9,19])[1],stp=C.stepMin||60;
    var now=new Date();
    for(var m=h0*60;m<h1*60;m+=stp){
      var t=pad(Math.floor(m/60))+":"+pad(m%60),free=hash(ymd(d)+t+(C.name||""))%100<68;
      if(ymd(d)===ymd(now)&&m<=now.getHours()*60+now.getMinutes()+30)free=false;
      out.push({t:t,free:free});
    }
    return out;
  }
  function dots_(){for(var i=0;i<3;i++)dots[i].className=i<Math.min(st.step,3)?"on":""}
  function render(){
    dots_();
    if(st.step===1)step1();else if(st.step===2)step2();else step3();
  }
  function note(){return '<p class="bk-note">Ovo je demo prikaz kako bi zakazivanje izgledalo na vašem sajtu. Ništa se ne šalje i ne čuva.</p>'}
  function step1(){
    var h=note();
    if(C.services&&C.services.length){
      h+='<p class="bk-l">1 · Usluga</p><div class="bk-chips" role="group" aria-label="Usluga">'+C.services.map(function(s){return '<button type="button" class="bk-chip'+(st.svc===s?" sel":"")+'" data-svc="'+s+'" aria-pressed="'+(st.svc===s)+'">'+s+'</button>'}).join("")+'</div>';
    }
    h+='<p class="bk-l">'+(C.services&&C.services.length?"2":"1")+' · Datum</p>';
    h+='<div class="bk-cal"><div class="bk-cal-h"><button type="button" class="bk-nav" data-nav="-1" aria-label="Prethodni mesec">‹</button><b>'+MONTHS[st.view.getMonth()]+' '+st.view.getFullYear()+'</b><button type="button" class="bk-nav" data-nav="1" aria-label="Sledeći mesec">›</button></div>';
    h+='<div class="bk-g">'+DOW.map(function(d){return '<span class="bk-dw">'+d+'</span>'}).join("");
    var first=new Date(st.view.getFullYear(),st.view.getMonth(),1),lead=(first.getDay()+6)%7,dim=new Date(st.view.getFullYear(),st.view.getMonth()+1,0).getDate();
    var max=new Date(today);max.setDate(max.getDate()+75);
    for(var i=0;i<lead;i++)h+='<span></span>';
    for(var d=1;d<=dim;d++){
      var dt=new Date(st.view.getFullYear(),st.view.getMonth(),d),dis=dt<today||dt>max||isClosed(dt),sel=st.date&&ymd(st.date)===ymd(dt),isT=ymd(dt)===ymd(today);
      h+='<button type="button" class="bk-d'+(sel?" sel":"")+(isT?" today":"")+'" data-d="'+ymd(dt)+'"'+(dis?" disabled":"")+' aria-label="'+d+'. '+MON_GEN[dt.getMonth()]+(dis?", nedostupno":"")+'"'+(sel?' aria-pressed="true"':"")+'>'+d+'</button>';
    }
    h+='</div></div>';
    if(st.date){
      h+='<p class="bk-l">'+(C.services&&C.services.length?"3":"2")+' · Vreme <small>'+DAYN[st.date.getDay()]+', '+st.date.getDate()+'. '+MON_GEN[st.date.getMonth()]+'</small></p><div class="bk-slots">'+
        slotsFor(st.date).map(function(s){return '<button type="button" class="bk-s'+(st.time===s.t?" sel":"")+'" data-t="'+s.t+'"'+(s.free?"":" disabled")+'>'+s.t+'</button>'}).join("")+'</div>';
    }
    var ready=st.date&&st.time&&(!(C.services&&C.services.length)||st.svc);
    h+='<div class="bk-act"><span class="bk-hint">'+(ready?"":(C.services&&C.services.length&&!st.svc?"Izaberi uslugu, datum i vreme":"Izaberi datum i vreme"))+'</span><button type="button" class="bk-go" data-next'+(ready?"":" disabled")+'>Dalje</button></div>';
    body.innerHTML=h;
  }
  function step2(){
    var sum=(st.svc?st.svc+" · ":"")+DAYN[st.date.getDay()]+", "+st.date.getDate()+". "+MON_GEN[st.date.getMonth()]+" u "+st.time;
    body.innerHTML=note()+'<div class="bk-sum">'+IC.cal+'<span>'+sum+'</span></div>'+
     '<form class="bk-f" novalidate><label>Ime i prezime<input name="n" autocomplete="name" placeholder="npr. Marija Marković" maxlength="60"><em class="err" data-e="n"></em></label>'+
     '<label>Telefon<input name="p" type="tel" inputmode="tel" autocomplete="tel" placeholder="06x xxx xxxx" maxlength="24"><em class="err" data-e="p"></em></label>'+
     '<label>Napomena <small>(nije obavezno)</small><textarea name="m" rows="2" maxlength="160" placeholder="Npr. želim francuski manikir"></textarea></label>'+
     '<div class="bk-act"><button type="button" class="bk-back" data-back>Nazad</button><button class="bk-go" type="submit">Potvrdi termin</button></div></form>';
    var f=$(".bk-f",body);
    f.addEventListener("submit",function(e){
      e.preventDefault();var n=f.n.value.trim(),p=f.p.value.trim(),ok=true;
      $('[data-e="n"]',f).textContent="";$('[data-e="p"]',f).textContent="";
      if(n.length<2){$('[data-e="n"]',f).textContent="Upiši ime.";ok=false}
      if(p.replace(/\D/g,"").length<6){$('[data-e="p"]',f).textContent="Upiši ispravan broj telefona.";ok=false}
      if(!ok)return;st.name=n;st.phone=p;st.step=3;render();box.scrollTop=0;
    });
  }
  function step3(){
    var sum=(st.svc?st.svc+" · ":"")+DAYN[st.date.getDay()]+", "+st.date.getDate()+". "+MON_GEN[st.date.getMonth()]+" "+st.date.getFullYear()+". u "+st.time;
    var nm=st.name.replace(/[<>&"]/g,"");
    body.innerHTML='<div class="bk-done"><span class="bk-ok">'+IC.ok+'</span><h3>Termin je (kao) zakazan!</h3><p class="bk-who">'+nm+', vidimo se: <b>'+sum+'</b></p>'+
     '<div class="bk-demobox"><b>Ovo je samo demo.</b> Termin nije zakazan i nijedna poruka nije poslata. Na pravom sajtu ovde bi stigla potvrda i vlasnica bi dobila obaveštenje.</div>'+
     '<div class="bk-act"><button type="button" class="bk-back" data-again>Probaj ponovo</button><button type="button" class="bk-go" data-x>Zatvori</button></div></div>';
  }
  root.addEventListener("click",function(e){
    var t=e.target.closest("button");if(!t)return;
    if(t.dataset.svc){st.svc=t.dataset.svc;render()}
    else if(t.dataset.nav){var v=new Date(st.view.getFullYear(),st.view.getMonth()+ +t.dataset.nav,1),a=new Date(today.getFullYear(),today.getMonth(),1),z=new Date(today.getFullYear(),today.getMonth()+2,1);if(v>=a&&v<=z){st.view=v;render()}}
    else if(t.dataset.d){var p=t.dataset.d.split("-");st.date=new Date(+p[0],+p[1]-1,+p[2]);st.time=null;render();var s=$(".bk-slots",body);if(s&&s.scrollIntoView)s.scrollIntoView({block:"nearest",behavior:"smooth"})}
    else if(t.dataset.t){st.time=t.dataset.t;render()}
    else if("next" in t.dataset){st.step=2;render();box.scrollTop=0}
    else if("back" in t.dataset){st.step=1;render()}
    else if("again" in t.dataset){st.step=1;st.date=null;st.time=null;render()}
  });
})();
