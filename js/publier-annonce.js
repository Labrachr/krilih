// ==============================
// KRILIH - publier-annonce.js
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("annonceForm");

    if (!form) return;

    const fileInput = form.querySelector('input[type="file"]');

    // Création de la zone d'aperçu des images
    const preview = document.createElement("div");
    preview.className = "image-preview";
    fileInput.parentNode.appendChild(preview);

    // Aperçu des images sélectionnées
    fileInput.addEventListener("change", () => {

        preview.innerHTML = "";

        const files = Array.from(fileInput.files);

        if (files.length > 10) {
            alert("Vous pouvez sélectionner au maximum 10 images.");
            fileInput.value = "";
            return;
        }

        files.forEach(file => {

            if (!file.type.startsWith("image/")) return;

            const reader = new FileReader();

            reader.onload = function (e) {

                const img = document.createElement("img");

                img.src = e.target.result;
                img.alt = file.name;

                preview.appendChild(img);

            };

            reader.readAsDataURL(file);

        });

    });

    // Publication
    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Votre annonce est prête à être envoyée au serveur.");

    });

    // Brouillon
    const draftBtn = form.querySelector('button[type="button"]');

    draftBtn.addEventListener("click", () => {

        alert("Brouillon enregistré (simulation).");

    });

});