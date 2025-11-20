

function choisirService1() {

    let firstname1 = document.getElementById("firstname1").value;
    let lastname1 = document.getElementById("lastname1").value;
    let domaine1 = document.getElementById("domaine1").value;
    let categorie1 = document.getElementById("categorie1").value;
    let nombre1 = document.getElementById("nombre1").value;
    let deadline1 = document.getElementById("deadline1").value;
    
    tableDeDonnées1 = [firstname1, lastname1, domaine1, categorie1, nombre1, deadline1]

    // Sauvegarde des valeurs
    for (let i = 0; i < tableDeDonnées1.length; i++) {
        if (tableDeDonnées1[i] =="") {
            return
        }else{
            sessionStorage.setItem("firstname1",firstname1);
            sessionStorage.setItem("lastname1",lastname1);
            sessionStorage.setItem("domaine1",domaine1);
            sessionStorage.setItem("categorie1",categorie1);
            sessionStorage.setItem("nombre1",nombre1);
            sessionStorage.setItem("deadline1",deadline1);
            sessionStorage.setItem("serviceDomaine","design");
        }
        
    }
}


function choisirService2() {

    let firstname2 = document.getElementById("firstname2").value;
    let lastname2 = document.getElementById("lastname2").value;
    let domaine2 = document.getElementById("domaine2").value;
    let categorie2 = document.getElementById("categorie2").value;
    let nombre2 = document.getElementById("nombre2").value;
    let deadline2 = document.getElementById("deadline2").value;
    
    tableDeDonnees2 = [firstname2, lastname2, domaine2, categorie2, nombre2, deadline2]

    // Sauvegarde des valeurs

    for (let i = 0; i < tableDeDonnees2.length; i++) {
        if (tableDeDonnees2[i] =="") {
            return
        }else{
            sessionStorage.setItem("firstname2",firstname2);
            sessionStorage.setItem("lastname2",lastname2);
            sessionStorage.setItem("domaine2",domaine2);
            sessionStorage.setItem("categorie2",categorie2);
            sessionStorage.setItem("nombre2",nombre2);
            sessionStorage.setItem("deadline2",deadline2);
            sessionStorage.setItem("serviceDomaine2","developpement");
        }
    }
}



function choisirService3() {

    let firstname3 = document.getElementById("firstname3").value;
    let lastname3 = document.getElementById("lastname3").value;
    let domaine3 = document.getElementById("domaine3").value;
    let categorie3 = document.getElementById("categorie3").value;
    let nombre3 = document.getElementById("nombre3").value;
    let deadline3 = document.getElementById("deadline3").value;
    
    tableDeDonnees3 = [firstname3, lastname3, domaine3, categorie3, nombre3, deadline3]

    // Sauvegarde des valeurs

    for (let i = 0; i < tableDeDonnees3.length; i++) {
        if (tableDeDonnees3[i] =="") {
            return
        }else{
            sessionStorage.setItem("firstname3",firstname3);
            sessionStorage.setItem("lastname3",lastname3);
            sessionStorage.setItem("domaine3",domaine3);
            sessionStorage.setItem("categorie3",categorie3);
            sessionStorage.setItem("nombre3",nombre3);
            sessionStorage.setItem("deadline3",deadline3);
            sessionStorage.setItem("serviceDomaine3","management");
        }
    }
}