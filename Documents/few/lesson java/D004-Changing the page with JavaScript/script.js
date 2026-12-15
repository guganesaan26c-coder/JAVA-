function showshelf(cart, shelf) {
    const shelfContainer = document.getElementById(shelf);
    const shelfTitle = document.querySelector("#shelf-title");

    shelfContainer.innerHTML = ""; // Clear previous shelf items

    const barginItems = cart.filter(item => item.price < 20);

    barginItems.forEach(item => {
        const itemElement = document.createElement("div");
        itemElement.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: $${item.price.toFixed(2)}</p>
        `;
        shelfContainer.appendChild(itemElement);
    });

    shelfTitle.textContent = `Bargain Shelf - ${barginItems.length} items`;

      if (bargains.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "No bargains today";
    shelfList.appendChild(emptyItem);
  } else {
    for (const item of bargains) {
      const li = document.createElement("li");
      li.textContent = `${item.name} RM${item.price}`;
      shelfList.appendChild(li);
    }
  }
}
    


