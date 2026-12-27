
/* Loading progress: asli steps se badhta hai — loading art, menu art,
   fonts, DOM ready, page load, aur game init complete (__ttReady).
   Display smooth chalta hai, kam se kam ~1.25s dikhta hai taaki
   design dikhe, aur koi asset atke to 7s par khud menu khul jata
   hai — loading kabhi atki nahi rehti. */
(function(){
  var el=document.getElementById("loadingScreen");
  if(!el)return;
  var pctEl=document.getElementById("ldPct"), barEl=document.getElementById("ldBar");
  var start=performance.now(), target=6, shown=0, lastInt=-1, finished=false;
  function bump(v){ if(v>target)target=v; }
  var art=document.getElementById("ldArt");
  if(art){ if(art.complete&&art.naturalWidth)bump(22);
    else art.addEventListener("load",function(){bump(22)}); }
  if(document.fonts&&document.fonts.ready)
    document.fonts.ready.then(function(){bump(62)});
  document.addEventListener("DOMContentLoaded",function(){
    var menuImg=document.querySelector(".art-band-1 img");
    if(menuImg){ if(menuImg.complete&&menuImg.naturalWidth)bump(48);
      else menuImg.addEventListener("load",function(){bump(48)}); }
    bump(78);
  });
  window.addEventListener("load",function(){bump(90)});
  function finish(){
    if(finished)return; finished=true;
    el.style.setProperty("--p",100);
    pctEl.textContent="100%";
    if(barEl)barEl.setAttribute("aria-valuenow","100");
    setTimeout(function(){
      el.classList.add("done");
      el.style.pointerEvents="none";
      el.setAttribute("aria-hidden","true");
      setTimeout(function(){ if(el.parentNode)el.parentNode.removeChild(el); },450);
    },170);
  }
  var last=performance.now();
  function tick(now){
    if(finished)return;
    var dt=Math.min(80,now-last); last=now;
    var elapsed=now-start;
    if(window.__ttReady)bump(100);
    if(elapsed>7000)bump(100); /* failsafe: kabhi atko mat */
    shown+=(target-shown)*Math.min(1,dt/170);
    if(target>=100&&shown>99.3)shown=100;
    el.style.setProperty("--p",shown.toFixed(2));
    var iv=Math.floor(shown);
    if(iv!==lastInt){ lastInt=iv; pctEl.textContent=iv+"%";
      if(barEl)barEl.setAttribute("aria-valuenow",String(iv)); }
    if(shown>=100&&elapsed>=1250){ finish(); return; }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  /* v2.28 hard failsafe: rAF atke/tab background ho to bhi 8.5s par
     loading overlay DOM se gayab — menu tap kabhi block nahi hoga */
  setTimeout(function(){
    el.classList.add("done"); el.style.pointerEvents="none";
    el.style.display="none";
    if(el.parentNode)el.parentNode.removeChild(el);
  },8500);
})();
