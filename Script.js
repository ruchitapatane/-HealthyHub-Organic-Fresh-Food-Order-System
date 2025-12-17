(function () {

    const cartKey = 'healthyhub_cart_v1';

    const cartCountEl = document.getElementById('cart-count');

    const cartItemsEl = document.getElementById('cart-items');

    const cartTotalEl = document.getElementById('cart-total');

    const addBtns = document.querySelectorAll('.add-to-cart');

    const clearBtn = document.getElementById('clearCart');

    const checkoutBtn = document.getElementById('checkoutBtn');

    const backToTop = document.getElementById('backToTop');

    const darkToggle = document.getElementById('darkToggle');

    function loadCart() { try { return JSON.parse(localStorage.getItem(cartKey)) || {}; } catch (e) { return {}; } }
    function saveCart(c) { localStorage.setItem(cartKey, JSON.stringify(c)); }

    function updateCartUI() {
        const cart = loadCart(); const ids = Object.keys(cart);
        let count = 0, total = 0;
        cartItemsEl.innerHTML = '';


        ids.forEach(id => {
            const item = cart[id]; count += item.qty; total += item.qty * item.price;
            const row = document.createElement('div'); row.className = 'd-flex align-items-center mb-3';
            row.innerHTML = `        
        <div class="me-3">
          <img src="${item.img}" width="60" height="60" class="rounded" alt="${item.name}">
        </div>
        <div class="flex-grow-1">
          <div class="fw-bold">${item.name}</div>
          <div class="small text-muted">Rs.${item.price} x ${item.qty}</div>
        </div>
        <div class="ms-2 d-flex flex-column align-items-end">
          <button class="btn btn-sm btn-outline-secondary mb-1 change-qty" data-id="${id}" data-op="+">+</button>
          <button class="btn btn-sm btn-outline-secondary change-qty" data-id="${id}" data-op="-">-</button>
        </div>`;
            cartItemsEl.appendChild(row);
        });

        cartCountEl.textContent = count;
        cartTotalEl.textContent = `Rs.${total}`;
    }

    addBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const name = btn.dataset.name;
            const price = Number(btn.dataset.price);
            const img = btn.dataset.img;
            const cart = loadCart();

            if (!cart[id]) cart[id] = { id, name, price, img, qty: 0 };
            cart[id].qty++;

            saveCart(cart); updateCartUI();

            btn.textContent = 'Added ✓';
            setTimeout(() => btn.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart', 900);
        });
    });

    cartItemsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.change-qty'); if (!btn) return;
        const id = btn.dataset.id, op = btn.dataset.op;
        const cart = loadCart(); if (!cart[id]) return;
        if (op === '+') cart[id].qty++; else cart[id].qty--;
        if (cart[id].qty <= 0) delete cart[id];
        saveCart(cart); updateCartUI();
    });

    clearBtn.addEventListener('click', () => { localStorage.removeItem(cartKey); updateCartUI(); });
    checkoutBtn.addEventListener('click', () => {
        const cart = loadCart(); if (!Object.keys(cart).length) return alert('Your cart is empty!');
        alert('CartCheckout successful! ');
        localStorage.removeItem(cartKey); updateCartUI();
        const offcanvas = bootstrap.Offcanvas.getInstance(document.querySelector('#cartOffcanvas')); if (offcanvas) offcanvas.hide();
    });

    window.addEventListener('scroll', () => backToTop.style.display = window.scrollY > 300 ? 'block' : 'none');
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


    document.getElementById('registerForm').addEventListener('submit', function (e) {

        e.preventDefault();
        const name = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        if (!name || !email) return alert('Please fill required fields');
        localStorage.setItem('healthyhub_user', JSON.stringify({ name, email }));
        alert('Registration successful!');
        const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal')); if (modal) modal.hide();
        
    });



    document.getElementById('loginForm').addEventListener('submit', function (e) {

        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const pass = document.getElementById('login-pass').value.trim();
        const saved = JSON.parse(localStorage.getItem('healthyhub_user') || 'null');
        if (saved && saved.email === email) {
            alert('Login successful! Welcome ' + saved.name);
            const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal')); if (modal) modal.hide();
        } else alert('No such user in . Please register first.');

    });


    updateCartUI();

    const storedTheme = localStorage.getItem('healthyhub_theme');
    if (storedTheme === 'dark') document.body.classList.add('dark');

    darkToggle.addEventListener('click', () => {

        document.body.classList.toggle('dark');
        localStorage.setItem('healthyhub_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });

})();