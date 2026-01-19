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
