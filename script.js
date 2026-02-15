// --- CONFIGURATION ---
const UPI_ID = "9065012801"; 
const FREE_DELIVERY_LIMIT = 200;
const DELIVERY_CHARGE = 29;

// --- DATA: Products with Updated Filenames (.jpg.jpeg) ---
const products = {
    chowmein: [
        {n: "Veg Chowmein", h: 30, f: 60, img: "images/veg_chow.jpg.jpeg"},
        {n: "Manchurian Chowmein", h: 50, f: 100, img: "images/manchurian_chow.jpg.jpeg"},
        {n: "Paneer Chowmein", h: 70, f: 140, img: "images/paneer_chow.jpg.jpeg"},
        {n: "Egg Chowmein", h: 50, f: 100, img: "images/egg_chow.jpg.jpeg"},
        {n: "Chicken Chowmein", h: 70, f: 140, img: "images/chicken_chow.jpg.jpeg"}
    ],
    rolls: [
        {n: "Single Egg Roll", p: 30, img: "images/single_egg_roll.jpg.jpeg"},
        {n: "Double Egg Roll", p: 40, img: "images/double_egg_roll.jpg.jpeg"},
        {n: "Dbl Egg Chicken Roll", p: 70, img: "images/double_egg_chicken_roll.jpg.jpeg"},
        {n: "Sgl Egg Chicken Roll", p: 60, img: "images/single_egg_chicken_roll.jpg.jpeg"},
        {n: "Chicken Roll", p: 60, img: "images/chicken_roll.jpg.jpeg"},
        {n: "Dbl Egg Paneer Roll", p: 80, img: "images/double_egg_paneer_roll.jpg.jpeg"},
        {n: "Sgl Egg Paneer Roll", p: 70, img: "images/single_egg_paneer_roll.jpg.jpeg"},
        {n: "Paneer Roll", p: 60, img: "images/paneer_roll.jpg.jpeg"},
        {n: "Veg Roll", p: 25, img: "images/veg_roll.jpg.jpeg"}
    ],
    chilli: [
        {n: "Chicken Chilli", h: 80, f: 160, img: "images/chicken_chilli.jpg.jpeg"},
        {n: "Paneer Chilli", h: 90, f: 180, img: "images/paneer_chilli.jpg.jpeg"},
        {n: "Mushroom Chilli", h: 90, f: 180, img: "images/mushroom_chilli.jpg.jpeg"},
        {n: "Manchurian", h: 40, f: 80, img: "images/manchurian.jpg.jpeg"}
    ]
};

// --- INITIALIZE ---
let cart = [];
let gpsLink = "";

window.onload = function() {
    renderMenu();
};

function renderMenu() {
    // Render Chowmein
    let chowHTML = products.chowmein.map(i => `
        <div class="product-card">
            <div class="img-box"><img src="${i.img}" onerror="this.src='https://placehold.co/400?text=Error'"></div>
            <div class="details">
                <h3>${i.n}</h3>
                <p class="price">H ₹${i.h} | F ₹${i.f}</p>
                <div class="btn-group">
                    <button onclick="addToCart('${i.n} (H)', ${i.h})">H</button>
                    <button onclick="addToCart('${i.n} (F)', ${i.f})">F</button>
                </div>
            </div>
        </div>
    `).join('');
    document.getElementById('chowmein-grid').innerHTML = chowHTML;

    // Render Rolls
    let rollHTML = products.rolls.map(i => `
        <div class="product-card">
            <div class="img-box"><img src="${i.img}" onerror="this.src='https://placehold.co/400?text=Error'"></div>
            <div class="details">
                <h3>${i.n}</h3>
                <p class="price">₹${i.p}</p>
                <button style="width:100%" onclick="addToCart('${i.n}', ${i.p})">ADD +</button>
            </div>
        </div>
    `).join('');
    document.getElementById('rolls-grid').innerHTML = rollHTML;

    // Render Chilli
    let chilliHTML = products.chilli.map(i => `
        <div class="product-card">
            <div class="img-box"><img src="${i.img}" onerror="this.src='https://placehold.co/400?text=Error'"></div>
            <div class="details">
                <h3>${i.n}</h3>
                <p class="price">H ₹${i.h} | F ₹${i.f}</p>
                <div class="btn-group">
                    <button onclick="addToCart('${i.n} (H)', ${i.h})">H</button>
                    <button onclick="addToCart('${i.n} (F)', ${i.f})">F</button>
                </div>
            </div>
        </div>
    `).join('');
    document.getElementById('chilli-grid').innerHTML = chilliHTML;
}

// --- CART LOGIC ---
function addToCart(name, price) {
    cart.push({name, price});
    updateCartUI();
    if(navigator.vibrate) navigator.vibrate(50);
}

function updateCartUI() {
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('total-qty').innerText = cart.length;
    document.getElementById('total-price').innerText = total;

    let cartBar = document.getElementById('bottom-cart');
    if (cart.length > 0) cartBar.style.display = 'flex';
    else { cartBar.style.display = 'none'; closeModal(); }

    renderCartItems();
}

function renderCartItems() {
    let html = cart.map((item, index) => `
        <div style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #eee;">
            <span>${item.name}</span>
            <span style="font-weight:bold;">₹${item.price} <i class="fas fa-trash" style="color:red; margin-left:10px; cursor:pointer;" onclick="removeItem(${index})"></i></span>
        </div>
    `).join('');
    document.getElementById('cart-items-container').innerHTML = html;

    let subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    let fee = subtotal >= FREE_DELIVERY_LIMIT ? 0 : DELIVERY_CHARGE;
    let grand = subtotal + fee;

    document.getElementById('bill-subtotal').innerText = "₹" + subtotal;
    document.getElementById('bill-delivery').innerText = fee === 0 ? "FREE" : "₹" + fee;
    document.getElementById('bill-grand').innerText = "₹" + grand;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function openModal() { document.getElementById('checkout-modal').style.display = 'flex'; }
function closeModal() { document.getElementById('checkout-modal').style.display = 'none'; }

function getGPS() {
    if(!document.getElementById('user-address').value) {
        alert("Please enter address first!"); return;
    }
    document.getElementById('gps-btn').innerHTML = '<i class="fas fa-spinner fa-spin"></i> Locating...';
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            gpsLink = `https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`;
            document.getElementById('gps-btn').style.display = 'none';
            document.getElementById('payment-options').style.display = 'block';
        }, () => {
            alert("Location access denied.");
            document.getElementById('gps-btn').innerHTML = '📍 Retry GPS';
        });
    } else { alert("GPS not supported"); }
}

function placeOrder(method) {
    let subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    let fee = subtotal >= FREE_DELIVERY_LIMIT ? 0 : DELIVERY_CHARGE;
    let grand = subtotal + fee;
    let addr = document.getElementById('user-address').value;

    let msg = `*New Order - Sufra Royal Food*%0A--------------------------------%0A`;
    cart.forEach(i => msg += `▪️ ${i.name}: ₹${i.price}%0A`);
    msg += `--------------------------------%0A*Subtotal:* ₹${subtotal}%0A*Delivery:* ${fee===0?'FREE':'₹'+fee}%0A*GRAND TOTAL: ₹${grand}*%0A--------------------------------%0A*Payment:* ${method}%0A*Address:* ${addr}%0A*Location:* ${gpsLink}`;

    if(method.includes('UPI')) {
        let upiLink = `upi://pay?pa=${UPI_ID}&pn=SufraRoyalFood&am=${grand}&cu=INR`;
        if(confirm(`Total to pay: ₹${grand}\nClick OK to open UPI app.`)) {
            window.location.href = upiLink;
            setTimeout(() => {
                window.open(`https://wa.me/91${UPI_ID}?text=${msg}%0A%0A*✅ Payment Screenshot Attached*`, '_blank');
            }, 5000);
        }
    } else {
        window.open(`https://wa.me/91${UPI_ID}?text=${msg}`, '_blank');
    }
}