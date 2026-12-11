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
