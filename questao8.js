let palavra = "cabana";
let letras = {};

for (i = 0; i < palavra.length; i++) {
    let letra = palavra[i];

    if (letras[letra]) {
        letras[letra]++;

    }
    else {

        letras[letra] = 1;

    }

}

console.log(letras);