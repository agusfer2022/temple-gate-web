// Arma assets/js/formulario.js. Los componentes traen textos en 30 idiomas: dejamos solo español e inglés.
import {build} from 'esbuild';
const idiomas={name:'idiomas',setup(b){b.onLoad({filter:/[\\/]intl[\\/].*[a-z]{2}-[A-Z]{2}\.m?js$/},a=>/(es-ES|en-US)\.m?js$/.test(a.path)?undefined:{contents:'export default {};',loader:'js'})}};
await build({entryPoints:['formulario.jsx'],outfile:'../assets/js/formulario.js',bundle:true,minify:true,format:'iife',target:['es2020','safari15'],jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},legalComments:'none',plugins:[idiomas]});
