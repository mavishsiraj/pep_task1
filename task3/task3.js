function make_even_square(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            arr[i] = arr[i] * arr[i];
        }
    }
    return arr;
}

let arr = [2,3,6,9,8];
let ans = make_even_square(arr);
console.log(ans);
