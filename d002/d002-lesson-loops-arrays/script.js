function collectBargains(prices, maxPrice) {
  const bargains = [];
  for (const price of prices) {
    if (price <= maxPrice) {
      bargains.push(price);
    }
  }
  return bargains;
}
// Test cases
console.log(collectBargains([12, 5, 30, 8], 10)); // [ 5, 8 ]
console.log(collectBargains([12, 5, 30, 8], 12)); // [ 12, 5, 8 ]
console.log(collectBargains([12, 5, 30, 8], 4));  // []
console.log(collectBargains([], 10));             // []

// Check that original array does not change
const prices = [12, 5, 30, 8];
console.log(collectBargains(prices, 10));         // [ 5, 8 ]
console.log(prices);                              // [ 12, 5, 30, 8 ]