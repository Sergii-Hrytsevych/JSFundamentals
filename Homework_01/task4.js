const orders = [101, 102, 103, 104, 105];
orders.push(106, 107);
console.log(orders);
console.log(orders.length);
orders.unshift(108);
console.log(orders);
console.log(orders.length);
const processedOrders = orders.shift();
console.log(processedOrders);
console.log(orders);
console.log(orders.length);
orders.pop();
console.log(orders);
console.log(orders.length);
const index = orders.indexOf(103);
if (index !== -1) {
  orders.splice(index, 1);
}
console.log(orders);
console.log(orders.length);
if (orders.includes(105)) {
    const index105 = orders.indexOf(105);
    orders.splice(index105, 1);
    orders.unshift(105);
}
console.log(orders);
console.log(orders.length);
const firstThreeOrders = orders.slice(0, 3);
console.log(firstThreeOrders);
console.log(orders);
console.log(orders.length);