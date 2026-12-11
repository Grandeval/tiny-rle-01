r=require('fs'),[i]=r.globSync('/input/*')
r.writeFileSync('/output/'+i.slice(7,-2)+'out',`${r.readFileSync(i)}`.replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))