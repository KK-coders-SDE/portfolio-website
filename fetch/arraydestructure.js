// Array destructuring example
let nums = [10, 20, 30, 40, 50];
let [ten, twenty, thirty, forty, fifty] = nums;
console.log(nums);
console.log(ten);
console.log(fifty);

// Object destructuring example
let emp = { name: 'johnny walker', id: 101, sal: 230000 };
let { id, name, sal } = emp;
console.log(name);
console.log(id);
console.log(sal);

// Fetch products from Fake Store API and populate table with images
document.addEventListener("DOMContentLoaded", () => {
  let tbody = document.querySelector("tbody");

  fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
      products.forEach(({ title, price, category, image }) => {
        tbody.innerHTML += `
          <tr>
            <td><img src="${image}" alt="${title}"></td>
            <td>${title}</td>
            <td>💲${price}</td>
            <td>${category}</td>
          </tr>
        `;
      });
    })
    .catch(error => {
      console.error("Error fetching products:", error);
      tbody.innerHTML = `<tr><td colspan="4">Failed to load products</td></tr>`;
    });
});
