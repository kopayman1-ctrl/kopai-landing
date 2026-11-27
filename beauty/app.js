// KOP.A.I – JS מינימלי: שליחת הטופס לוואטסאפ + צל בכותרת. אין backend.
(function(){
  var f=document.getElementById('lead-form');
  if(!f)return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(f), wa=f.getAttribute('data-wa');
    var t='שלום, הגעתי מהאתר.\nשם: '+(d.get('name')||'')+'\nטלפון: '+(d.get('phone')||'')+
      (d.get('topic')?'\nנושא: '+d.get('topic'):'')+(d.get('msg')?'\nהודעה: '+d.get('msg'):'');
    window.open('https://wa.me/'+wa+'?text='+encodeURIComponent(t),'_blank','noopener');
  });
})();
