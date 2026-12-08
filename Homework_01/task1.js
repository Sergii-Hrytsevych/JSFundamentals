const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const b = new Array(10);
const c = Array.from({ length: 10 });
console.log(a);
console.log(b);
console.log(c);
console.log(a.length);
console.log(b.length);
console.log(c.length);
console.log(Object.hasOwn(a, 0));
console.log(Object.hasOwn(b, 0));
console.log(Object.hasOwn(c, 0));
for (let i = 0; i < b.length; i++) {
    b[i] = (i + 1) ** 2;
}
console.log(b);
for (let i = 0; i < c.length; i++) {
    c[i] = (i + 1) *2;
}
console.log(a[0]);
console.log(a[a.length - 1]);
console.log(a[a.length - 2]);
console.log(b[0]);
console.log(b[b.length - 1]);
console.log(b[b.length - 2]);
console.log(c[0]);
console.log(c[c.length - 1]);
console.log(c[c.length - 2]);
console.log(a.at(0));
console.log(a.at(-1));
console.log(a.at(-2));
console.log(b.at(0));
console.log(b.at(-1));
console.log(b.at(-2));
console.log(c.at(0));
console.log(c.at(-1));
console.log(c.at(-2));
console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
console.log(Array.isArray(a));
console.log(Array.isArray(b));
console.log(Array.isArray(c));

