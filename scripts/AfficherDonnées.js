//***********************Fichier de display des données dans la page panier*********************************************


function afficherPanier() {
    let zoneNombreAfficher = document.getElementById("panierNombre");
    let nombreAffiche = 0;

    if (sessionStorage.length > 1) {
        
        let panierMessageAccueil = document.getElementById("panierMessageAccueil");
        panierMessageAccueil.classList.remove("d-none");
        let panierMessageParDefaut = document.getElementById("panierMessageParDefaut");
        panierMessageParDefaut.classList.add("d-none");


        if (sessionStorage.getItem("serviceDomaine")=="design") {

            nombreAffiche +=1;

            let iconPlace1 = document.getElementById("iconPlace1");
            iconPlace1.setAttribute("class", "bi bi-person-rolodex fs-1 icon");

            let billetTitre1 = document.getElementById("billetTitre1");
            billetTitre1.innerHTML = "Informations du service de design";

            let ConteneurDetaille1 = document.getElementById("ConteneurDetaille1");
            ConteneurDetaille1.setAttribute("class", "dropdown-menu position-static d-flex flex-column flex-lg-row align-items-stretch justify-content-start p-3 rounded-3 shadow-lg");
        
            let firstname1 = sessionStorage.getItem("firstname1");
            let lastname1 = sessionStorage.getItem("lastname1");
            let domaine1 = sessionStorage.getItem("domaine1");
            let categorie1 = sessionStorage.getItem("categorie1");
            let nombre1 = sessionStorage.getItem("nombre1");
            let deadline1 = sessionStorage.getItem("deadline1");


            let nomAffichage1 = document.getElementById("nomAffichage1");
            nomAffichage1.innerHTML = firstname1;

            let prenomAffichage1 = document.getElementById("prenomAffichage1");
            prenomAffichage1.innerHTML = lastname1;

            let domaineAffichage1 = document.getElementById("domaineAffichage1");
            domaineAffichage1.innerHTML = domaine1;

            let categorieAffichage1 = document.getElementById("categorieAffichage1");
            categorieAffichage1.innerHTML = categorie1;


            let deadlineAffichage1 = document.getElementById("deadlineAffichage1");
            deadlineAffichage1.innerHTML = deadline1;

            let nombreAffichage1 = document.getElementById("nombreAffichage1");
            nombreAffichage1.innerHTML = nombre1 + " exemplaires" ;

        }


        if (sessionStorage.getItem("serviceDomaine2") == "developpement") {
            nombreAffiche +=1;

            let iconPlace2 = document.getElementById("iconPlace2");
            iconPlace2.setAttribute("class", "bi bi-window fs-1 icon");
        
            let billetTitre2 = document.getElementById("billetTitre2");
            billetTitre2.innerHTML = "Informations du service d'informatique";
            
            let ConteneurDetaille2 = document.getElementById("ConteneurDetaille2");
            ConteneurDetaille2.setAttribute("class", "dropdown-menu position-static d-flex flex-column flex-lg-row align-items-stretch justify-content-start p-3 rounded-3 shadow-lg");
        
            let firstname2 = sessionStorage.getItem("firstname2");
            let lastname2 = sessionStorage.getItem("lastname2");
            let domaine2 = sessionStorage.getItem("domaine2");
            let categorie2 = sessionStorage.getItem("categorie2");
            let nombre2 = sessionStorage.getItem("nombre2");
            let deadline2 = sessionStorage.getItem("deadline2");

            let nomAffichage2 = document.getElementById("nomAffichage2");
            nomAffichage2.innerHTML = firstname2;

            let prenomAffichage2 = document.getElementById("prenomAffichage2");
            prenomAffichage2.innerHTML = lastname2;

            let domaineAffichage2 = document.getElementById("domaineAffichage2");
            domaineAffichage2.innerHTML = domaine2;

            let categorieAffichage2 = document.getElementById("categorieAffichage2");
            categorieAffichage2.innerHTML = categorie2;


            let deadlineAffichage2 = document.getElementById("deadlineAffichage2");
            deadlineAffichage2.innerHTML = deadline2;

            let nombreAffichage2 = document.getElementById("nombreAffichage2");
            nombreAffichage2.innerHTML = nombre2 + " exemplaires" ;
        }



        if (sessionStorage.getItem("serviceDomaine3") == "management") {
            nombreAffiche +=1;

            let iconPlace3 = document.getElementById("iconPlace3");
            iconPlace3.setAttribute("class", "bi bi-calendar2-week fs-1 icon");

            let billetTitre3 = document.getElementById("billetTitre3");
            billetTitre3.innerHTML = "Informations du service de management de projet";
            
            let ConteneurDetaille3 = document.getElementById("ConteneurDetaille3");
            ConteneurDetaille3.setAttribute("class", "dropdown-menu position-static d-flex flex-column flex-lg-row align-items-stretch justify-content-start p-3 rounded-3 shadow-lg");
        
            let firstname3 = sessionStorage.getItem("firstname3");
            let lastname3 = sessionStorage.getItem("lastname3");
            let domaine3 = sessionStorage.getItem("domaine3");
            let categorie3 = sessionStorage.getItem("categorie3");
            let nombre3 = sessionStorage.getItem("nombre3");
            let deadline3 = sessionStorage.getItem("deadline3");

            let nomAffichage3 = document.getElementById("nomAffichage3");
            nomAffichage3.innerHTML = firstname3;

            let prenomAffichage3 = document.getElementById("prenomAffichage3");
            prenomAffichage3.innerHTML = lastname3;

            let domaineAffichage3 = document.getElementById("domaineAffichage3");
            domaineAffichage3.innerHTML = domaine3;

            let categorieAffichage3 = document.getElementById("categorieAffichage3");
            categorieAffichage3.innerHTML = categorie3;


            let deadlineAffichage3 = document.getElementById("deadlineAffichage3");
            deadlineAffichage3.innerHTML = deadline3;

            let nombreAffichage3 = document.getElementById("nombreAffichage3");
            nombreAffichage3.innerHTML = nombre3 + " exemplaires" ;
        }

        zoneNombreAfficher.innerHTML = nombreAffiche;


    }else{

        let panierMessageParDefaut = document.getElementById("panierMessageParDefaut");
        panierMessageParDefaut.classList.remove("d-none");

        let panierMessageAccueil = document.getElementById("panierMessageAccueil");
        panierMessageAccueil.classList.add("d-none");
    }


}

function panierNombre() {
    let zoneNombreAfficher = document.getElementById("panierNombre");
    let nombreAffiche = 0;

    if (sessionStorage.length > 1) {
        


        if (sessionStorage.getItem("serviceDomaine")=="design") {

            nombreAffiche +=1;

        }


        if (sessionStorage.getItem("serviceDomaine2") == "developpement") {
            nombreAffiche +=1;

        }



        if (sessionStorage.getItem("serviceDomaine3") == "management") {
            nombreAffiche +=1;
        }

        zoneNombreAfficher.innerHTML = nombreAffiche;


    }
}

function videPanier() {
    sessionStorage.clear();
    location.reload();
}

function drop1() {


    sessionStorage.removeItem("serviceDomaine")
    sessionStorage.removeItem("firstname1");
    sessionStorage.removeItem("lastname1");
    sessionStorage.removeItem("domaine1");
    sessionStorage.removeItem("nombre1");
    sessionStorage.removeItem("categorie1");
    sessionStorage.removeItem("deadline1");

    let ConteneurDetaille1 = document.getElementById("ConteneurDetaille1");
    ConteneurDetaille1.setAttribute("class", "d-none");

    location.reload()
}

function drop2() {


    sessionStorage.removeItem("serviceDomaine2")
    sessionStorage.removeItem("firstname2");
    sessionStorage.removeItem("lastname2");
    sessionStorage.removeItem("domaine2");
    sessionStorage.removeItem("nombre2");
    sessionStorage.removeItem("categorie2");
    sessionStorage.removeItem("deadline2");

    let ConteneurDetaille2 = document.getElementById("ConteneurDetaille2");
    ConteneurDetaille2.setAttribute("class", "d-none");

    location.reload()
}

function drop3() {


    sessionStorage.removeItem("serviceDomaine3")
    sessionStorage.removeItem("firstname3");
    sessionStorage.removeItem("lastname3");
    sessionStorage.removeItem("domaine3");
    sessionStorage.removeItem("nombre3");
    sessionStorage.removeItem("categorie3");
    sessionStorage.removeItem("deadline3");

    let ConteneurDetaille3 = document.getElementById("ConteneurDetaille3");
    ConteneurDetaille3.setAttribute("class", "d-none");

    location.reload()
}