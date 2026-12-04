# Smart Cities, les ciutats intel·ligents del futur

Projecte final de PAI (Programació d'Aplicacions a Internet) · UAB · 2026-2027

**Grup:**
- Marcos Cuadrado Periche (1797747)
- Moncef Boumadian (1797998)
- Alex López Gonzalez (1789423)

**Web WordPress.com:** https://POSAR-AQUI-LA-URL.wordpress.com

## Estructura del repositori

```
part1-formulari/   Part 1: formulari amb validacions JavaScript
part2-dades/       Part 2: anàlisi del CSV d'accidents de Barcelona
part3-wordpress/   Part 3: notes i estat de la web de WordPress.com
part4-web/         Part 4: web feta amb HTML, CSS i JavaScript
```

## Com executar-ho

No cal instal·lar res. Només cal obrir l'`index.html` de cada carpeta amb el navegador.

A la part 2 s'ha de seleccionar el CSV de 2025 descarregat d'Open Data BCN
(no està al repositori).

## Estat del lliurament 2

### Part 1 · Formulari
Funciona:
- Nom i cognoms amb majúscula a la primera lletra de cada paraula.
- Rang d'edat (no es pot deixar "Selecciona una opció").
- Codi postal de 5 números.
- Correu amb una sola @ i un punt després.
- Contrasenya (8 caràcters, majúscula, minúscula, 2 números i signe especial) amb botó per mostrar/amagar.
- Confirmació de contrasenya amb botó per mostrar/amagar.
- Checkbox de privacitat obligatori.
- Si un camp és incorrecte es mostra l'error i el focus hi torna, així no es pot passar al camp següent fins que es corregeix.
- Botó d'esborrar i resum de les dades en enviar (sense la contrasenya).
- No s'utilitzen expressions regulars.

Pendent:
- Millorar el disseny i els missatges.
- Comprovar que el nom no tingui números.

### Part 2 · Dades obertes
Origen del codi: els fitxers `index.html`, `js/script.js` i `css/style.css` són del
repositori del professor (https://github.com/MarcEsteve/projecte-final-pai) i no s'han modificat.
Nosaltres treballem a `js/estudiants.js` i `css/estudiants.css`.

Funciona:
- Càrrega del CSV de 2025.
- Exercici 2.1: total d'accidents.
- Exercici 2.2: dia de la setmana amb més accidents.
- Exercici 2.3: llista d'accidents per districte (els registres amb codi -1 surten com a "Districte desconegut").
- Exercici 2.4: selector de districte amb eventListener que mostra el total del districte triat.
- Exercici 2.5: cinc regles CSS pròpies a `css/estudiants.css`.

Pendent:
- Millorar la presentació dels resultats.

### Part 3 · WordPress.com
Veure `part3-wordpress/README.md`.

### Part 4 · Web HTML/CSS/JS
Funciona:
- Tres pàgines (Inici, Tecnologies, Reptes) amb menú de navegació.
- CSS propi i adaptació bàsica a mòbil (el menú es posa en vertical).

Pendent:
- Funcionalitat interactiva amb JavaScript (preguntes freqüents desplegables).
- Afegir imatges i una pàgina de contacte.
