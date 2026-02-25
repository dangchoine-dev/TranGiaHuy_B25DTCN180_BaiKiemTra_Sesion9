let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenues = [1500, 2800, 1200, -500, 3200];
let hasNegative = false;
for (let i = 0; i < revenues.length; i++) {
    if (revenues[i] < 0) {
        hasNegative = true;
        break;
    }
}
console.log("Có đơn hàng âm:", hasNegative);
let allAbove500 = true;
for (let i = 0; i < revenues.length; i++) {
    if (revenues[i] < 500) {
        allAbove500 = false;
        break;
    }
}
console.log("Tất cả trên 500:", allAbove500);
let netProfits = [];
for (let i = 0; i < revenues.length; i++) {
    let profit = revenues[i] * 0.9;
    netProfits.push(profit);
}
console.log("Một mảng mới chứa các giá trị lợi nhuận đã được tính toán chính xác:" + netProfits);