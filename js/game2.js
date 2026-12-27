
/* Menu artwork fit: portrait me artwork hamesha full width + full
   height. Screen artwork (864x1872) se short ho to squeeze sabse
   zyada road/background band (72–93.6%) par padta hai, title+buttons
   band halka squeeze hota hai, bottom bar sabse kam — title, buttons
   aur bottom bar hamesha poore dikhte hain, side gap kabhi nahi.
   Tall screen par extra height background band ko milti hai.
   Tap zones wahi mapping follow karte hain. */
(function(){
  var box=document.querySelector(".art-box");
  if(!box)return;
  var zones=[
    [".z-play",42.3,10.2],[".z-race",53.1,6.6],[".z-multi",60.2,5.9],
    [".z-heroes",66.4,5.6]
  ].map(function(z){return{el:box.querySelector(z[0]),y:z[1],h:z[2]}});
  var barZones=[].slice.call(box.querySelectorAll(".z-bar"));
  var garageZone=box.querySelector(".z-garage");
  var storyZone=box.querySelector(".z-story");
  function clamp(v,lo,hi){return Math.min(hi,Math.max(lo,v))}
  function fit(){
    if(window.innerWidth>window.innerHeight){
      /* landscape: CSS cover/full-bleed fit + CSS zones */
      box.style.removeProperty("--bh1");
      box.style.removeProperty("--bh2");
      box.style.removeProperty("--bh3");
      zones.forEach(function(z){z.el.style.top="";z.el.style.height=""});
      barZones.forEach(function(el){el.style.top="";el.style.height=""});
      if(garageZone){garageZone.style.top="";garageZone.style.height=""}
      if(storyZone){storyZone.style.top="";storyZone.style.height=""}
      return;
    }
    var W=box.clientWidth,H=box.clientHeight;
    if(!W||!H)return;
    var r=H/(W*1872/864); /* 1 = artwork ka natural aspect */
    var s1,s2,s3;
    if(r>=1){
      s1=1;s3=1;
      s2=1+(r-1)/0.216;
      if(s2>1.9){ /* bahut tall: baaki stretch teeno band me */
        var rest=r-(0.72+0.216*1.9+0.064);
        s2=1.9;s1=1+rest/0.784;s3=s1;
      }
    }else{
      var d=1-r;
      s2=clamp(1-d*2.4,0.32,1);
      s3=clamp(1-d*0.55,0.78,1);
      s1=(r-0.216*s2-0.064*s3)/0.72;
    }
    var t1=0.72*s1/r,t2=0.216*s2/r,t3=1-t1-t2;
    box.style.setProperty("--bh1",(t1*100)+"%");
    box.style.setProperty("--bh2",(t2*100)+"%");
    box.style.setProperty("--bh3",(t3*100)+"%");
    zones.forEach(function(z){
      z.el.style.top=(t1*(z.y/72)*100)+"%";
      z.el.style.height=(t1*(z.h/72)*100)+"%";
    });
    barZones.forEach(function(el){
      el.style.top=((t1+t2)*100)+"%";
      el.style.height=(t3*(6.2/6.4)*100)+"%";
    });
    /* STORY/GARAGE button road band (72–93.6%) me hain — v2.24 me
       unche (kam se kam 58px) taaki text bada saaf dikhe; chhoti
       screen par squeeze ke bawjud height px me pakki rehti hai,
       aur bottom bar se pehle khatam ho jati hai */
    var sgTop=(t1+t2*((73.5-72)/21.6))*100;
    var sgH=Math.max(58,t2*(8.2/21.6)*H);
    var sgMax=(t1+t2)*H-10-((sgTop/100)*H);
    if(sgH>sgMax)sgH=Math.max(50,sgMax);
    if(garageZone){
      garageZone.style.top=sgTop+"%";
      garageZone.style.height=sgH+"px";
    }
    if(storyZone){
      storyZone.style.top=sgTop+"%";
      storyZone.style.height=sgH+"px";
    }
  }
  fit();
  window.addEventListener("resize",fit);
  window.addEventListener("orientationchange",fit);
  if(window.visualViewport)window.visualViewport.addEventListener("resize",fit);
})();
