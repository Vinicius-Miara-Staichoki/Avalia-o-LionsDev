let nums = [1,3,7,5,20,41,57,0]
let maiorNumero = nums[0];

for (i = 0; i < nums.length; i++) {
    if (maiorNumero < nums[i]) {
        maiorNumero = nums[i];

    }
}

console.log("O maior número é : ", maiorNumero);

