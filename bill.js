// bill.js - split the bill between friends
const billText = "50";
const bill = Number(billText); // 
const friends = 3;
const wallet = 100;

const remainder = bill % friends;

const share = (bill - remainder) / friends;

const splitsEvenly = remainder === 0;

const isEven = friends % 2 === 0;

const canPay = wallet >= bill && bill > 0;

console.log(`Bill: ${bill}`);
console.log(`Friends: ${friends}`);
console.log(`Remainder: ${remainder}`);
console.log(`Each friend's whole share: ${share}`);
console.log(`Splits evenly: ${splitsEvenly}`);
console.log(`Friends count is even: ${isEven}`);
console.log(`Enough money and bill above 0: ${canPay}`);

console.log(Number("ten"));