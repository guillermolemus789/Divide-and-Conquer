export const encontrarMaximo = (arr) => {
    if (arr.length === 1) {
        return arr[0];
    }

    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);

    const maxLeft = encontrarMaximo(left);
    const maxRight = encontrarMaximo(right);

    return Math.max(maxLeft, maxRight);
};

const numeros = [15, 3, 9, 27, 4, 18, 2, 11];
console.log(encontrarMaximo(numeros));