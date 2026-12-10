// Cart
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}
function addToCart(id, quantity = 1) {
    const cart = getCart();
    const item = cart.find(i => i.productId === id);
    if (item) item.quantity += quantity;
    else cart.push({ productId: id, quantity });
    saveCart(cart);
}
function clearCart() {
    localStorage.removeItem('cart');
}

// Light / dark mode
function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
}
document.documentElement.dataset.theme = localStorage.getItem('theme') || 'light';
