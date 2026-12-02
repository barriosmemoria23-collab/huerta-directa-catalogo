// Contenido editorial ficticio, separado de cualquier inventario o cuenta real.
const grupos = ["Frutos","Hojas","Raíces","Hierbas","Otros"];
const fila = [
["Jitomate saladette",0,"Aquixtla",96,"kg",24,"tomate","Cajas ventiladas de 8 kg. Fruto firme, para salsas y cocina diaria."],
["Lechuga romana",1,"Atlixco",48,"piezas",15,"hoja","Cogollos medianos, disponibles para recolección en caja."],
["Zanahoria criolla",2,"Acatzingo",180,"kg",17.5,"raiz","Raíz mediana a granel. Buena para sopas y cocina de volumen."],
["Cilantro fresco",3,"Cholula",72,"manojos",9,"hierba","Manojos flexibles para resurtido de cocina o mercado."],
["Chile poblano",0,"Izúcar de Matamoros",54,"kg",43,"verde","Chile fresco mediano, ideal para asar y rellenar."],
["Brócoli",4,"Tecamachalco",130,"kg",26,"crucifera","Cabezas medianas; disponible en lotes surtidos."],
["Espinaca baby",1,"Huejotzingo",18,"kg",48,"hoja"],
["Pepino persa",0,"Atlixco",84,"kg",25,"verde"],
["Cebolla morada",2,"San Martín Texmelucan",95,"kg",31,"bulbo"],
["Albahaca morada",3,"Cholula",23,"manojos",19,"hierba"],
["Coliflor",4,"Acatzingo",64,"piezas",23,"crucifera"],
["Elote blanco",4,"Huejotzingo",210,"piezas",7,"maiz"],
["Calabacita italiana",0,"Atlixco",120,"kg",22,"verde"],
["Repollo morado",1,"Tecamachalco",32,"piezas",26,"bulbo"],
["Papa cambray",2,"Zacatlán",82,"kg",34,"raiz"],
["Epazote",3,"Acatzingo",14,"manojos",12,"hierba"],
["Pimiento rojo",0,"Tehuacán",38,"kg",56,"tomate"],
["Arúgula",1,"Cholula",11,"kg",62,"hoja"],
["Betabel",2,"Acatzingo",42,"kg",24,"bulbo"],
["Perejil liso",3,"Atlixco",56,"manojos",10,"hierba"],
["Nopal limpio",4,"Tehuacán",29,"kg",32,"verde"],
["Tomate verde",0,"Aquixtla",155,"kg",23,"verde"],
["Acelga arcoíris",1,"Huejotzingo",26,"manojos",16,"hoja"],
["Rábano rojo",2,"Cholula",28,"manojos",15,"bulbo"],
["Romero fresco",3,"Zacatlán",17,"manojos",18,"hierba"],
["Chayote",4,"Izúcar de Matamoros",145,"kg",18,"verde"],
["Berenjena morada",0,"Tecamachalco",19,"kg",41,"bulbo"],
["Kale",1,"Atlixco",12,"kg",53,"hoja"],
["Camote naranja",2,"Tehuacán",75,"kg",29,"raiz"],
["Hierbabuena",3,"San Martín Texmelucan",36,"manojos",12,"hierba"],
["Ejote",4,"Huejotzingo",47,"kg",33,"verde"],
["Fresa",0,"Zacatlán",24,"kg",77,"tomate"],
["Lechuga orejona",1,"Acatzingo",74,"piezas",12,"hoja"],
["Ajo morado",2,"Tecamachalco",13,"kg",89,"bulbo"],
["Orégano fresco",3,"Aquixtla",9,"manojos",20,"hierba"],
["Apio",4,"Atlixco",45,"piezas",20,"hoja"],
["Chile serrano",0,"Izúcar de Matamoros",61,"kg",36,"verde"],
["Poro",4,"Zacatlán",21,"kg",30,"hierba"],
["Tomillo limón",3,"Cholula",15,"manojos",21,"hierba"],
["Papa roja",2,"Aquixtla",215,"kg",25,"raiz"],
["Lechuga francesa",1,"Huejotzingo",34,"piezas",17,"hoja"],
["Jitomate cherry",0,"Atlixco",16,"kg",59,"tomate"],
];
const pedidos = [
["Jitomate bola",0,"Puebla",60,"kg","Cocina de barrio","Cada semana","Fruto maduro, firme y parejo para servicio de comidas.","tomate"],
["Lechuga orejona",1,"Cholula",35,"piezas","Bar de ensaladas","Dos veces por semana","Piezas medianas; se prioriza consistencia entre entregas.","hoja"],
["Zanahoria",2,"San Martín Texmelucan",240,"kg","Comedor colectivo","Quincenal","Surtido a granel. Se aceptan calibres mixtos.","raiz"],
["Albahaca fresca",3,"Puebla",8,"manojos","Pizzería artesanal","Cada semana","Manojos frescos para salsas y acabado de plato.","hierba"],
["Brócoli",4,"Tehuacán",85,"kg","Servicio de banquetes","Por evento","Cabezas medianas. Se prefiere entrega por la mañana.","crucifera"],
["Chile poblano",0,"Atlixco",32,"kg","Cocina regional","Cada semana","Piezas medianas regulares, aptas para relleno.","verde"],
["Espinaca",1,"Puebla",18,"kg","Tienda de alimentos","Semanal","Hojas enteras para exhibición refrigerada.","hoja"],
["Cebolla blanca",2,"Acatzingo",200,"kg","Cocina de producción","Quincenal","Cebolla seca y limpia, tamaño mediano.","bulbo"],
["Cilantro",3,"Izúcar de Matamoros",50,"manojos","Puesto de comida","Dos veces por semana","Manojos chicos para surtido frecuente.","hierba"],
["Elote blanco",4,"Huejotzingo",125,"piezas","Mercado vecinal","Fin de semana","Piezas frescas, tamaño medio.","maiz"],
["Pepino persa",0,"Cholula",21,"kg","Cocina de temporada","Cada semana","Calibre chico o mediano.","verde"],
["Acelga",1,"Zacatlán",19,"manojos","Comercio de barrio","Cada semana","Manojos de tamaño uniforme, hojas sin daño visible.","hoja"],
["Papa blanca",2,"Tecamachalco",310,"kg","Mayorista regional","Quincenal","Lote de tamaño mediano; se prioriza volumen.","raiz"],
["Epazote",3,"Tehuacán",12,"manojos","Cocina tradicional","Según temporada","Manojo pequeño sin tallos secos.","hierba"],
["Nopal limpio",4,"Puebla",24,"kg","Cocina de desayunos","Cada semana","Sin espinas y listo para picar.","verde"],
["Calabacita",0,"Atlixco",40,"kg","Cocina comunitaria","Cada semana","Tamaño chico o mediano.","verde"],
["Repollo morado",1,"San Martín Texmelucan",27,"piezas","Lonchería","Quincenal","Piezas de tamaño regular; se acepta lote mixto.","bulbo"],
["Camote naranja",2,"Zacatlán",52,"kg","Panadería local","Por lote","Raíces medianas para horneado y puré.","raiz"],
];
export const categorias = grupos;
export const ofertas = fila.map(([producto,g,municipio,cantidad,unidad,precio,arte,nota],i)=>({id:`HD-${String(i+1).padStart(3,"0")}`,producto,categoria:grupos[g],municipio,cantidad,unidad,precio,arte,nota:nota??"Cosecha de temporada. Consulta en esta ficha la presentación y volumen del lote.",tipo:"oferta"}));
export const solicitudes = pedidos.map(([producto,g,municipio,cantidad,unidad,perfil,frecuencia,nota,arte],i)=>({id:`SC-${String(i+1).padStart(3,"0")}`,producto,categoria:grupos[g],municipio,cantidad,unidad,perfil,frecuencia,nota,arte,tipo:"solicitud"}));
export const normaliza = s=>s.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase().trim();
export function filtrar(items, q="", categoria="", municipio="", orden="destacados") {
 const tokens=normaliza(q).split(/\s+/).filter(Boolean);
 const r=items.filter(x=>(!categoria||x.categoria===categoria)&&(!municipio||x.municipio===municipio)&&tokens.every(t=>normaliza([x.producto,x.categoria,x.municipio,x.perfil??""].join(" ")).includes(t)));
 if(orden==="producto")r.sort((a,b)=>a.producto.localeCompare(b.producto,"es-MX"));
 if(orden==="precio")r.sort((a,b)=>(a.precio??Infinity)-(b.precio??Infinity));
 if(orden==="volumen"){const u={kg:0,piezas:1,manojos:2};r.sort((a,b)=>u[a.unidad]-u[b.unidad]||b.cantidad-a.cantidad);}
 return r;
}
