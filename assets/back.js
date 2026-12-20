/* Deutsch Creator Lab — рядок «← Zurück» над уроком. Лише на сайті (sophia737-deutsch.github.io);
   у Claude/Artifacts/локально нічого не додає. Підключення в уроці: <script src="/assets/back.js" defer></script>
   Повертає на план підручника (/#bf-a21 тощо) за назвою папки уроку. */
(function(){
  if(location.hostname!=='sophia737-deutsch.github.io'||document.getElementById('dcl-back'))return;
  var books={'bf-a11':'Beste Freunde PLUS A1.1','bf-a12':'Beste Freunde PLUS A1.2','bf-a21':'Beste Freunde PLUS A2.1','bf-a22':'Beste Freunde PLUS A2.2','bf-b11':'Beste Freunde PLUS B1.1','gi-a12':'Gute Idee! A1.2','gi-a22':'Gute Idee! A2.2','gi-b11':'Gute Idee! B1.1'};
  var m=location.pathname.match(/\/lessons\/([a-z]{2}-[a-z]\d{2})/),id=m&&books[m[1]]?m[1]:'',href='/'+(id?'#'+id:'#library');
  var css='#dcl-back{display:flex;align-items:center;gap:12px;min-height:44px;padding:4px 16px;background:#F5F0E8;border-bottom:1px solid #E3D8CB;font:600 15px/1.2 Manrope,Arial,"Segoe UI",sans-serif;color:#292520;position:relative;z-index:50;color-scheme:light}'+
    '#dcl-back a{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:6px 14px;border:1.5px solid #761B2A;border-radius:999px;background:#FFFFFF;color:#761B2A;text-decoration:none;font-weight:700;white-space:nowrap}'+
    '#dcl-back a:hover{background:#761B2A;color:#FFFFFF}#dcl-back a:focus-visible{outline:3px solid #761B2A;outline-offset:2px}'+
    '#dcl-back span{color:#6D645C;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}'+
    '@media(max-width:480px){#dcl-back{padding:4px 10px}#dcl-back span{display:none}}@media print{#dcl-back{display:none!important}}';
  function add(){
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var bar=document.createElement('nav');bar.id='dcl-back';bar.setAttribute('aria-label','Zurück zur Übersicht');
    bar.innerHTML='<a href="'+href+'">← Zurück</a><span>Deutsch Creator Lab'+(id?' · '+books[id]:'')+'</span>';
    bar.firstChild.addEventListener('click',function(e){
      var r=document.referrer;
      if(r&&r.indexOf(location.origin+'/')===0&&r.indexOf('/lessons/')<0&&history.length>1){e.preventDefault();history.back()}
    });
    document.body.insertBefore(bar,document.body.firstChild);
  }
  document.body?add():document.addEventListener('DOMContentLoaded',add);
})();
