let s="";process.stdin.on("data",d=>s+=d).on("end",()=>process.stdout.write(s.split`
`.map(l=>[...l].reverse().join("")).join`
`));
