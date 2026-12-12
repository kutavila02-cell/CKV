// =============================
// CKV - GESTION DES PRODUITS
// =============================


// AJOUTER UN PRODUIT

const productForm = document.getElementById("productForm");


if (productForm) {


    productForm.addEventListener("submit", function(e){


        e.preventDefault();



        const product = {


            name: document.getElementById("productName").value,

            category: document.getElementById("productCategory").value,

            price: document.getElementById("productPrice").value,

            stock: document.getElementById("productStock").value,

            description: document.getElementById("productDescription").value


        };



        let products = JSON.parse(
            localStorage.getItem("products")
        ) || [];



        products.push(product);



        localStorage.setItem(
            "products",
            JSON.stringify(products)
        );



        alert("Produit ajouté avec succès ✅");



        window.location.href = "produits.html";



    });


}





// AFFICHER LES PRODUITS


const productList = document.getElementById("productList");


if(productList){



    let products = JSON.parse(
        localStorage.getItem("products")
    ) || [];



    products.forEach(function(product,index){



        let row = document.createElement("tr");



        row.innerHTML = `


        <td>${product.name}</td>


        <td>${product.category}</td>


        <td>${product.price} $</td>


        <td>${product.stock}</td>


        <td>

        <button onclick="deleteProduct(${index})">
        🗑 Supprimer
        </button>


        </td>


        `;



        productList.appendChild(row);



    });



}





// SUPPRIMER UN PRODUIT


function deleteProduct(index){


    let products = JSON.parse(
        localStorage.getItem("products")
    ) || [];



    products.splice(index,1);



    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );



    location.reload();



}
