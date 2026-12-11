f=require('fs'),[d]=f.readdirSync(i='/input/'),t=''+f.readFileSync(i+d)
f.writeFileSync('/output/'+d.slice(0,-2)+'out',t.replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))