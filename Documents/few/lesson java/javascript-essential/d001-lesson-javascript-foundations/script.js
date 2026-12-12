function calculateMemberTotal(unitPrice, quantity, isMember) {
  if (quantity <=0) {
    return null;
  }
  
  let totalPrice; 
  let newPrice;

  if(quantity >= 10) {
    totalPrice = (unitPrice - 1) * quantity;
  } else {
     totalPrice = unitPrice * quantity;
  }

  if (isMember) {
  newPrice = totalPrice;
} 
  else if (!isMember && totalPrice >= 50) {
    newPrice = totalPrice;
}
else if (!isMember && totalPrice < 50) {
  newPrice = totalPrice + 5;
}
  //camelCase = totalPrice
  //dash case = total-price   

  return newPrice;  
}

console.log(calculateMemberTotal(12, 3, false));
console.log(calculateMemberTotal(12, 3, true));
console.log(calculateMemberTotal(12, 0, true));
console.log(calculateMemberTotal(6, 9, false));
console.log(calculateMemberTotal(6, 10, false));
console.log(calculateMemberTotal(5, 10, false));
console.log(calculateMemberTotal(5, 10, true));