let nums = [1, 3, 2, 6, 9, 20];
let contadorDePares = 0;

for (i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
        contadorDePares++;
    }
}

console.log("A quantidade de números pares é : ", contadorDePares);