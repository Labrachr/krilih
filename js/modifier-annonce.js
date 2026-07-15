// ============================================
// KRILIH - modifier-annonce.js
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("editAnnonceForm");
    const previewBtn = document.getElementById("previewBtn");
    const deleteBtn = document.getElementById("deleteBtn");
    const fileInput = document.querySelector('input[type="file"]');

    // ==========================
    // Prévisualisation des images
    // ==========================

    if (fileInput) {

        const previewContainer = document.createElement("div");
        previewContainer.className = "image-preview";

        previewContainer.style.display = "flex";
        previewContainer.style.flexWrap = "wrap";
        previewContainer.style.gap = "10px";
        previewContainer.style.marginTop = "15px";

        fileInput.parentNode.appendChild(previewContainer);

        fileInput.addEventListener("change", function () {

            previewContainer.innerHTML = "";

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

                    img.style.width = "110px";
                    img.style.height = "110px";
                    img.style.objectFit = "cover";
                    img.style.borderRadius = "8px";
                    img.style.border = "2px solid #ddd";

                    previewContainer.appendChild(img);

                };

                reader.readAsDataURL(file);

            });

        });

    }

    // ==========================
    // Prévisualiser l'annonce
    // ==========================

    if (previewBtn) {

        previewBtn.addEventListener("click", function () {

            alert("Prévisualisation de l'annonce (simulation).");

        });

    }

    // ==========================
    // Sauvegarder
    // ==========================

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            alert("Les modifications ont été enregistrées avec succès.");

        });

    }

    // ==========================
    // Supprimer
    // ==========================

    if (deleteBtn) {

        deleteBtn.addEventListener("click", function () {

            const confirmation = confirm(
                "Voulez-vous vraiment supprimer cette annonce ?"
            );

            if (confirmation) {

                alert("Annonce supprimée.");

                // Plus tard :
                // fetch('/api/annonces/delete', {...})

            }

        });

    }

});