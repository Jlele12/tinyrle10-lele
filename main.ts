F=require('fs'),i=F.readdirSync('/input')[0],o=F.readFileSync('/input/'+i)+'';F.writeFileSync('/output/'+i.slice(0,-3)+'.out',o.slice(o.indexOf("\n")+1).replace(/(.)\1*/g,m=>m.length+m[0]))
