let deliveryType = "international";
let weight = 25;
let pricePerKg = 0;
let discount = 0;
let extraFee = 0;
switch (deliveryType) {
    case "standard":
        pricePerKg = 20;
        break;
    case "express":
        pricePerKg = 35;
        break;
        case "international":
        pricePerKg = 60;
        extraFee = 150;
        break;
        default:
        console.log("Невідомий тип доставки");
}
if (weight > 20) {
    discount = 0.10;
} else if (weight > 10) {
        discount = 0.05;
    } else {
        discount = 0;
    }
    let basePrice = weight * pricePerKg;
    let discountAmount = basePrice * discount;
    let totalPrice = basePrice - discountAmount + extraFee;
    console.log(`Загальна вартість доставки: ${totalPrice} грн`);