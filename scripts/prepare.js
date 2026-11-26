const fs=require('fs'),path=require('path'),nm=p=>path.join('node_modules',p),out='www/tess';
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out+'/core',{recursive:true});fs.mkdirSync(out+'/lang',{recursive:true});
fs.copyFileSync(nm('tesseract.js/dist/tesseract.min.js'),out+'/tesseract.min.js');
fs.copyFileSync(nm('tesseract.js/dist/worker.min.js'),out+'/worker.min.js');
for(const f of fs.readdirSync(nm('tesseract.js-core')))if(/^tesseract-core.*lstm.*\.js$/.test(f))fs.copyFileSync(nm('tesseract.js-core/'+f),out+'/core/'+f);
const L=['4.0.0_best_int','4.0.0','4.0.0_fast'].map(d=>nm('@tesseract.js-data/ind/'+d+'/ind.traineddata.gz')).find(fs.existsSync);
if(!L)throw new Error('data bahasa tidak ditemukan');fs.writeFileSync(out+'/lang/ind.traineddata',require('zlib').gunzipSync(fs.readFileSync(L)));console.log('OCR lokal siap:',fs.readdirSync(out+'/core'));
