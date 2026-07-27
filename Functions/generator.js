function * demo(){
    console.log("😂😂😂😂😂😂😂😂😂😂");
    yield "21 toppo salami";
    console.log("Hello Guys let start our Bakchodi section");
    yield "X/0";
    let y=prompt("enter the number:::")
    if(y>0){
        for(i=1;i<y;i++){
        for(j=0;j<y;j++){
        console.log("*"*j);    
        console.log("   ");
        }
            console.log(    );
        }
    }
    yield "👹👹"

}let gen=demo();
console.log(gen.next());
console.log(gen.next());
console.log(gen.next(5));