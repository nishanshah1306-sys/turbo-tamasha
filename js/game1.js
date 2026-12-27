
/* v2.28 MENU TAP FIX — ye chhota script menu ke turant baad chalta
   hai, bhaari game script (three.js waghera) se PEHLE. Har menu
   button par touchend + click dono lage hain (phone par click kabhi
   suppress/delay ho to touchend pakad leta hai), 700ms dedupe se
   double-fire nahi hota. Game script abhi load ho raha ho to tap
   queue ho jata hai aur ready hote hi chal jata hai — tap kabhi
   khaali nahi jata, "kuch nahi hota" wala haal khatm. */
(function(){
  var IDS=["btnPlayNow","btnBots","btnMulti","btnHeroes","btnStory",
    "btnGarage","btnObjectives","btnPowerups","btnLeaderboard",
    "btnControls","btnHowTo"];
  var lastFire={};
  function toast(msg){
    var t=document.getElementById("menuToast");
    if(!t)return;
    t.textContent=msg; t.classList.add("show");
    clearTimeout(t._ttHide);
    t._ttHide=setTimeout(function(){t.classList.remove("show")},2600);
  }
  function fire(id,btn){
    var now=Date.now();
    if(lastFire[id]&&now-lastFire[id]<700)return;
    lastFire[id]=now;
    if(btn){btn.classList.add("tap-flash");
      setTimeout(function(){btn.classList.remove("tap-flash")},200);}
    try{if(navigator.vibrate)navigator.vibrate(15)}catch(e){}
    if(window.__ttMenuAction){window.__ttMenuAction(id);return;}
    toast("🏁 RACE LOAD HO RAHI HAI… ek second!");
    var tries=0;
    var iv=setInterval(function(){
      tries++;
      if(window.__ttMenuAction){clearInterval(iv);window.__ttMenuAction(id);}
      else if(tries>=48){clearInterval(iv);
        toast("Net slow hai bro — page refresh karke PLAY NOW dabao 🙏");}
    },250);
  }
  IDS.forEach(function(id){
    var btn=document.getElementById(id);
    if(!btn)return;
    var sx=0,sy=0,st=0;
    btn.addEventListener("touchstart",function(e){
      var t=e.changedTouches&&e.changedTouches[0];
      if(t){sx=t.clientX;sy=t.clientY;st=Date.now();}
    },{passive:true});
    btn.addEventListener("touchend",function(e){
      var t=e.changedTouches&&e.changedTouches[0];
      if(t&&(Math.abs(t.clientX-sx)>28||Math.abs(t.clientY-sy)>28))return;
      if(st&&Date.now()-st>900)return;
      e.preventDefault(); /* ghost click + double-tap zoom roko */
      fire(id,btn);
    },{passive:false});
    btn.addEventListener("click",function(){fire(id,btn)});
  });
})();
