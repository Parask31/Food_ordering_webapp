export function totalCartPrice(cart) {
    let sum = 0;
    console.log(cart);
    for (const i of cart) {
        // console.log(typeof(i.quantity));
        sum += parseFloat(String(i.price).trim()) * i.quantity;
    }
    // console.log(sum);
    return sum;
}