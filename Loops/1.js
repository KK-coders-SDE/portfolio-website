let str=' ';
//for (let i=1;i<=10;i++){
//    for (let j=1;j<=4;j++){
//        document.writeln("   *   ")
//    }
//    document.writeln('<br>')
//}
for (let i=1;i<=10;i++){
    for(let j=0;j<=4;j++){
        str+=`   *   `;
    }
    str+='\n';
}
console.log(str);