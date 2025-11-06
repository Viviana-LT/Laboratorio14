function normalizarCalificaciones(arr){
    let max=Math.max(...arr)
    for(let i in arr){
        arr[i]=arr[i]/max;
    }
    return arr;
}
let notas=[18,17,19,19,14,16];
console.log(normalizarCalificaciones(notas));