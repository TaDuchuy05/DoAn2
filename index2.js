let cart = [];

function addToCart(name, price, img) {
    let item = cart.find(i => i.name === name);

    if (item) item.qty++;
    else cart.push({ name, price, img, qty: 1 });

    renderCart();
}

function changeQty(name, type) {
    let item = cart.find(i => i.name === name);
    if (!item) return;

    if (type === "+") item.qty++;
    else item.qty--;

    if (item.qty <= 0) cart = cart.filter(i => i.name !== name);

    renderCart();
}

function renderCart() {
    let box = document.getElementById("cart-items");
    let empty = document.getElementById("empty-cart");

    box.innerHTML = "";

    if (cart.length === 0) {
        empty.style.display = "block";
        return;
    }

    empty.style.display = "none";

    let total = 0;

    cart.forEach(item => {
        total += item.qty * item.price;

        box.innerHTML += `
        <div class="cart-item">
            <div class="empty-placeholder" style="width:60px;height:60px"></div>
            <div class="cart-info">
                <div>${item.name}</div>
                <div class="qty-box">
                    <button class="qty-btn" onclick="changeQty('${item.name}', '-')">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty('${item.name}', '+')">+</button>
                </div>
            </div>
            <div>${(item.price * item.qty).toLocaleString()}đ</div>
        </div>
        `;
    });

    document.getElementById("total-price").innerText = total.toLocaleString();
}
function renderCart() {
    let box = document.getElementById("cart-items");
    let empty = document.getElementById("empty-cart");

    box.innerHTML = "";

    if (cart.length === 0) {
        empty.style.display = "block";
        return;
    }

    empty.style.display = "none";

    let total = 0;

    cart.forEach(item => {
        total += item.qty * item.price;

        box.innerHTML += `
        <div class="cart-item">
            <img src="${item.img}" class="cart-img">
            
            <div class="cart-info">
                <div>${item.name}</div>
                <div class="qty-box">
                    <button class="qty-btn" onclick="changeQty('${item.name}', '-')">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty('${item.name}', '+')">+</button>
                </div>
            </div>

            <div>${(item.price * item.qty).toLocaleString()}đ</div>
        </div>
        `;
    });

    document.getElementById("total-price").innerText = total.toLocaleString();
}
