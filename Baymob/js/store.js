const STORE_KEY = 'baymob_products_v2'; // Changed key to reset/separate from v1

const CATEGORIES = {
    'dining': 'Трапезария',
    'bedroom': 'Спалня',
    'kids': 'Детска стая',
    'wall-unit': 'Секция'
};

const Store = {
    getCategories: () => CATEGORIES,

    getAllProducts: () => {
        const products = localStorage.getItem(STORE_KEY);
        return products ? JSON.parse(products) : [];
    },

    addProduct: (product) => {
        const products = Store.getAllProducts();
        products.push(product);
        localStorage.setItem(STORE_KEY, JSON.stringify(products));
    },

    removeProduct: (id) => {
        let products = Store.getAllProducts();
        products = products.filter(p => p.id !== id);
        localStorage.setItem(STORE_KEY, JSON.stringify(products));
    },

    getProductsByCategory: (categoryKey) => {
        const products = Store.getAllProducts();
        if (categoryKey === 'all') return products;
        return products.filter(p => p.category === categoryKey);
    },

    generateId: () => {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
};
