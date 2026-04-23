let nums = [1, 3, 7, 9, 5]
let soma = 0;
let media = 0;

for (i = 0; i < nums.length; i++) {
    soma += nums[i];
}

media = soma / nums.length;

console.log("A média dos valores é : ", media);