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
// ===== CKV GESTION PRODUITS =====


let produits = JSON.parse(localStorage.getItem("produits")) || [];



// Afficher les produits

function afficherProduits(){


    let liste = document.getElementById("productList");


    if(!liste) return;


    liste.innerHTML = "";


    produits.forEach((produit, index)=>{


        let ligne = document.createElement("tr");


        ligne.innerHTML = `

        <td>${produit.nom}</td>

        <td>${produit.categorie}</td>

        <td>${produit.prix} $</td>

        <td>${produit.stock}</td>

        <td>

        <button onclick="supprimerProduit(${index})">
        Supprimer
        </button>

        </td>

        `;


        liste.appendChild(ligne);


    });


}




// Ajouter un produit

function ajouterProduit(){


    let nom = document.getElementById("nomProduit").value;

    let categorie = document.getElementById("categorieProduit").value;

    let prix = document.getElementById("prixProduit").value;

    let stock = document.getElementById("stockProduit").value;



    if(nom==="" || prix==="" || stock===""){

        alert("Veuillez remplir les informations");

        return;

    }



    let nouveauProduit = {

        nom:nom,

        categorie:categorie,

        prix:prix,

        stock:stock

    };



    produits.push(nouveauProduit);



    localStorage.setItem(
        "produits",
        JSON.stringify(produits)
    );



    afficherProduits();



    alert("Produit ajouté avec succès");

}



// Supprimer un produit

function supprimerProduit(index){


    produits.splice(index,1);


    localStorage.setItem(
        "produits",
        JSON.stringify(produits)
    );


    afficherProduits();


}




// Recherche

function rechercherProduit(){


    let recherche =
    document.getElementById("rechercheProduit").value.toLowerCase();



    let lignes =
    document.querySelectorAll("#productList tr");



    lignes.forEach(ligne=>{


        ligne.style.display =
        ligne.textContent.toLowerCase().includes(recherche)
        ? ""
        : "none";


    });


}





// Charger automatiquement

document.addEventListener(
"DOMContentLoaded",
()=>{

    afficherProduits();

});
