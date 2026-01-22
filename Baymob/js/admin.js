document.addEventListener('DOMContentLoaded', () => {
    const loginSection = document.getElementById('login-section');
    const dashboardSection = document.getElementById('dashboard-section');
    const loginForm = document.getElementById('login-form');
    const productForm = document.getElementById('product-form');
    const productList = document.getElementById('admin-product-list');

    // Simple client-side auth
    const ADMIN_PASS = 'baymob2026';

    const checkAuth = () => {
        if (localStorage.getItem('baymob_auth') === 'true') {
            showDashboard();
        }
    };

    const showDashboard = () => {
        loginSection.style.display = 'none';
        dashboardSection.style.display = 'block';
        renderProducts();
    };

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const password = document.getElementById('password').value;
        if (password === ADMIN_PASS) {
            localStorage.setItem('baymob_auth', 'true');
            showDashboard();
        } else {
            alert('Incorrect Password');
        }
    });

    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('baymob_auth');
        window.location.reload();
    });

    // Image to Base64
    const fileInput = document.getElementById('product-image');
    let currentImageBase64 = null;

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                currentImageBase64 = reader.result;
            };
            reader.readAsDataURL(file);
        }
    });

    productForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!currentImageBase64) {
            alert('Please select an image');
            return;
        }

        const newProduct = {
            id: Store.generateId(),
            title: document.getElementById('product-title').value,
            category: document.getElementById('product-category').value,
            price: document.getElementById('product-price').value,
            description: document.getElementById('product-desc').value,
            image: currentImageBase64
        };

        Store.addProduct(newProduct);
        productForm.reset();
        currentImageBase64 = null;
        renderProducts();
        alert('Product Added Successfully');
    });

    window.deleteProduct = (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            Store.removeProduct(id);
            renderProducts();
        }
    };

    const renderProducts = () => {
        const products = Store.getAllProducts();
        productList.innerHTML = products.map(product => `
            <div class="admin-product-card">
                <img src="${product.image}" alt="${product.title}">
                <h4>${product.title}</h4>
                <p>${product.price} BGN</p>
                <button onclick="deleteProduct('${product.id}')" class="delete-btn">Delete</button>
            </div>
        `).join('');
    };

    checkAuth();
});
