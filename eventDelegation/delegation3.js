let lodu1=document.querySelector('cardsContainer');
let lodu2=document.querySelector('sup');
let dingo=document.querySelector('supply');
let num=0;
supply.innerText=num;
//event delegation on container using if statement
cardContainer.addEventListener("click",(e)=>{
    (e.target.tagName=="BUTTON"&&e.target.innerText=="Add to Cart")&&(supply.innerText=++num);
})