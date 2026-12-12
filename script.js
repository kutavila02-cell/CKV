// ===== CKV PRODUITS =====


function enregistrerProduit(){


    let nom = document.getElementById("nomProduit").value;

    let categorie = document.getElementById("categorie").value;

    let prix = document.getElementById("prix").value;

    let stock = document.getElementById("stock").value;



    if(nom === "" || prix === "" || stock === ""){

        alert("Veuillez remplir les informations du produit");

        return;

    }



    let tableau = document.getElementById("listeProduits");



    let ligne = document.createElement("div");


    ligne.className = "row";


    ligne.innerHTML = `

        <span>${nom}</span>

        <span>${prix} $</span>

        <span>${stock} unités</span>

    `;



    tableau.appendChild(ligne);



    alert("Produit ajouté avec succès");


}
// =============================
// AJOUT PRODUIT CKV
// =============================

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


        let products = JSON.parse(localStorage.getItem("products")) || [];


        products.push(product);


        localStorage.setItem("products", JSON.stringify(products));


        alert("Produit ajouté avec succès ✅");


        window.location.href = "produits.html";


    });

}
