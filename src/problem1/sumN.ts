var sum_to_n_a = (n:number):number => {
    let result:number =0
    for(let i=0; i<=n; i++) {
        result+=i
    }
    return result
};
console.log(sum_to_n_a(10))
var sum_to_n_b = (n:number):number  => {
    return n * (n + 1) / 2;
}
console.log(sum_to_n_b(10))
var sum_to_n_c = function(n:number):number {
    if (n <= 1) return n;
    return n + sum_to_n_c(n - 1);
};
console.log(sum_to_n_c(10))