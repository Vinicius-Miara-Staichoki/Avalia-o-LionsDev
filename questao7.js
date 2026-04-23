let nums = [1, 2, 5, 7, 1, 2, 21, 43, 5, 10, 2];
let numeros = [];


for (i = 0; i < nums.length; i++) {
    for (j = i + 1; j < nums.length; j++) {

        if(numeros[nums[i]]){
            break;
        }

        else{
        if (nums[i] === nums[j]){
            numeros.push(nums[j]);
            break;
            

        }}
    }

}

console.log(numeros);



