let nums = [1, 3, 2, 41, 56, 7];
let somaDosPares = 0;

for (i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
        somaDosPares += nums[i];

    }

}

console.log("A soma dos números pares é : ", somaDosPares);