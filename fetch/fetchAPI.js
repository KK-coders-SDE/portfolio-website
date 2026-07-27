let cardscontainer = document.getElementById('cardscontainer');

async function fetchApi3() {
    let response = await fetch('https://fakestoreapi.com/products');
    let data = await response.json();
    data.map((object) => {
        cardscontainer.innerHTML += `<div class="card">
            <img src="${object.image}" alt="${object.title}" height="100" width="100">
            <h3>${object.title}</h3>
            <p>${object.description}</p>
            <p>$${object.price.toFixed(2)}</p>
            <button>Buy Now</button>
        </div>`
    })
}
fetchApi3();
