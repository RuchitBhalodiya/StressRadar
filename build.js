const fs=require('fs')
for(const [name,file] of Object.entries({excel:'exceljs/dist/exceljs.min.js',csv:'papaparse/papaparse.min.js'})){
 fs.copyFileSync(require.resolve(file),'public/'+name+'.js')
 fs.copyFileSync('node_modules/'+file.split('/')[0]+'/LICENSE','public/'+name+'-LICENSE.txt')
}
