const fotos = './assets/fotos/';
export const categoriasFoto = {Hojas:'hojas',Frutos:'frutos',Raíces:'raices',Hierbas:'hierbas',Otros:'hero-harvest'};
const hojas = ['Lechuga romana','Lechuga orejona','Espinaca','Acelga','Kale','Arúgula','Berro','Col rizada','Repollo','Col morada'];
const frutos = ['Jitomate saladette','Jitomate bola','Tomate verde','Chile poblano','Chile jalapeño','Chile serrano','Pimiento morrón','Calabacita','Pepino','Berenjena'];
const raices = ['Zanahoria','Betabel','Rábano','Nabo','Camote','Papa blanca','Papa roja','Cebolla blanca','Cebolla morada','Ajo'];
const hierbas = ['Cilantro','Perejil','Epazote','Albahaca','Hierbabuena','Romero','Tomillo','Orégano fresco','Eneldo','Cebollín'];
const otros = ['Brócoli','Coliflor','Apio','Espárrago','Alcachofa','Poro','Okra','Chayote','Elote','Nopal'];
const grupos = {Hojas:[hojas,'leafy'],Frutos:[frutos,'fruit'],Raíces:[raices,'root'],Hierbas:[hierbas,'herb'],Otros:[otros,'other']};
const similitudes = {'Fresa':'','Ejote':'','Jitomate cherry':'','Papa cambray':'Papa blanca','Lechuga francesa':'Lechuga orejona','Pimiento rojo':'Pimiento morrón','Repollo morado':'Col morada'};
export function fotografia(producto,categoria) {
    const [nombres,archivo]=grupos[categoria];
    const filtro=similitudes[producto] ?? producto;
    const i=filtro ? nombres.findIndex(nombre => filtro.startsWith(nombre)) : -1;
    if(i<0) {
      const general=({Fresa:'fruit-products-v1',Ejote:'hojas','Jitomate cherry':'frutos'})[producto]??categoriasFoto[categoria];
      return `background-image:url('${fotos+general}.webp');background-size:cover;background-position:center`;
    }
    return `background-image:url('${fotos+archivo}-products-v1.webp');background-size:500% auto;background-position:${i%5*25}% ${i<5?10:90}%`;
}
