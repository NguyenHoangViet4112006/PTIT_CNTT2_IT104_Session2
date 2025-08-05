function sum(arr){
    let tong = 0;
    for(let num of arr){
        if(num%2===0){
            tong += num;
        }
    }
    return tong;
}
console.log(sum([1,2,3,4,5,6]));