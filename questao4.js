let palavra = "queijo";
let letra = 0;
let quantidadeDeVogais = 0;

for (i = 0; i < palavra.length; i++) {

    letra = palavra[i].toLowerCase();

    if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u") {
        quantidadeDeVogais++;
    }


}

console.log("A quantidade de vogais da palavra é : ", quantidadeDeVogais);