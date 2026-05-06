
class CarritoCompras {
    constructor() {
        this.items = this.cargarDesdeStorage();
        this.actualizarUI();
    }

    cargarDesdeStorage() {
        const guardado = localStorage.getItem('carrito_amazon'); //
        return guardado ? JSON.parse(guardado) : []; //
    }

    guardarEnStorage() {
        const jsonString = JSON.stringify(this.items); //
        localStorage.setItem('carrito_amazon', jsonString); //
    }

    eliminarProducto(index) {
        this.items.splice(index, 1);
        this.guardarEnStorage();
        this.actualizarUI();
        renderizarListaCarrito(); 
    }

    vaciar() {
        this.items = [];
        this.guardarEnStorage();
        this.actualizarUI();
        renderizarListaCarrito();
    }

    calcularTotal() {
        return this.items.reduce((total, item) => total + item.precio, 0); //
    }

    actualizarUI() {
        const countElement = document.getElementById('cartCount');
        const resumenCount = document.getElementById('resumenCount');
        const totalElement = document.getElementById('cartTotal');
        
        if (countElement) countElement.textContent = this.items.length;
        if (resumenCount) resumenCount.textContent = this.items.length;
        if (totalElement) totalElement.textContent = this.calcularTotal().toFixed(2);
    }
}

const miCarrito = new CarritoCompras();

const btnVaciar = document.getElementById('btnVaciar');
if (btnVaciar) {
    btnVaciar.addEventListener('click', () => {
        miCarrito.vaciar();
    });
}

const btnTramitar = document.querySelector('.btn-tramitar');
if (btnTramitar) {
    btnTramitar.addEventListener('click', () => {
        if (miCarrito.items.length === 0) {
            const lang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'es';
            const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
            alert(t.checkout.emptyCart || 'El carrito está vacío');
            return;
        }
        window.location.href = 'checkout.html';
    });
}

// Language listener
window.addEventListener('langChanged', () => {
    renderizarListaCarrito();
    miCarrito.actualizarUI();
});

function renderizarListaCarrito() {
    const contenedor = document.getElementById('cartItemsContainer');
    contenedor.innerHTML = '';

    if (miCarrito.items.length === 0) {
        const lang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'es';
        const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
        contenedor.innerHTML = `<div class="carrito-vacio">${t.cart.empty || 'Tu cesta de Amazon está vacía.'}</div>`;
        return;
    }

    miCarrito.items.forEach((producto, index) => {
        const itemDiv = document.createElement('div'); //
        itemDiv.className = 'cart-item';
        
        const lang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'es';
        const t = TRANSLATIONS[lang] || TRANSLATIONS.es;

        itemDiv.innerHTML = `
            <div class="item-emoji">${producto.imagen}</div>
            <div class="item-detalles">
                <h3 class="item-nombre">${producto.nombre}</h3>
                <p class="item-en-stock">${t.cart.inStock || 'En stock'}</p>
                <button class="btn-eliminar" data-index="${index}">${t.cart.delete || 'Eliminar'}</button>
            </div>
            <div class="item-precio">${producto.precio.toFixed(2)} €</div>
        `;

        const btnEliminar = itemDiv.querySelector('.btn-eliminar');
        btnEliminar.addEventListener('click', (evento) => {
            const indexAEliminar = evento.target.getAttribute('data-index'); //
            miCarrito.eliminarProducto(indexAEliminar);
        });
        
        contenedor.appendChild(itemDiv); //
    });
}

renderizarListaCarrito();