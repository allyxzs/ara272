// pagina.ts — azul vidro profundo, cartões de par com setas de troca.
export const PAGINA = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 272 · Idiomas em Conversação</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;color:#f0f9ff;
background:radial-gradient(900px 520px at 88% -10%,#075985 0,transparent 60%),
radial-gradient(720px 460px at -10% 115%,#082f49 0,transparent 55%),#04121f;min-height:100vh}
header{display:flex;align-items:center;gap:14px;padding:22px 32px;flex-wrap:wrap}
.logo{width:52px;height:52px;border-radius:16px;background:linear-gradient(135deg,#38bdf8,#2563eb);
display:grid;place-items:center;font-weight:900;color:#04121f;font-size:18px}
h1{margin:0;font-size:28px}h1 span{color:#38bdf8}.sub{color:#7dd3fc;margin:2px 0 0}
.pills{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}
.pill{border:1px solid #0369a1;background:rgba(56,189,248,.13);color:#e0f2fe;
padding:8px 16px;border-radius:999px;font-size:14px}
.pill.on{background:#38bdf8;color:#04121f;font-weight:700}
main{padding:6px 32px 40px;max-width:1180px;margin:auto}
.vidro{background:rgba(186,230,253,.06);border:1px solid rgba(125,211,252,.3);
border-radius:26px;padding:24px;backdrop-filter:blur(8px)}
.heroi{display:grid;grid-template-columns:.8fr 1.2fr;gap:18px;margin:14px 0 22px}
@media(max-width:760px){.heroi{grid-template-columns:1fr}}
.numero{font-size:80px;font-weight:900;line-height:1;color:#38bdf8}
.rotulo{color:#7dd3fc;text-transform:uppercase;letter-spacing:.12em;font-size:12px}
.idioma{display:flex;align-items:center;gap:14px;padding:9px 0;border-bottom:1px solid rgba(186,230,253,.12)}
.idioma b{min-width:120px;text-transform:capitalize}
.barra{flex:1;height:11px;background:#0c2a42;border-radius:99px;overflow:hidden}
.barra i{display:block;height:100%;background:linear-gradient(90deg,#2563eb,#38bdf8);border-radius:99px}
h2{margin:28px 0 12px;font-size:20px}
.pares{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:16px}
.par{border-radius:24px;padding:22px;background:linear-gradient(160deg,rgba(56,189,248,.16),rgba(255,255,255,.03));
border:1px solid rgba(125,211,252,.32)}
.dupla{display:flex;align-items:center;justify-content:space-between;gap:10px}
.pessoa{text-align:center;flex:1}
.avatar{width:56px;height:56px;margin:0 auto 8px;border-radius:50%;display:grid;place-items:center;
font-size:22px;font-weight:900;color:#04121f;background:linear-gradient(135deg,#bae6fd,#38bdf8)}
.troca{font-size:30px;color:#38bdf8;font-weight:900}
.idiomas{text-align:center;font-weight:700;text-transform:capitalize;margin:12px 0 4px}
.pontos{font-size:13px;font-weight:800;background:#082f49;color:#7dd3fc;
padding:3px 11px;border-radius:99px}
.sessao{background:rgba(4,18,31,.55);border-radius:14px;padding:12px 14px;margin-top:14px;line-height:1.5}
.tema{display:inline-block;font-size:12px;font-weight:700;background:rgba(56,189,248,.18);
color:#bae6fd;padding:3px 10px;border-radius:99px;margin:8px 6px 0 0}
.alerta{background:rgba(251,191,36,.1);border:1px solid rgba(251,191,36,.42);
border-radius:16px;padding:12px 16px;margin:8px 0}
footer{color:#5b8db0;font-size:13px;padding:0 32px 28px;max-width:1180px;margin:auto}
</style></head><body>
<header><div class="logo">272</div>
<div><h1>Idiomas em <span>Conversação</span></h1>
<p class="sub">prática oral com parceiros de troca · local e privado</p></div>
<nav class="pills"><span class="pill on">pares</span><span class="pill">sessões</span>
<span class="pill">temas</span><span class="pill">idiomas</span></nav></header>
<main>
<section class="heroi">
<div class="vidro"><div class="rotulo">pares formados</div>
<div class="numero" id="pares-n">–</div><p class="sub" id="resumo"></p></div>
<div class="vidro"><div class="rotulo">idiomas na rede</div><div id="idiomas"></div></div>
</section>
<h2>Pares de troca e sessões sugeridas</h2>
<section class="pares" id="pares"></section>
<h2>Alertas</h2><section id="alertas"></section>
</main>
<footer>ARA 272 roda só em 127.0.0.1:2720. O pareamento é uma sugestão local —
ninguém é contatado automaticamente; combine horário e regras com seu par.</footer>
<script>
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
fetch("/api/demo").then(r=>r.json()).then(d=>{
  document.getElementById("pares-n").textContent=d.pares.length;
  document.getElementById("resumo").textContent=
    d.total_aprendizes+" aprendizes · "+d.sem_par.length+" aguardando par";
  const max=Math.max(...d.idiomas.map(i=>i.falantes+i.aprendendo));
  document.getElementById("idiomas").innerHTML=d.idiomas.map(i=>
    '<div class="idioma"><b>'+esc(i.idioma)+'</b>'+
    '<div class="barra"><i style="width:'+Math.round(100*(i.falantes+i.aprendendo)/max)+'%"></i></div>'+
    '<span class="sub">'+i.falantes+' fala · '+i.aprendendo+' aprende</span></div>').join("");
  document.getElementById("pares").innerHTML=d.pares.map(p=>
    '<article class="par"><div class="dupla">'+
    '<div class="pessoa"><div class="avatar">'+esc(p.a[0])+'</div><b>'+esc(p.a)+'</b></div>'+
    '<div class="troca">⇄</div>'+
    '<div class="pessoa"><div class="avatar">'+esc(p.b[0])+'</div><b>'+esc(p.b)+'</b></div></div>'+
    '<p class="idiomas">'+esc(p.idiomas)+' <span class="pontos">'+p.pontuacao+' pts</span></p>'+
    '<div class="sessao">🗓 '+esc(p.sessao_sugerida)+'<br>💬 tema: <b>'+esc(p.tema_sugerido)+'</b></div>'+
    p.temas_comuns.map(t=>'<span class="tema">'+esc(t)+'</span>').join("")+
    '</article>').join("");
  document.getElementById("alertas").innerHTML=d.alertas.length
    ? d.alertas.map(a=>'<div class="alerta">! '+esc(a)+'</div>').join("")
    : '<p class="sub">Todo mundo pareado, com horário em comum. 🎉</p>';
});
</script></body></html>
`;
