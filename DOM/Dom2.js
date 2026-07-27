// document.images → targets all <img> tags in the file
// returns HTMLCollection, access via index starting from 0
let images = document.images;
console.log(images);
for (let i = 0; i < images.length; i++) {
    console.log(images[i]);
}

// document.links → targets all <a> (anchor) tags
// returns HTMLCollection, access via index
let links = document.links;
console.log(links);
for (let i = 0; i < links.length; i++) {
    console.log(links[i]);
}

// document.forms → targets all <form> tags
// returns HTMLCollection, access via index
let forms = document.forms[0]; // first form
console.log(forms);

// document.body → targets <body> tag directly
let body = document.body;
console.log(body);

// document.URL → gives current page URL
console.log("URL via DOM:", document.URL);

// document.baseURI → gives base URI of document
console.log(document.baseURI);

// window.location.href → gives full URL of current page
console.log(window.location.href);

// document.getElementById() → targets element by ID (returns single element, not collection)
let x = document.getElementById('Lodu');
console.log(x);

// document.getElementsByClassName() → targets elements by class name
// returns HTMLCollection, access via index
let y = document.getElementsByClassName('myClass');
console.log(y);
for (let i = 0; i < y.length; i++) {
    console.log(y[i]);
}

// document.getElementsByTagName() → targets elements by tag name
// returns HTMLCollection, access via index
let z = document.getElementsByTagName('p'); // example: all <p> tags
console.log(z);
for (let i = 0; i < z.length; i++) {
    console.log(z[i]);
}

// document.querySelector() → targets first matching element (CSS selector)
// returns single element
let q = document.querySelector('.myClass');
console.log(q);

// document.querySelectorAll() → targets all matching elements (CSS selector)
// returns NodeList, access via index
let qAll = document.querySelectorAll('div');
console.log(qAll);
qAll.forEach(el => console.log(el));
let targetedEle.innerHtml=
