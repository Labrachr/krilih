// ================================
// KRILIH.MA
// inscription.js
// ================================

const form = document.getElementById("registerForm");

const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const city = document.getElementById("city");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");

// ================================
// Messages d'erreur
// ================================

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const cityError = document.getElementById("cityError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const termsError = document.getElementById("termsError");

// ================================
// Expressions régulières
// ================================

const emailRegex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const phoneRegex =
/^(?:\+212|0)(6|7)[0-9]{8}$/;

// ================================

function clearErrors(){

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    cityError.textContent = "";
    passwordError.textContent = "";
    confirmError.textContent = "";
    termsError.textContent = "";

}

// ================================

form.addEventListener("submit", function(e){

    e.preventDefault();

    clearErrors();

    let valid = true;

    // ========================
    // Nom
    // ========================

    if(fullname.value.trim() === ""){

        nameError.textContent =
        "Veuillez saisir votre nom.";

        valid = false;

    }

    // ========================
    // Email
    // ========================

    if(email.value.trim() === ""){

        emailError.textContent =
        "Veuillez saisir votre adresse e-mail.";

        valid = false;

    }

    else if(!emailRegex.test(email.value)){

        emailError.textContent =
        "Adresse e-mail invalide.";

        valid = false;

    }

    // ========================
    // Téléphone
    // ========================

    if(phone.value.trim() === ""){

        phoneError.textContent =
        "Veuillez saisir votre numéro.";

        valid = false;

    }

    else if(!phoneRegex.test(phone.value)){

        phoneError.textContent =
        "Numéro marocain invalide.";

        valid = false;

    }

    // ========================
    // Ville
    // ========================

    if(city.value === ""){

        cityError.textContent =
        "Veuillez choisir une ville.";

        valid = false;

    }

    // ========================
    // Mot de passe
    // ========================

    if(password.value.length < 8){

        passwordError.textContent =
        "Minimum 8 caractères.";

        valid = false;

    }

    // ========================
    // Confirmation
    // ========================

    if(confirmPassword.value !== password.value){

        confirmError.textContent =
        "Les mots de passe ne correspondent pas.";

        valid = false;

    }

    // ========================
    // Conditions
    // ========================

    if(!terms.checked){

        termsError.textContent =
        "Vous devez accepter les conditions.";

        valid = false;

    }

    // ========================
    // Succès
    // ========================

    if(valid){

        const user = {

            fullname: fullname.value.trim(),

            email: email.value.trim(),

            phone: phone.value.trim(),

            city: city.value,

            password: password.value

        };

        console.log(user);

        alert("Compte créé avec succès !");

        form.reset();

    }

});