/*
  Treballa amb la variable global obj, que conté un array d'objectes amb els
  accidents carregats. No modifiquis el contingut de js/script.js.
*/

// Exercici 2.1: nombre total d'accidents
function exercici01() {
  if (obj.length == 0) {
    alert("Primer has de carregar el fitxer CSV");
  } else {
    document.getElementById("resultats").innerHTML = "Total d'accidents: " + obj.length;
  }
}

// Exercici 2.2: dia de la setmana amb més accidents
function exercici02() {
  if (obj.length == 0) {
    alert("Primer has de carregar el fitxer CSV");
  } else {
    let comptador = {};

    for (let i = 0; i < obj.length; i++) {
      let dia = obj[i].diaSet;

      if (comptador[dia] == undefined) {
        comptador[dia] = 0;
      }
      comptador[dia]++;
    }
    let diaMaxim = "";
    let maxim = 0;

    for (let dia in comptador) {
      if (comptador[dia] > maxim) {
        maxim = comptador[dia];
        diaMaxim = dia;
      }
    }

    document.getElementById("resultats").innerHTML =
      "El dia amb més accidents és el " + diaMaxim + " amb " + maxim + " accidents.";
  }
}

// Exercici 2.3: accidents per districte en una llista HTML
function exercici03() {
  if (obj.length == 0) {
    alert("Primer has de carregar el fitxer CSV");
  } else {
    let comptador = {};

    for (let i = 0; i < obj.length; i++) {
      let districte = obj[i].districte;

      if (obj[i].nDist == -1) {
        districte = "Districte desconegut"; 
      }

      if (comptador[districte] == undefined) {
        comptador[districte] = 0;
      }
      comptador[districte]++;
    }

    let resultat = "<ul>";
    
    for (let districte in comptador) {
      resultat += "<li>" + districte + ": " + comptador[districte] + "</li>";
    }
    resultat += "</ul>";

    document.getElementById("resultats").innerHTML = resultat;
  }
}

// Exercici 2.4: total del districte escollit al selector
function exercici04() {
  if (obj.length == 0) {
    alert("Primer has de carregar el fitxer CSV");
  } else {
    creaFormulari();
    document.formulari.districtes.addEventListener("change", mostraDistricte);
  }
}

function mostraDistricte() {
  let llista = document.formulari.districtes;
  let districte = llista.options[llista.selectedIndex].value;
  let total = 0;

  for (let i = 0; i < obj.length; i++) {
    if (obj[i].districte == districte) {
      total++;
    }
  }

  let paragraf = document.createElement("p");
  let text = document.createTextNode(districte + ": " + total + " accidents");
  paragraf.appendChild(text);
  let resultats = document.getElementById("resultats");
  
  if (resultats.getElementsByTagName("p").length > 0) {
    let anterior = resultats.getElementsByTagName("p")[0];
    anterior.parentNode.removeChild(anterior);
  }
  resultats.appendChild(paragraf);
}

document.getElementById("exer01").addEventListener("click", exercici01);
document.getElementById("exer02").addEventListener("click", exercici02);
document.getElementById("exer03").addEventListener("click", exercici03);
document.getElementById("exer04").addEventListener("click", exercici04);
