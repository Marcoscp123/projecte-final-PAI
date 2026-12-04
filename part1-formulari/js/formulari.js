// PART 1 - Formulari Smart City
// No fem servir expressions regulars (ho demana l'enunciat).
// Quan un camp és incorrecte, mostrem l'error i hi tornem a posar el focus
// amb focus(), així no es pot passar al camp següent fins que es corregeix.


// ---------- NOM I COGNOMS ----------
function validaNom() {
  let text = document.formulari.nom.value;
  let nom = "";

  for (let i = 0; i < text.length; i++) {
    let lletra = text.substring(i, i + 1);

    if (i == 0 || text.substring(i - 1, i) == " ") {
      nom += lletra.toUpperCase();
    } else {
      nom += lletra;
    }
  }
  document.formulari.nom.value = nom;

  if (nom == "") {
    document.getElementById("errorNom").innerHTML = "Has d'escriure el nom i cognoms";
    document.formulari.nom.focus();
    return false;
  } else {
    document.getElementById("errorNom").innerHTML = "";
    return true;
  }
}

function validaEdat() {
  if (document.formulari.edat.selectedIndex == 0) {
    document.getElementById("errorEdat").innerHTML = "Has d'escollir un rang d'edat";
    document.formulari.edat.focus();
    return false;
  } else {
    document.getElementById("errorEdat").innerHTML = "";
    return true;
  }
}

function validaCp() {
  let cp = document.formulari.cp.value;
  let error = false;

  if (cp.length != 5) {
    error = true;
  }
  for (let i = 0; i < cp.length; i++) {
    if ("0123456789".indexOf(cp.substring(i, i + 1)) == -1) {
      error = true;
    }
  }

  if (error) {
    document.getElementById("errorCp").innerHTML = "El codi postal ha de tenir 5 números";
    document.formulari.cp.focus();
    return false;
  } else {
    document.getElementById("errorCp").innerHTML = "";
    return true;
  }
}

function validaEmail() {
  let email = document.formulari.email.value;
  let error = false;
  let primera = email.indexOf("@");
  let ultima = email.lastIndexOf("@");

  if (primera == -1) {
    error = true;
  }
  
  if (primera != ultima) {
    error = true;
  }

  if (primera == 0 || ultima == email.length - 1) {
    error = true;
  }

  let despres = email.substring(primera + 1);
  if (despres.indexOf(".") == -1) {
    error = true;
  }

  if (error) {
    document.getElementById("errorEmail").innerHTML = "El correu ha de tenir una sola @ i un punt després";
    document.formulari.email.focus();
    return false;
  } else {
    document.getElementById("errorEmail").innerHTML = "";
    return true;
  }
}

function validaPass() {
  let pass = document.formulari.pass.value;
  let majuscules = 0;
  let minuscules = 0;
  let numeros = 0;
  let signes = 0;

  for (let i = 0; i < pass.length; i++) {
    let c = pass.substring(i, i + 1);
    if ("ABCDEFGHIJKLMNOPQRSTUVWXYZ".indexOf(c) != -1) {
      majuscules++;
    }

    if ("abcdefghijklmnopqrstuvwxyz".indexOf(c) != -1) {
      minuscules++;
    }

    if ("0123456789".indexOf(c) != -1) {
      numeros++;
    }

    if ("!@#$%&?".indexOf(c) != -1) {
      signes++;
    }
  }

  let error = false;
  if (pass.length < 8 || majuscules == 0 || minuscules == 0 || numeros < 2 || signes == 0) {
    error = true;
  }

  if (error) {
    document.getElementById("errorPass").innerHTML =
      "Mínim 8 caràcters, una majúscula, una minúscula, dos números i un signe (! @ # $ % & ?)";
    document.formulari.pass.focus();
    return false;
  } else {
    document.getElementById("errorPass").innerHTML = "";
    return true;
  }
}


function validaPass2() {
  if (document.formulari.pass2.value != document.formulari.pass.value) {
    document.getElementById("errorPass2").innerHTML = "Les contrasenyes no coincideixen";
    document.formulari.pass2.focus();
    return false;
  } else {
    document.getElementById("errorPass2").innerHTML = "";
    return true;
  }
}


function validaPrivacitat() {
  if (document.formulari.privacitat.checked) {
    document.getElementById("errorPrivacitat").innerHTML = "";
    return true;
  } else {
    document.getElementById("errorPrivacitat").innerHTML = "Has d'acceptar la política de privacitat";
    return false;
  }
}


function mostraOculta(camp, boto) {
  if (camp.type == "password") {
    camp.type = "text";
    boto.value = "Amagar";
  } else {
    camp.type = "password";
    boto.value = "Mostrar";
  }
}

function veurePass() {
  mostraOculta(document.formulari.pass, document.getElementById("veurePass"));
}

function veurePass2() {
  mostraOculta(document.formulari.pass2, document.getElementById("veurePass2"));
}


function enviar() {
  if (validaNom() && validaEdat() && validaCp() && validaEmail() &&
      validaPass() && validaPass2() && validaPrivacitat()) {
    let llista = document.formulari.edat;
    let edat = llista.options[llista.selectedIndex].text;
    let resultat = "<h2>Dades enviades correctament!</h2>";

    resultat += "<p>Nom: " + document.formulari.nom.value + "</p>";
    resultat += "<p>Edat: " + edat + "</p>";
    resultat += "<p>Codi postal: " + document.formulari.cp.value + "</p>";
    resultat += "<p>Correu: " + document.formulari.email.value + "</p>";
    document.getElementById("resum").innerHTML = resultat;
  } else {
    document.getElementById("resum").innerHTML = "";
  }
}


function esborrar() {
  document.formulari.reset();
  let errors = document.formulari.getElementsByTagName("p");

  for (let i = 0; i < errors.length; i++) {
    errors[i].innerHTML = "";
  }

  document.formulari.pass.type = "password";
  document.formulari.pass2.type = "password";
  document.getElementById("veurePass").value = "Mostrar";
  document.getElementById("veurePass2").value = "Mostrar";
  document.getElementById("resum").innerHTML = "";
  document.formulari.nom.focus();
}


document.formulari.nom.addEventListener("blur", validaNom);
document.formulari.edat.addEventListener("blur", validaEdat);
document.formulari.cp.addEventListener("blur", validaCp);
document.formulari.email.addEventListener("blur", validaEmail);
document.formulari.pass.addEventListener("blur", validaPass);
document.formulari.pass2.addEventListener("blur", validaPass2);
document.formulari.privacitat.addEventListener("change", validaPrivacitat);

document.getElementById("veurePass").addEventListener("click", veurePass);
document.getElementById("veurePass2").addEventListener("click", veurePass2);
document.getElementById("enviar").addEventListener("click", enviar);
document.getElementById("esborrar").addEventListener("click", esborrar);

document.formulari.nom.focus();
