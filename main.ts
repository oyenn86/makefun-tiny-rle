p='/input/',f=require('fs'),[i]=f.readdirSync(p),
f.writeFileSync(`/output/${i.slice(0,-3)}.out`,(f.readFileSync(p+i)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
