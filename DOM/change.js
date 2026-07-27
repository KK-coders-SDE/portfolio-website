//!content

//? targetele.innerText="" -- only targets the content which is visible
//?targetele.innerHtml="" -- only targets content + tags
//? targetele.textContent="" -- targets the content which is hidden as well 

let h1= document.querySelector("h1");
console.log(h1.innerText);
console.log(h1.innerHTML);
console.log(h1.textContent);

h1.innerText="heading";
console.log(h1.innerText);

//!Styles
// *h1.style.color="white";
// *h1.style.backgroundColor="blue";
// *h1.style.textAlign="creator";

h1.style.cssText="color:white; background-color:blue;text-align:center";
   
//!add thr attributes 
//? targetele.setAttributes('')
document.links[0].setAttribute('href',"https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_7hz2t19t5c_e&adgrpid=155259815513&hvpone=&hvptwo=&hvadid=815461303151&hvpos=&hvnetw=g&hvrand=9876290743806430475&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9062155&hvtargid=kwd-10573980&hydadcr=14453_2462831&gad_source=1");
document.links[0].height='200';
document.links[0].weight='200';

//!Remove attributes
//?targetedele.removedAttribute('attribute')
document.links[0].removeAttribute('href');

//!add the class name
//?target ele.className=''
//?targetele.classList=''
let p=document.querySelector('p');
p.className='test';
p.className='demo';
p.classList.add('test','demo');

//! remove() removes the class or specified token
p.classList.remove('test');

//!toggle-- removes the class list and returns true if it is present else return false
//* console.log(p.classList.toggle('test'));
p.classList.toggle('test');
p.classList.toggle('test');
console.log(p.classList.contains('test'));
console.log(p.classList.contains('demo'));

//! create an element
let li1=document.createElement('li');
let li2=document.createElement('li');
li1.innerText="Mango";
li2.innerText="apple";

//!Create children
//?Targetele.append()
//?targetele.apppendChild()

let ul=document.querySelector('ul');
//*ul.appendChild(li1)
//*ul.appendChild(li2)
ul.append(li1,li2);