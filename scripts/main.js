const FORM = document.getElementById(`terminal_form`);
const INPUT = document.getElementById('terminal_input');
const OUTPUT = document.getElementById(`terminal_output`);

function processCommand(CMD) {
    const RESPONSE = document.createElement(`p`);

    switch (CMD) {
        case `help`:
        case `Help`:
        case `HELP`:
        case `aide`:
        case `Aide`:
        case `AIDE`:
            RESPONSE.innerHTML = `Commandes disponibles : <br>"help"    > Permet d'obtenir les commandes disponibles <br>"date"    > Permet d'obtenir la date du jour <br>"clear"    > Permet de nettoyer le terminal <br>"hello"    > Permet de saluer l'utilisateur·trice du terminal <br>"icecream"    > Permet de se rafraichir par cette température`;

            RESPONSE.style.color = `#5EE7F4`;
            OUTPUT.append(RESPONSE);
            INPUT.value = ``;
            break;

        case `date`:
        case `Date`:
        case `DATE`:

            const TODAY = new Date();
            RESPONSE.innerText = TODAY.toLocaleDateString('fr-BE');
            RESPONSE.style.color = `#5EE7F4`;
            OUTPUT.append(RESPONSE);
            INPUT.value = ``;
            break;

        case `hello`:
        case `Hello`:
        case `HELLO`:
        case `salut`:
        case `Salut`:
        case `SALUT`:

            RESPONSE.innerText = `Bonjour, utilisateur·trice organique non-optimisé·e !`
            RESPONSE.style.color = `#5EE7F4`;
            OUTPUT.append(RESPONSE);
            INPUT.value = ``;
            break;

        case `clear`:
        case `Clear`:
        case `CLEAR`:
        case `clr`:
        case `Clr`:
        case `CLR`:

            OUTPUT.innerHTML = ``;
            INPUT.value= ``;
            return;

        case `icecream`:
        case `Icecream`:
        case `ICECREAM`:

            const DIV_PIXEL_ART = document.createElement(`div`);
            DIV_PIXEL_ART.classList.add(`pixel_art`);
            OUTPUT.append(DIV_PIXEL_ART);
            INPUT.value= ``;
            break;

        default:
            RESPONSE.innerText = `Commande inconnue : ${CMD}`;
            RESPONSE.style.color = 'red';
            OUTPUT.append(RESPONSE);
            INPUT.value = ``;
            break;
    };
};

FORM.addEventListener('submit', function(event) {
  event.preventDefault();
  const CMD = INPUT.value.trim();
  processCommand(CMD);
});

