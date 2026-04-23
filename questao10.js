let nums = [1, 3, 5, 4, 7, 21, 10];
let maior = nums[0];
let menor = nums[0];
let diferenca = 0;

for (i = 0; i < nums.length; i++) {
    if (nums[i] > maior) {
        maior = nums[i];
    }

    if (nums[i] < menor) {
        menor = nums[i];
    }
}
diferenca = maior - menor;

console.log("A diferença entre o maior e o menor número é : ", diferenca);