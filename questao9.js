let palavra = "queijo";
let palavraInvertida = "";

for (i = palavra.length - 1; i >= 0; i--) {

    palavraInvertida += palavra[i];

}

if (palavra === palavraInvertida) {

    console.log("A  palavra é um palíndromo ");
}

else {

    console.log("A palavra não é um palíndromo ");

}