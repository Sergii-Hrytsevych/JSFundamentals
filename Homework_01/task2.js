const data = [10, 20, 30, 40, 50];
data.push(2.5);
console.log(data);
console.log(data.length);
let count = 0;
for (let i = 0; i < data.length; i++) {
    if (Object.hasOwn(data, i)) {
        count++;
    }
}
console.log(count);
data.push("JavaScript");
console.log(data);
console.log(data.length);
count = 0;
for (let i = 0; i < data.length; i++) {
    if (Object.hasOwn(data, i)) {
        count++;
    }
}
console.log(count);
data [10] = 100;
console.log(data);
console.log(data.length);
count = 0;
for (let i = 0; i < data.length; i++) {
    if (Object.hasOwn(data, i)) {
        count++;
    }
}
console.log(count);
data.length = 4;
console.log(data);
console.log(data.length);
count = 0;
for (let i = 0; i < data.length; i++) {
    if (Object.hasOwn(data, i)) {
        count++;
    }
}
console.log(count);
data.length = 7;
console.log(data);
console.log(data.length);
count = 0;
for (let i = 0; i < data.length; i++) {
    if (Object.hasOwn(data, i)) {
        count++;

    }
}
console.log(count);
data.length = 0;
console.log(data);
console.log(data.length);
count = 0;
for (let i = 0; i < data.length; i++) {
    if (Object.hasOwn(data, i)) {
        count++;
    }
}
console.log(count);
data.length = 3;
console.log(data);
console.log(data.length);
count = 0;
for (let i = 0; i < data.length; i++) {
    if (Object.hasOwn(data, i)) {
        count++;
    }
}
console.log(count);
