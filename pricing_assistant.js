const productName = "Playstation 5"; 

const costPerUnit = 400.00; 
const basePrice = 499.99;
const discountRate = 0.10;
const salesTaxRate = 0.07;
const fixedMonthlyCosts = 8000;

const discountedPrice = basePrice * (1 - discountRate);
const finalPriceWithTax = discountedPrice * (1 + salesTaxRate);
const profitPerUnit = finalPriceWithTax - costPerUnit;
const breakEvenUnits = Math.ceil(fixedMonthlyCosts / profitPerUnit);
const isProifitablePerUnit = profitPerUnit > 0;

console.log("Product Name:" + productName);
console.log("Pre-Tax Discount: $" + discountedPrice);
console.log("Final Price with Tax: $" + finalPriceWithTax);
console.log("Profit Per Unit: $" + profitPerUnit);
console.log("Break-even units; " + breakEvenUnits);
console.log("Is It Profitable Per-Unit?: " + isProifitablePerUnit);
