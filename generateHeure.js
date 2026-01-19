/**
 * generateHeure est un module de calcul automatique de l'heure
 */

// Je déclare la fonction qui retourne l'heure

function monHeure() {
    let date = new Date();
    let heure = date.getHours();
    let minute = date.getMinutes();
    let seconde = date.getSeconds();

    console.log("Coucou, je passe à la TV à ", heure,":", minute, "", seconde,);

    return { heure,minute,seconde} ;
}

/* Exporter ou exposer la fonction monHeure () 
parceque je veut la fonction depuis un autre fichier JS */

export default {
    monHeure

}