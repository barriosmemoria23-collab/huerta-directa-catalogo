import { ofertas, solicitudes, categorias, filtrar } from './catalogo.mjs';
import { fotografia, categoriasFoto } from './fotos.mjs';

const q = id => document.getElementById(id);
const titulo = {oferta:"Cosecha en venta",solicitud:"Solicitud de compra"};
const cantidad = new Intl.NumberFormat("es-MX");
const moneda = new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:2});
const medida = {kg:"kg",piezas:"pieza",manojos:"manojo"};
const ui={buscar:q("buscar"),categoria:q("categoria"),municipio:q("municipio"),orden:q("orden"),tarjetas:q("tarjetas"),mas:q("mas"),estado:q("estado"),limpiar:q("limpiar"),ofertas:q("ofertas"),solicitudes:q("solicitudes"),detalle:q("detalle"),contenido:q("contenido-detalle")};
let tipo="oferta", limite=12, previo=null;
const todas=[...ofertas,...solicitudes];
const porId=new Map(todas.map(x=>[x.id,x]));
const lista=()=>tipo==="oferta"?ofertas:solicitudes;
const h = value => String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const magnitud=x=>`${cantidad.format(x.cantidad)} ${x.unidad}`;
const precio=x=>`${moneda.format(x.precio)} / ${medida[x.unidad]}`;
const metrica=x=> x.tipo==="oferta" ? ["Precio unitario",precio(x),"Disponible",volumen(x.cantidad-totalMov(movDe(x),()=>true),x)] : ["Volumen buscado",magnitud(x),"Frecuencia",x.frecuencia];
function detalles(x){
  const [a,b,c,d]=metrica(x);
  return `<dl><div><dt>${h(a)}</dt><dd>${h(b)}</dd></div><div><dt>${h(c)}</dt><dd>${h(d)}</dd></div></dl>`;
}

const estadosMov=[["acuerdo","Acuerdo confirmado"],["listo","Listo para recoger"],["camino","En camino"],["entregado","Entregado"]];
const estadoTexto=Object.fromEntries(estadosMov);
const pagos={pendiente:"Pendiente",revision:"Comprobante por revisar",confirmado:"Confirmado (simulado)"};
// Cada operación tiene un folio propio. Sus partes no se duplican al cambiar de estado.
const operaciones=[
 ["OP-101","HD-001","entregado",60,24,"confirmado","Productor","Productor","Aquixtla → Puebla"],
 ["OP-102","HD-001","camino",30,24,"revision","Transportista","Transportista","Aquixtla → Cholula"],
 ["OP-103","HD-002","acuerdo",18,15,"pendiente","Comprador","Productor","Atlixco → Puebla"],
 ["OP-104","HD-005","camino",32,43,"revision","Transportista","Transportista","Izúcar de Matamoros → Atlixco","SC-006"],
 ["OP-105","HD-005","listo",12,43,"pendiente","Comprador","Productor","Recogida en Izúcar de Matamoros"],
 ["OP-106","HD-003","entregado",180,17.5,"confirmado","Productor","Productor","Acatzingo → Puebla"],
 ["OP-107","SC-001","acuerdo",20,27,"pendiente","Comprador","Proveedor","Puebla"],
 ["OP-108","SC-002","entregado",30,16,"confirmado","Proveedor","Proveedor","Cholula"]
].map(([folio,publicacion,estado,volumen,unitario,pago,recoge,entrega,ruta,vinculada])=>({folio,publicacion,estado,volumen,unitario,pago,recoge,entrega,ruta,vinculada}));
const movDe=x=>operaciones.filter(o=>o.publicacion===x.id||o.vinculada===x.id);
const listaOpciones=(todos,extra="")=>'<option value="">'+todos+'</option>'+estadosMov.map(([id,label])=>'<option value="'+id+'">'+label+'</option>').join("")+extra;
const volumen=(n,x)=>cantidad.format(n)+" "+(n===1?(medida[x.unidad]??x.unidad):x.unidad);
const totalMov=(ops,test)=>ops.filter(test).reduce((n,o)=>n+o.volumen,0);
const marca=x=> movDe(x).length ? '<p class="mv-chip">Movimientos de ejemplo: '+movDe(x).length+'</p>' : '';
function fichaMov(o,x){
 const i=estadosMov.findIndex(([id])=>id===o.estado);
 const texto=[volumen(o.volumen,x)+" · "+moneda.format(o.unitario)+" por "+medida[x.unidad], "Recoge: "+o.recoge, "Entrega: "+o.entrega, "Recepción registrada en el ejemplo"];
 return '<article class="mv-card"><h4>'+h(o.folio)+' <span>'+h(estadoTexto[o.estado])+'</span></h4><p><strong>'+h(volumen(o.volumen,x))+' · '+h(moneda.format(o.volumen*o.unitario))+' MXN</strong> · '+h(o.ruta)+'</p><p>Pago: '+h(pagos[o.pago])+'</p><details><summary>Ver recorrido de '+h(o.folio)+'</summary><ol>'+estadosMov.map(([,label],k)=>'<li><strong>'+h(label)+'</strong> · '+(k<=i?h(texto[k]):'Pendiente')+'</li>').join("")+'</ol></details></article>';
}
function ponerMovimientos(x){
 const ops=movDe(x), entregado=totalMov(ops,o=>o.estado==="entregado"), enCurso=totalMov(ops,o=>o.estado!=="entregado"), libre=x.cantidad-entregado-enCurso;
 const esOferta=x.tipo==="oferta";
 ui.contenido.insertAdjacentHTML("beforeend",'<section class="mv" aria-labelledby="mv-titulo"><h3 id="mv-titulo">Movimientos de '+h(x.producto)+'</h3><p class="mv-note">Ejemplo de seguimiento. Las cantidades y pagos son ilustrativos.</p><dl class="mv-resumen">'+[[esOferta?"Lote inicial":"Solicitado en el ejemplo",x.cantidad],["Acordado, sin entregar",enCurso],["Entregado",entregado],[esOferta?"Sin comprometer":"Aún por acordar",libre]].map(([rotulo,n])=>'<div><dt>'+h(rotulo)+'</dt><dd>'+h(volumen(n,x))+'</dd></div>').join("")+'</dl>'+(ops.length?'<label>Filtrar movimientos<select id="mv-estado">'+listaOpciones("Todos los estados")+'</select></label>':'')+'<div id="mv-lista" class="mv-lista" role="region" aria-label="Movimientos filtrados"></div><p class="mv-note" id="mv-cuenta" role="status"></p></section>');
 const selector=q("mv-estado");
 function pintarMov(){
   const visibles=selector?.value?ops.filter(o=>o.estado===selector.value):ops;
   q("mv-lista").innerHTML=visibles.map(o=>fichaMov(o,x)).join("");
   q("mv-cuenta").textContent=visibles.length?(visibles.length===1?"1 movimiento":visibles.length+" movimientos"):(ops.length?"No hay movimientos en este estado.":"Esta publicación aún no tiene movimientos.");
 }
 selector?.addEventListener("change",pintarMov);
 if(selector&&estadoCatalogo.value&&ops.some(o=>o.estado===estadoCatalogo.value))selector.value=estadoCatalogo.value;
 pintarMov();
}
const estadoCatalogo=q("movimiento-estado");
estadoCatalogo.innerHTML=listaOpciones("Cualquier estado",'<option value="sin">Sin movimientos</option>');

function tarjeta(x,i) {
  const localidad=x.perfil?`${x.perfil} · ${x.municipio}`:x.municipio;
  return `<article class="tarjeta"><div class="ilustracion" style="${h(fotografia(x.producto,x.categoria))}"><span class="tipo">${titulo[x.tipo]}</span></div><div class="cuerpo"><div class="linea">${h(x.categoria)}</div><h3>${h(x.producto)}</h3><p class="meta">${h(localidad)}</p>${detalles(x)}${marca(x)}<button class="detalle-btn" type="button" aria-label="Ver detalle: ${h(x.producto)}" data-id="${h(x.id)}">Ver detalle <span aria-hidden="true">↗</span></button></div></article>`;
}
for(const cat of categorias) ui.categoria.add(new Option(cat,cat));
ui.ofertas.querySelector("span").textContent=ofertas.length;
ui.solicitudes.querySelector("span").textContent=solicitudes.length;

function prepararFiltros() {
  const anterior=ui.municipio.value;
  ui.municipio.replaceChildren(new Option("Todos los municipios",""));
  const municipios=[...new Set(lista().map(x=>x.municipio))].sort((a,b)=>a.localeCompare(b,"es-MX"));
  for(const m of municipios) ui.municipio.add(new Option(m,m));
  if(municipios.includes(anterior))ui.municipio.value=anterior;
  const orden=ui.orden.value;
  ui.orden.replaceChildren(new Option("Destacados","destacados"),new Option("Producto A–Z","producto"));
  ui.orden.add(tipo==="oferta"?new Option("Precio unitario menor","precio"):new Option("Volumen por unidad","volumen"));
  if([...ui.orden.options].some(o=>o.value===orden))ui.orden.value=orden;
}
function pintar(){
  const f=estadoCatalogo.value;
  const r=filtrar(lista(),ui.buscar.value,ui.categoria.value,ui.municipio.value,ui.orden.value).filter(x=>!f||(f==="sin"?!movDe(x).length:movDe(x).some(o=>o.estado===f)));
  const n=Math.min(limite,r.length);
  const singular=tipo==="oferta"?"cosecha":"solicitud";
  const plural=tipo==="oferta"?"cosechas":"solicitudes";
  ui.estado.textContent=r.length===1?`1 ${singular}`:n===r.length?`${n} ${plural}`:`${n} de ${r.length} ${plural}`;
  ui.tarjetas.innerHTML=n?r.slice(0,n).map(tarjeta).join(""):`<p class="vacio">No encontramos coincidencias. Prueba con otro producto o limpia los filtros.</p>`;
  ui.mas.hidden=r.length<=n;
  ui.limpiar.hidden=!(ui.buscar.value||ui.categoria.value||ui.municipio.value||ui.orden.value!=="destacados"||estadoCatalogo.value);
}
const filtrarVista=()=>{limite=12;pintar();};
ui.buscar.addEventListener("input",filtrarVista);
for (const s of [ui.categoria,ui.municipio,ui.orden,estadoCatalogo]) s.addEventListener("change",filtrarVista);
ui.limpiar.addEventListener("click",()=>{ui.buscar.value="";ui.categoria.value="";ui.municipio.value="";ui.orden.value="destacados";estadoCatalogo.value="";filtrarVista();ui.buscar.focus();});
function elegir(nuevo){
  if(nuevo===tipo)return;
  tipo=nuevo; ui.ofertas.setAttribute("aria-pressed",nuevo==="oferta");ui.solicitudes.setAttribute("aria-pressed",nuevo==="solicitud");
  prepararFiltros();filtrarVista();
}
ui.ofertas.addEventListener("click",()=>elegir("oferta"));
ui.solicitudes.addEventListener("click",()=>elegir("solicitud"));
ui.mas.addEventListener("click",()=>{const antes=limite;limite+=12;pintar();ui.tarjetas.querySelectorAll(".detalle-btn")[antes]?.focus();});
ui.tarjetas.addEventListener("click",ev=>{
  const boton=ev.target.closest("button[data-id]");
  if(!boton)return;
  const x=porId.get(boton.dataset.id); if(!x)return;
  previo=boton;
  ui.contenido.innerHTML=`<p class="linea">${h(titulo[x.tipo])} · ${h(x.categoria)}</p><h2 id="titulo-detalle">${h(x.producto)}</h2><p class="meta">${h(x.perfil?`${x.perfil} · ${x.municipio}`:x.municipio)}</p>${detalles(x)}<p class="detalle-nota">${h(x.nota)}</p>`;
  ponerMovimientos(x);
  ui.detalle.showModal();
});
ui.detalle.addEventListener("close",()=>previo?.focus());
prepararFiltros();pintar();

const galeria=q("galeria");
for(const [i,cat] of ["Hojas","Frutos","Raíces","Hierbas","Otros"].entries()){
  const boton=document.createElement("button"); boton.type="button";
  boton.innerHTML=`<img src="./assets/fotos/${categoriasFoto[cat]}.webp" alt="" loading="lazy"><span class="galeria-numero">0${i+1}</span><span class="galeria-nombre">${h(cat)} <b aria-hidden="true">↗</b></span>`;
  boton.addEventListener("click",()=>{
    elegir("oferta"); ui.buscar.value=""; ui.municipio.value=""; ui.categoria.value=cat; ui.orden.value="destacados"; estadoCatalogo.value=""; filtrarVista(); q("catalogo").scrollIntoView();
  });
  galeria.append(boton);
}
q("buscar-portada").addEventListener("submit",ev=>{
  ev.preventDefault();
  elegir("oferta"); ui.categoria.value=""; ui.municipio.value=""; ui.buscar.value=q("producto-portada").value; estadoCatalogo.value=""; filtrarVista(); q("catalogo").scrollIntoView();
});
document.querySelectorAll("[data-vista]").forEach(a=>a.addEventListener("click",()=>elegir(a.dataset.vista)));

q("total-cosechas").textContent=ofertas.length; q("total-solicitudes").textContent=solicitudes.length;

