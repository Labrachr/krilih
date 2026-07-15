// ===============================
// KRILIH - CONTACT.JS
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".contact-form");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const nom = form.querySelector('input[type="text"]').value.trim();
        const email = form.querySelector('input[type="email"]').value.trim();
        const sujet = form.querySelectorAll('input[type="text"]')[1].value.trim();
        const message = form.querySelector("textarea").value.trim();

        if (!nom || !email || !sujet || !message) {
            alert("Veuillez remplir tous les champs.");
            return;
        }

        if (!isValidEmail(email)) {
            alert("Adresse email invalide.");
            return;
        }

        alert(
`Merci ${nom} !

Votre message a bien été enregistré.

Sujet : ${sujet}

Nous vous répondrons dans les plus brefs délais.`
        );

        form.reset();

    });

});

// ===============================
// Validation Email
// ===============================

function isValidEmail(email) {

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}