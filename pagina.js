let acqua = 1;
let coca = 2;
let birra = 3;
let Utente = 0;

console.log("Buongiorno, seleziona 1 per l'acqua, 2 per la coca, 3 per la birra.");
let scelta = Number(prompt("Che bevanda vuoi?"));

do {
    switch(scelta){
        case acqua: console.log("è stata scelta l'acuqa."):
            break;

            case coca: console.log("è stata scelta la coca"):
                break;
                
                case birra: console.log("è stata scelta la birra"):
                    break;
                
                    default: console.log("scelta non valida.");
                    
    }

} while (scelta !== 1 && scelta !== 2 && scelta !== 3);