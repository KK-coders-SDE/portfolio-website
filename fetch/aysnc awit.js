let tbody=document.querySelector('tbody');
async function fetchAPI2(){
    let response=await fetch(`https://fakestoreapi.com/products`);
    let data=await response.json();
    data.map((object)=>{
     tbody.innerHTML+=  ` <tr>
       <td>${object.id}</td>
        <td>${object.login}</td>
        <td> <img height='100' width='100' src=${object.avatar_url}></td>  
       </tr>`
    }
)
}fetchAPI2()