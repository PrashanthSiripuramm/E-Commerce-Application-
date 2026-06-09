fetch("http://localhost:8080/api/products")
.then(response => response.json())
.then(products => {

let output = "";

products.forEach(product => {

output += `
<div class="card mt-3">
<div class="card-body">

<h4>${product.name}</h4>

<p>${product.description}</p>

<h5>₹${product.price}</h5>

</div>
</div>
`;

});

document.getElementById("productList").innerHTML = output;

});