const btnVaciar = document.getElementById('btnVaciar');

const selectCategoria = document.getElementById('selectCategoria');
const btnAnterior = document.getElementById('btnAnterior');
const btnSiguiente = document.getElementById('btnSiguiente');

class CarritoCompras {
    constructor() {
        this.items = this.cargarDesdeStorage();
    }

    agregarProducto(producto) {
        this.items.push(producto);
        this.guardarEnStorage();
        this.actualizarUI();
    }

    vaciar() {
        this.items = [];
        this.guardarEnStorage();
        this.actualizarUI();
    }

    calcularTotal() {
        return this.items.reduce((total, item) => total + item.precio, 0);
    }

    guardarEnStorage() {
        const jsonString = JSON.stringify(this.items);
        localStorage.setItem('carrito_amazon', jsonString);
    }

    cargarDesdeStorage() {
        const guardado = localStorage.getItem('carrito_amazon');
        return guardado ? JSON.parse(guardado) : [];
    }

    actualizarUI() {
        const countElement = document.getElementById('cartCount');
        const totalElement = document.getElementById('cartTotal');

        if (countElement) countElement.textContent = this.items.length;
        if (totalElement) totalElement.textContent = this.calcularTotal().toFixed(2);
    }
}

const miCarrito = new CarritoCompras();

let catalogoGlobal = [];          
let paginaCarrusel = 0;           
let cantidadPorPagina = 4;

btnVaciar.addEventListener('click', () => {
    miCarrito.vaciar();
});

const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', (evento) => {
        const termino = evento.target.value.trim().toLowerCase();
        const productosFiltrados = catalogoGlobal.filter(producto =>
            producto.nombre.toLowerCase().includes(termino)
        );
        renderizarCatalogo(productosFiltrados);
    });
}

selectCategoria.addEventListener('change', (evento) => {
    const categoria = evento.target.value; // Ahora usamos el atributo 'value' (all, Electrónica, etc.)

    if (categoria === 'all') {
        renderizarCatalogo(catalogoGlobal);
    } else {
        const filtrados = catalogoGlobal.filter(p => p.categoria === categoria);
        renderizarCatalogo(filtrados);
    }
});

// Filtros de la barra secundaria (sub-nav)
document.querySelectorAll('.filter-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const categoria = link.getAttribute('data-category');
        
        // Sincronizar el select superior
        const select = document.getElementById('selectCategoria');
        if (select) select.value = categoria;

        // Si estamos en la página principal, filtramos. Si no, redirigimos con el parámetro.
        if (document.getElementById('productosGrid')) {
            if (categoria === 'all') {
                renderizarCatalogo(catalogoGlobal);
            } else {
                const filtrados = catalogoGlobal.filter(p => p.categoria === categoria);
                renderizarCatalogo(filtrados);
            }
        } else {
            window.location.href = `index.html?categoria=${encodeURIComponent(categoria)}`;
        }
    });
});


btnAnterior.addEventListener('click', () => {
    if (paginaCarrusel > 0) {
        paginaCarrusel--;
        renderizarCarrusel();
    }
});

btnSiguiente.addEventListener('click', () => {
    const totalPaginas = Math.ceil(catalogoGlobal.length / 4);

    if (paginaCarrusel < totalPaginas - 1) {
        paginaCarrusel++;
        renderizarCarrusel();
    }
});

function renderizarCarrusel() {
    const grid = document.getElementById('carruselGrid');
    const info = document.getElementById('carruselInfo');
    if (!grid || !info) return;

    const inicio = paginaCarrusel * 4;
    const fin    = inicio + 4;
    const productosDeEstaPagina = catalogoGlobal.slice(inicio, fin);

    grid.innerHTML = ''; 

    productosDeEstaPagina.forEach(producto => {
        grid.appendChild(crearTarjeta(producto));
    });

    const desde = inicio + 1;
    const hasta = Math.min(fin, catalogoGlobal.length);
    const lang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'es';
    const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
    
    // Fallback if keys are missing
    const showingTxt = t.home.showing || 'Mostrando';
    const ofTxt = t.home.of || 'de';
    const productsTxt = t.cart.products || 'productos';
    
    info.textContent = `${showingTxt} ${desde}–${hasta} ${ofTxt} ${catalogoGlobal.length} ${productsTxt}`;

    const totalPaginas = Math.ceil(catalogoGlobal.length / 4);
    btnAnterior.disabled = paginaCarrusel === 0;
    btnSiguiente.disabled = paginaCarrusel >= totalPaginas - 1;
}

function cambiarCantidad(columnas) {
    document.getElementById('productosGrid').style.gridTemplateColumns = `repeat(${columnas}, 1fr)`;

    document.querySelectorAll('.btn-cantidad').forEach(btn => {
        btn.classList.remove('activo');
        if (parseInt(btn.textContent) === columnas) btn.classList.add('activo');
    });
}

function renderizarCatalogo(productos) {
    const grid = document.getElementById('productosGrid');
    if (!grid) return;
    grid.innerHTML = '';
    productos.forEach(producto => grid.appendChild(crearTarjeta(producto)));
}

function crearTarjeta(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const lang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'es';
    const t = TRANSLATIONS[lang] || TRANSLATIONS.es;

    const nombre = getLocalized(producto, 'nombre');
    const imagenHTML = producto.imagen.includes('/') || producto.imagen.includes('.') 
        ? `<img src="${producto.imagen}" alt="${nombre}">` 
        : producto.imagen;

    card.innerHTML = `
        <div class="producto-emoji">${imagenHTML}</div>
        <h3 class="producto-nombre">${nombre}</h3>
        <p class="producto-precio">${producto.precio.toFixed(2)} €</p>
        <button class="btn-agregar" data-id="${producto.id}">${t.home.addCart}</button>
    `;

    card.addEventListener('click', () => {
        window.location.href = `especifico.html?id=${producto.id}`;
    });

    const btn = card.querySelector('.btn-agregar');
    btn.addEventListener('click', (evento) => {
        evento.stopPropagation(); 

        miCarrito.agregarProducto(producto);

        const textoOriginal = btn.innerHTML;
        const lang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'es';
        const t = TRANSLATIONS[lang] || TRANSLATIONS.es;

        btn.innerHTML = `<img src="img/check-icono.png" class="icon-check" alt="Check"> ${t.home.added}`;
        btn.style.backgroundColor = '#e3f0e6';
        btn.style.borderColor     = '#88c498';

        setTimeout(() => {
            btn.innerHTML          = textoOriginal;
            btn.style.backgroundColor = '';
            btn.style.borderColor     = '';
        }, 1500);
    });

    return card;
}

async function iniciarApp() {
    verificarAuth();
    setupHeaderActions();
    try {
        const response = await fetch('./json/data.json');
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

        catalogoGlobal = await response.json();

        renderizarCarrusel();
        
        // Comprobar si venimos de otra página con un filtro de categoría
        const params = new URLSearchParams(window.location.search);
        const catUrl = params.get('categoria');
        if (catUrl && catUrl !== 'all') {
            const select = document.getElementById('selectCategoria');
            if (select) select.value = catUrl;
            const filtrados = catalogoGlobal.filter(p => p.categoria === catUrl);
            renderizarCatalogo(filtrados);
        } else {
            renderizarCatalogo(catalogoGlobal);
        }

        miCarrito.actualizarUI();

    } catch (error) {
        console.error('Error al cargar los productos:', error);
        const lang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'es';
        const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
        const grid = document.getElementById('productosGrid');
        if (grid) {
            grid.innerHTML = `<p>${t.home.loadingError || 'Error al cargar los productos.'}</p>`;
        }
    }
}

// Add language change listener
window.addEventListener('langChanged', () => {
    renderizarCarrusel();
    renderizarCatalogo(catalogoGlobal);
    verificarAuth();
});

function verificarAuth() {
    const authUser = localStorage.getItem('auth_user');
    const navUserName = document.getElementById('navUserName');
    
    if (authUser && navUserName) {
        try {
            const user = JSON.parse(authUser);
            navUserName.textContent = `Hola, ${user.name}`;
            const navAccount = document.getElementById('navAccount');
            if (navAccount) {
                let adminLink = '';
                if (user.is_admin || user.role_id === 1) {
                    adminLink = `<a href="admin.html" style="color: black; padding: 6px 0; display: block; text-decoration: none;" data-i18n="nav.adminPanel">Panel de Admin</a>`;
                }
                
                const lang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'es';
                const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
                
                navAccount.innerHTML = `
                    <div style="color: white; cursor: pointer; text-decoration: none; position: relative;" id="menuCuenta">
                        <span class="nav-top-text" data-i18n="nav.helloUser" data-i18n-param="${user.name}">${t.nav.helloUser.replace('{0}', user.name)}</span>
                        <span class="nav-bottom-text"><span data-i18n="nav.myAccount">${t.nav.myAccount}</span> <span class="arrow-down">▾</span></span>
                        <div class="dropdown-content" style="display: none; position: absolute; background-color: #f9f9f9; min-width: 160px; box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2); z-index: 1; padding: 12px; border-radius: 4px; top: 100%;">
                            <a href="perfil.html" style="color: black; padding: 6px 0; display: block; text-decoration: none;" data-i18n="nav.myAccount">${t.nav.myAccount}</a>
                            ${adminLink}
                            <a href="#" id="btnLogout" style="color: black; padding: 6px 0; display: block; text-decoration: none;" data-i18n="nav.logout">${t.nav.logout}</a>
                        </div>
                    </div>
                `;
                
                document.getElementById('menuCuenta').addEventListener('mouseenter', function() {
                    this.querySelector('.dropdown-content').style.display = 'block';
                });
                document.getElementById('menuCuenta').addEventListener('mouseleave', function() {
                    this.querySelector('.dropdown-content').style.display = 'none';
                });
                
                document.getElementById('btnLogout').addEventListener('click', async (e) => {
                    e.preventDefault();
                    try {
                        const token = localStorage.getItem('auth_token');
                        if (token) {
                            await fetch('http://127.0.0.1:8000/api/logout', {
                                method: 'POST',
                                headers: {
                                    'Authorization': `Bearer ${token}`,
                                    'Accept': 'application/json'
                                }
                            });
                        }
                    } catch(err) {}
                    localStorage.removeItem('auth_token');
                    localStorage.removeItem('auth_user');
                    window.location.reload();
                });
            }
        } catch (e) {
            console.error(e);
        }
    }
}

function setupHeaderActions() {
    const btnOrders = document.getElementById('btnOrders');

    if (btnOrders) {
        btnOrders.addEventListener('click', () => {
            const token = localStorage.getItem('auth_token');
            if (!token) {
                window.location.href = 'login.html';
            } else {
                window.location.href = 'perfil.html?tab=pedidos';
            }
        });
    }
}

/**
 * Obtiene el valor traducido de un campo de producto (nombre o descripción)
 */
function getLocalized(producto, field) {
    const lang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'es';
    if (lang === 'es') return producto[field];
    
    // Si existe el objeto de traducciones y tiene el idioma y campo solicitado
    if (producto.translations && producto.translations[lang] && producto.translations[lang][field]) {
        return producto.translations[lang][field];
    }
    
    return producto[field]; // Fallback al original (español)
}

iniciarApp();
