let number = 123456;
let evenCount = 0;
let oddCount = 0;
let evenSum = 0;
let oddSum = 0;
while (number > 0) {
    let digit = number % 10;
    number = Math.floor(number / 10);
    if (digit % 2 === 0) {
        evenCount++;
        evenSum += digit;
    } else {
        oddCount++;
        oddSum += digit;
    }
}
if (evenSum > oddSum) {
    console.log("Сума парних цифр більша");
 } else if (evenSum < oddSum) {
        console.log("Сума непарних цифр більша");
    } else {
        console.log("Суми рівні");
    }
    console.log(`Кількість парних цифр: ${evenCount}`);
    console.log(`Кількість непарних цифр: ${oddCount}`);
    console.log(`Сума парних цифр: ${evenSum}`);
    console.log(`Сума непарних цифр: ${oddSum}`);