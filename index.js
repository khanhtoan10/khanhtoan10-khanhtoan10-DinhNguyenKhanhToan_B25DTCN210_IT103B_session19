const products = [
  { id: 1, name: "Tai nghe Bluetooth TWS", price: 320000, img: "https://picsum.photos/seed/mp19-tws/1200/800", desc: "Chống ồn nhẹ, pin 20h, kết nối ổn định." },
  { id: 2, name: "Bàn phím cơ 87 phím", price: 790000, img: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=60", desc: "Switch blue, led trắng, gõ sướng tay." },
  { id: 3, name: "Chuột không dây công thái học", price: 450000, img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=60", desc: "Thiết kế ergonomic, sạc USB-C." },
  { id: 4, name: "USB 64GB", price: 120000, img: "https://picsum.photos/seed/mp19-usb/1200/800", desc: "Nhỏ gọn, tốc độ đọc/ghi ổn định." },
  { id: 5, name: "Đế tản nhiệt laptop", price: 210000, img: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=1200&q=60", desc: "2 quạt gió, đỡ mỏi cổ tay." },
  { id: 6, name: "Cáp sạc Type-C 1m", price: 80000, img: "https://picsum.photos/seed/mp19-cable/1200/800", desc: "Bọc dù, hỗ trợ sạc nhanh." }
];





let cart = JSON.parse(localStorage.getItem('mini_shop_cart')) || [];




const productsGrid = document.getElementById('products-grid');
const cartTbody = document.getElementById('cart-tbody');
const cartEmpty = document.getElementById('cart-empty');
const clearCartBtn = document.getElementById('clear-cart-btn');




const productCountBadge = document.getElementById('product-count-badge');
const cartLinesBadge = document.getElementById('cart-lines-badge');
const cartQtyBadge = document.getElementById('cart-qty-badge');
const statLines = document.getElementById('stat-lines');
const statQty = document.getElementById('stat-qty');
const statTotal = document.getElementById('stat-total');





function renderProducts() {
  productCountBadge.innerText = `${products.length} sản phẩm`;
  productsGrid.innerHTML = products.map(p => `
    <article class="card">
      <div class="card-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-footer">
          <div class="price">${formatCurrency(p.price)}</div>
          <button class="btn btn-primary" onclick="addToCart(${p.id})">Thêm vào giỏ</button>
        </div>
      </div>
    </article>
  `).join('');
}




function renderCart() {
  if (cart.length === 0) {
    cartEmpty.classList.remove('hidden');
    cartTbody.closest('.table-wrap').classList.add('hidden');
  } else {
    cartEmpty.classList.add('hidden');
    cartTbody.closest('.table-wrap').classList.remove('hidden');
    
    cartTbody.innerHTML = cart.map(item => `
      <tr>
        <td>${item.name}</td>
        <td class="right">${formatCurrency(item.price)}</td>
        <td class="center">
          <div class="qty-actions">
            <button class="btn-qty" onclick="updateQty(${item.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button class="btn-qty" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </td>
        <td class="right">${formatCurrency(item.price * item.quantity)}</td>
        <td class="center">
          <button class="btn-text-danger" onclick="removeFromCart(${item.id})">Xóa</button>
        </td>
      </tr>
    `).join('');
  }
  updateStats();
  localStorage.setItem('mini_shop_cart', JSON.stringify(cart));
}





window.addToCart = function(id) {
  const product = products.find(p => p.id === id);
  const cartItem = cart.find(item => item.id === id);

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  renderCart();
};

window.updateQty = function(id, change) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      renderCart();
    }
  }
};

window.removeFromCart = function(id) {
  const item = cart.find(i => i.id === id);
  if (confirm(`Xóa ${item.name} khỏi giỏ hàng?`)) {
    cart = cart.filter(i => i.id !== id);
    renderCart();
  }
};

clearCartBtn.onclick = function() {
  if (cart.length > 0 && confirm("Bạn có chắc muốn xóa sạch giỏ hàng không?")) {
    cart = [];
    renderCart();
  }
};






function updateStats() {
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);




  cartLinesBadge.innerText = `${cart.length} dòng`;
  cartQtyBadge.innerText = `${totalQty} món`;




  statLines.innerText = cart.length;
  statQty.innerText = totalQty;
  statTotal.innerText = formatCurrency(totalPrice);
}

function formatCurrency(num) {
  return num.toLocaleString('vi-VN') + ' VNĐ';
}




renderProducts();
renderCart();