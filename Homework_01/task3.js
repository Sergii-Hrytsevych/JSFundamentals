let min = 1;
let max = 30;
let mode = 1;
let count = 0;
let sum = 0;
if (mode !== 1 && mode !== 2 && mode !== 3) {
    console.log("Некоректний режим відбору");
} else if (min > max) {
    console.log("Некоректні межі діапазону");
}  else {
    for (let i = min; i <= max; i++) {
    switch (mode) {
        case 1:
            if (i % 3 === 0 && i % 5 !== 0) {
                console.log(i);
                count++;
                sum += i;
            }
            break;
            case 2:
            if (i % 5 === 0 && i % 3 === 0) {
                console.log(i);
                count++;
                sum += i;
            }
            break;
            case 3:
                if ((i % 3 === 0 || i % 5 === 0) && !(i % 3 === 0 && i % 5 === 0)) {
                    console.log(i);
                    count++;
                    sum += i;
                }
                break;
    }
}
if (count === 0) {
    console.log("Жодне число не відповідає заданій умові");
}
else {
    console.log(`Кількість чисел: ${count}`);
    console.log(`Сума чисел: ${sum}`);
    console.log(`Середнє арифметичне: ${sum / count}`);
}
}

