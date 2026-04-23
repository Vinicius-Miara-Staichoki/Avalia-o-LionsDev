let nums = [22, 3, 41, 2, 94, 3]
let maiorNumero = 0;

for (i = 0; i < nums.length; i++) {
    if (maiorNumero < nums[i]) {
        maiorNumero = nums[i];

    }
}

console.log("O maior número é : ", maiorNumero);

