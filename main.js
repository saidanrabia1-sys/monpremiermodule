/**
 * Ici je réunirai tous les modules de mon projet
 */

// J'importe la fonction monHeure()
import generateHeure from "./generateHeure.js";

console.log("main - mon Heure : ", generateHeure.monHeure());


let heureActuelle = document.querySelector("#heure");

let temps = generateHeure.monHeure();

let heureComplet = `${temps.heure}h ${temps.minute}m ${temps.seconde}s`;
heureActuelle.textContent = heureComplet;

console.log("Main - mon heure : ", heureComplet);


/**
 * Ici, je réunirai tous les modules de mon projet
 */

// J'importe le module utilisateur
import utilisateur from "./user.js";

// Je récupère l'élément HTML existant
let affichage = document.querySelector("#utilisateur");

// Je récupère les informations de l'utilisateur
let user = utilisateur;

// Je formate l'affichage (je choisie dans quelle ordre je range les utilisateur)
let infosUtilisateur = `
Nom : ${user.nom}
Prénom : ${user.prenom}
Email : ${user.email}
`;

// J'affiche dans le DOM
affichage.textContent = infosUtilisateur;

console.log("Main - utilisateur :", infosUtilisateur);
