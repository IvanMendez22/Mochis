import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
const dir=path.join(root,'productos');
const products=fs.readdirSync(dir).filter(f=>f.endsWith('.json')).map(f=>({...JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')),id:f.slice(0,-5)})).filter(p=>p.active!==false).sort((a,b)=>(a.order??999)-(b.order??999)||a.name.localeCompare(b.name));
for(const p of products){
 if(!/^[a-zA-Z0-9_-]+$/.test(p.id)||typeof p.name!=='string'||!p.name.trim()||typeof p.cat!=='string'||!p.cat.trim()||typeof p.price!=='number'||!Number.isFinite(p.price)||p.price<0||!Array.isArray(p.photos)||!p.photos.length)throw Error('Revisar artículo: '+p.id);
 for(const photo of p.photos){if(typeof photo!=='string'||!photo.startsWith('/fotos/')||photo.includes('..')||!fs.existsSync(path.join(root,'public',photo)))throw Error('Foto inválida o no encontrada: '+photo);}
 p.photos=p.photos.map(photo=>encodeURI(photo));
}
const data=JSON.stringify(products).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
const dist=path.join(root,'dist');fs.rmSync(dist,{recursive:true,force:true});fs.mkdirSync(dist);fs.cpSync(path.join(root,'public'),dist,{recursive:true});
const template=fs.readFileSync(path.join(root,'template.html'),'utf8');fs.writeFileSync(path.join(dist,'index.html'),template.replace('/*__PRODUCTS__*/[]',()=>data));
console.log('Catálogo publicado: '+products.length+' artículos activos.');
