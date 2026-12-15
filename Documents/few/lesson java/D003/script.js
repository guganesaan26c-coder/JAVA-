function makeSaleCart(cart, discount) {
  return cart.map((item) => {
    const discountedPrice = Math.max(0, item.price - discount);

    return {
      name: item.name,
      price: discountedPrice
    };
  });
}

console.log(makeSaleCart(cart, 6));
console.log(cart);