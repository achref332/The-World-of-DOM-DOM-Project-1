const cartItems = document.querySelectorAll(".cart-item");

function updateTotal() {
  let total = 0;
  document.querySelectorAll(".cart-item").forEach(item => {
    const price = parseFloat(item.querySelector(".price").textContent);
    const quantity = parseInt(item.querySelector(".quantity").textContent);
    total += price * quantity;
  });
  document.querySelector(".total-price").textContent = total.toFixed(2) + " $";
}

cartItems.forEach(item => {
  const plusBtn = item.querySelector(".plus-btn");
  const minusBtn = item.querySelector(".minus-btn");
  const quantityEl = item.querySelector(".quantity");
  const deleteBtn = item.querySelector(".delete-btn");
  const likeBtn = item.querySelector(".like-btn");

  plusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityEl.textContent);
    quantityEl.textContent = quantity + 1;
    updateTotal();
  });

  minusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityEl.textContent);
    if (quantity > 1) {
      quantityEl.textContent = quantity - 1;
      updateTotal();
    }
  });

  deleteBtn.addEventListener("click", () => {
    item.remove();
    updateTotal();
  });

  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
  });
});

updateTotal();
