```javascript
/* =====================================
   KRILIH.MA
   profil.js
===================================== */

// ============================
// Bouton Modifier le profil
// ============================

const editButton = document.getElementById("editProfile");

if (editButton) {

    editButton.addEventListener("click", () => {

        alert("Cette fonctionnalité sera disponible prochainement.");

    });

}

// ============================
// Données utilisateur (temporaire)
// ============================

const currentUser = {

    fullname: "Ahmed Benali",

    email: "ahmed@email.com",

    phone: "+212 6 12 34 56 78",

    city: "Rabat",

    annonces: 12,

    locations: 35,

    rating: 4.9

};

console.log("Utilisateur :", currentUser);

// ============================
// Fonction de déconnexion
// ============================

function logout() {

    const confirmation = confirm(
        "Voulez-vous vraiment vous déconnecter ?"
    );

    if (!confirmation) return;

    // Plus tard :
    // localStorage.removeItem("token");
    // sessionStorage.clear();

    window.location.href = "connexion.html";

}

// ============================
// Préparation du Backend
// ============================

async function loadProfile() {

    /*
    Plus tard :

    const response = await fetch("/api/profile", {

        headers:{

            Authorization:"Bearer " + token

        }

    });

    const user = await response.json();

    */

}

loadProfile();

// ============================
// Navigation clavier
// ============================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        console.log("Touche ESC");

    }

});

// ============================
// Initialisation
// ============================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Profil chargé.");

});
```
