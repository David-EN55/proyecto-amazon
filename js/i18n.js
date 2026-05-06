/**
 * i18n.js — Sistema de internacionalización
 * Soporta: Español (es), English (en), Català (ca)
 * Uso: añadir atributo data-i18n="clave.subclave" en cualquier elemento HTML
 */

const TRANSLATIONS = {
    es: {
        nav: {
            hello: 'Hola, identifícate',
            helloUser: 'Hola, {0}',
            account: 'Cuenta y listas',
            returns: 'Devoluciones',
            orders: 'y Pedidos',
            cart: 'Cesta',
            clearCart: 'Vaciar carrito',
            subtotal: 'Subtotal',
            search: 'Buscar en Amazon.es',
            all: 'Todo',
            myAccount: 'Mi cuenta',
            logout: 'Cerrar sesión',
            adminPanel: 'Panel de Admin',
            backToStore: '← Volver a la tienda',
            deals: 'Hoy en Oferta',
            customerService: 'Atención al Cliente',
            giftCards: 'Tarjetas de regalo',
            allShort: 'Todos',
            deliveryTo: 'Entrega en',
            updateLocation: 'Actualizar ubicación'
        },
        home: {
            browserTitle: 'Amazon - Inicio',
            featured: 'Productos Destacados',
            catalog: 'Todos los Productos',
            show: 'Ver de:',
            addCart: 'Agregar al carrito',
            added: 'Agregado',
            loading: 'Cargando productos...',
            noProducts: 'No hay productos disponibles.',
            showing: 'Mostrando',
            of: 'de'
        },
        cart: {
            browserTitle: 'Carrito de Compras - Amazon',
            title: 'Cesta de la compra',
            continue: 'Seguir comprando',
            freeShipping: 'Tu pedido es elegible para envío GRATIS.',
            products: 'productos',
            checkout: 'Tramitar pedido',
            empty: 'Tu cesta de Amazon está vacía.',
            inStock: 'En stock',
            delete: 'Eliminar',
            loading: 'Cargando cesta...'
        },
        auth: {
            loginTitle: 'Iniciar sesión',
            registerTitle: 'Crear cuenta',
            email: 'Dirección de e-mail',
            password: 'Contraseña',
            passwordMin: 'Contrasenya (Mínim 8 caràcters)',
            passwordRepeat: 'Vuelve a escribir la contraseña',
            name: 'Tu nombre y apellidos',
            loginBtn: 'Continuar',
            registerBtn: 'Continuar',
            newUser: '¿Eres nuevo en Amazon?',
            createAccount: 'Crea tu cuenta de Amazon',
            alreadyHave: '¿Ya tienes una cuenta?',
            loginLink: 'Iniciar sesión',
            error: 'Error al iniciar sesión',
            connError: 'Error de conexión. Asegúrate de que la API esté encendida.',
            passMismatch: 'Las contraseñas no coinciden.'
        },
        checkout: {
            title: 'Amazon - Tramitar Pedido',
            heading: 'Tramitación del pedido',
            shippingAddress: '1. Datos de envío y pago',
            firstName: 'Nombre',
            lastName: 'Apellidos',
            address: 'Dirección completa',
            email: 'Correo electrónico',
            accountNumber: 'Número de cuenta (IBAN)',
            summary: 'Resumen del pedido',
            total: 'Total',
            placeOrder: 'Realizar pedido',
            emptyCart: 'Tu carrito está vacío.',
            loginRequired: 'Para tramitar tu pedido necesitas',
            loginLink: 'iniciar sesión',
            loginOr: 'o',
            registerLink: 'crear una cuenta',
            success: '¡Pedido realizado con éxito!',
            error: 'Error al realizar el pedido.'
        },
        profile: {
            browserTitle: 'Amazon - Mi Cuenta',
            title: 'Mi cuenta',
            profileTab: '👤 Perfil',
            ordersTab: '📦 Mis Pedidos',
            personalInfo: 'Información personal',
            username: 'Nombre de usuario',
            firstName: 'Nombre',
            lastName: 'Apellidos',
            address: 'Dirección de envío',
            phone: 'Teléfono',
            accountNum: 'Número de cuenta (IBAN)',
            saveBtn: 'Guardar cambios',
            notLogged: 'Debes iniciar sesión para ver tu cuenta.',
            loadingOrders: 'Cargando pedidos...',
            noOrders: 'No tienes pedidos aún. ¡Empieza a comprar!',
            order: 'Pedido',
            items: 'Artículos',
            updateSuccess: '¡Perfil actualizado correctamente!',
            updateError: 'Error al guardar.',
            connError: 'Error de conexión.'
        },
        admin: {
            browserTitle: 'Amazon - Panel de Administración',
            title: 'Panel de Administración',
            products: 'Gestión de Productos',
            newProduct: '+ Nuevo producto',
            name: 'Nombre',
            description: 'Descripción',
            price: 'Precio (€)',
            stock: 'Stock',
            image: 'Imagen',
            category: 'Categoría ID',
            save: 'Guardar',
            cancel: 'Cancelar',
            edit: 'Editar',
            delete: 'Eliminar',
            logout: 'Cerrar sesión',
            viewStore: '← Ver tienda',
            authWarn: 'Debes iniciar sesión como administrador para usar este panel.',
            loading: 'Cargando productos...',
            noProducts: 'No hay productos aún.',
            modalNew: 'Nuevo Producto',
            modalEdit: 'Editar Producto',
            confirmDelete: '¿Eliminar este producto? Esta acción no se puede deshacer.',
            successCreated: 'Producto creado.',
            successUpdated: 'Producto actualizado.',
            successDeleted: 'Producto eliminado.',
            errorFields: 'Nombre y precio son obligatorios.'
        },
        categories: {
            all: 'Todos los productos',
            electronics: 'Electrónica',
            books: 'Libros',
            clothing: 'Ropa',
            accessories: 'Accesorios',
            audio: 'Audio',
            lighting: 'Iluminación',
            storage: 'Almacenamiento',
            audio_cat: 'Audio',
            photography: 'Fotografía',
            furniture: 'Muebles',
            cleaning: 'Limpieza',
            tools: 'Herramientas',
            hardware: 'Hardware',
            home: 'Hogar',
            decor: 'Decoración'
        },
        lang: {
            label: 'Idioma',
        }
    },

    en: {
        nav: {
            hello: 'Hello, sign in',
            helloUser: 'Hello, {0}',
            account: 'Account & Lists',
            returns: 'Returns',
            orders: '& Orders',
            cart: 'Cart',
            clearCart: 'Clear cart',
            subtotal: 'Subtotal',
            search: 'Search Amazon',
            all: 'All',
            myAccount: 'My Account',
            logout: 'Logout',
            adminPanel: 'Admin Panel',
            backToStore: '← Back to store',
            deals: "Today's Deals",
            customerService: 'Customer Service',
            giftCards: 'Gift Cards',
            allShort: 'All',
            deliveryTo: 'Deliver to',
            updateLocation: 'Update location'
        },
        home: {
            browserTitle: 'Amazon - Home',
            featured: 'Featured Products',
            catalog: 'All Products',
            show: 'Show:',
            addCart: 'Add to cart',
            added: 'Added',
            loading: 'Loading products...',
            noProducts: 'No products available.',
            showing: 'Showing',
            of: 'of'
        },
        cart: {
            browserTitle: 'Shopping Cart - Amazon',
            title: 'Shopping Cart',
            continue: 'Continue shopping',
            freeShipping: 'Your order is eligible for FREE Shipping.',
            products: 'products',
            checkout: 'Proceed to checkout',
            empty: 'Your Amazon cart is empty.',
            inStock: 'In Stock',
            delete: 'Delete',
            loading: 'Loading cart...'
        },
        auth: {
            loginTitle: 'Sign in',
            registerTitle: 'Create account',
            email: 'Email address',
            password: 'Password',
            passwordMin: 'Password (Minimum 8 characters)',
            passwordRepeat: 'Re-enter password',
            name: 'Your name',
            loginBtn: 'Continue',
            registerBtn: 'Continue',
            newUser: 'New to Amazon?',
            createAccount: 'Create your Amazon account',
            alreadyHave: 'Already have an account?',
            loginLink: 'Sign in',
            error: 'Error signing in',
            connError: 'Connection error. Make sure the API is running.',
            passMismatch: 'Passwords do not match.'
        },
        checkout: {
            title: 'Amazon - Checkout',
            heading: 'Checkout',
            shippingAddress: '1. Shipping & Payment details',
            firstName: 'First name',
            lastName: 'Last name',
            address: 'Full address',
            email: 'Email address',
            accountNumber: 'Account number (IBAN)',
            summary: 'Order summary',
            total: 'Total',
            placeOrder: 'Place order',
            emptyCart: 'Your cart is empty.',
            loginRequired: 'To place your order you need to',
            loginLink: 'sign in',
            loginOr: 'or',
            registerLink: 'create an account',
            success: 'Order placed successfully!',
            error: 'Error placing order.'
        },
        profile: {
            browserTitle: 'Amazon - My Account',
            title: 'My Account',
            profileTab: '👤 Profile',
            ordersTab: '📦 My Orders',
            personalInfo: 'Personal information',
            username: 'Username',
            firstName: 'First name',
            lastName: 'Last name',
            address: 'Shipping address',
            phone: 'Phone',
            accountNum: 'Account number (IBAN)',
            saveBtn: 'Save changes',
            notLogged: 'You must sign in to view your account.',
            loadingOrders: 'Loading orders...',
            noOrders: 'You have no orders yet. Start shopping!',
            order: 'Order',
            items: 'Items',
            updateSuccess: 'Profile updated successfully!',
            updateError: 'Error saving.',
            connError: 'Connection error.'
        },
        admin: {
            browserTitle: 'Amazon - Admin Panel',
            title: 'Admin Panel',
            products: 'Product Management',
            newProduct: '+ New product',
            name: 'Name',
            description: 'Description',
            price: 'Price ($)',
            stock: 'Stock',
            image: 'Image',
            category: 'Category ID',
            save: 'Save',
            cancel: 'Cancel',
            edit: 'Edit',
            delete: 'Delete',
            logout: 'Logout',
            viewStore: '← View store',
            authWarn: 'You must sign in as an administrator to use this panel.',
            loading: 'Loading products...',
            noProducts: 'No products yet.',
            modalNew: 'New Product',
            modalEdit: 'Edit Product',
            confirmDelete: 'Delete this product? This action cannot be undone.',
            successCreated: 'Product created.',
            successUpdated: 'Product updated.',
            successDeleted: 'Product deleted.',
            errorFields: 'Name and price are required.'
        },
        categories: {
            all: 'All products',
            electronics: 'Electronics',
            books: 'Books',
            clothing: 'Clothing',
            accessories: 'Accessories',
            audio: 'Audio',
            lighting: 'Lighting',
            storage: 'Storage',
            audio_cat: 'Audio',
            photography: 'Photography',
            furniture: 'Furniture',
            cleaning: 'Cleaning',
            tools: 'Tools',
            hardware: 'Hardware',
            home: 'Home',
            decor: 'Decor'
        },
        lang: {
            label: 'Language',
        }
    },

    ca: {
        nav: {
            hello: 'Hola, identifica\'t',
            helloUser: 'Hola, {0}',
            account: 'Compte i llistes',
            returns: 'Devolucions',
            orders: 'i Comandes',
            cart: 'Cistella',
            clearCart: 'Buidar cistella',
            subtotal: 'Subtotal',
            search: 'Cerca a Amazon.es',
            all: 'Tot',
            myAccount: 'El meu compte',
            logout: 'Tancar sessió',
            adminPanel: 'Panell d\'Admin',
            backToStore: '← Veure botiga',
            deals: 'Ofertes d\'avui',
            customerService: 'Atenció al Client',
            giftCards: 'Targetes de regal',
            allShort: 'Tots',
            deliveryTo: 'Lliurament a',
            updateLocation: 'Actualitzar ubicació'
        },
        home: {
            browserTitle: 'Amazon - Inici',
            featured: 'Productes Destacats',
            catalog: 'Tots els Productes',
            show: 'Veure:',
            addCart: 'Afegir a la cistella',
            added: 'Afegit',
            loading: 'Carregant productes...',
            noProducts: 'No hi ha productes disponibles.',
            showing: 'Mostrant',
            of: 'de'
        },
        cart: {
            browserTitle: 'Cistella de la compra - Amazon',
            title: 'Cistella de la compra',
            continue: 'Seguir comprant',
            freeShipping: 'La teva comanda és elegible per enviament GRATUÏT.',
            products: 'productes',
            checkout: 'Tramitar comanda',
            empty: 'La teva cistella d\'Amazon és buida.',
            inStock: 'En estoc',
            delete: 'Eliminar',
            loading: 'Carregant cistella...'
        },
        auth: {
            loginTitle: 'Iniciar sessió',
            registerTitle: 'Crear compte',
            email: 'Adreça de correu electrònic',
            password: 'Contrasenya',
            passwordMin: 'Contrasenya (Mínim 8 caràcters)',
            passwordRepeat: 'Torna a escriure la contrasenya',
            name: 'El teu nom i cognoms',
            loginBtn: 'Continuar',
            registerBtn: 'Continuar',
            newUser: 'Ets nou a Amazon?',
            createAccount: 'Crea el teu compte d\'Amazon',
            alreadyHave: 'Ja tens un compte?',
            loginLink: 'Inicia sessió',
            error: 'Error en iniciar sessió',
            connError: 'Error de connexió. Assegura\'t que l\'API estigui activa.',
            passMismatch: 'Les contrasenyes no coincideixen.'
        },
        checkout: {
            title: 'Amazon - Tramitar Comanda',
            heading: 'Tramitació de la comanda',
            shippingAddress: '1. Dades d\'enviament i pagament',
            firstName: 'Nom',
            lastName: 'Cognoms',
            address: 'Adreça completa',
            email: 'Correu electrònic',
            accountNumber: 'Número de compte (IBAN)',
            summary: 'Resum de la comanda',
            total: 'Total',
            placeOrder: 'Fer la comanda',
            emptyCart: 'La teva cistella és buida.',
            loginRequired: 'Per tramitar la teva comanda necessites',
            loginLink: 'iniciar sessió',
            loginOr: 'o',
            registerLink: 'crear un compte',
            success: 'Comanda realitzada amb èxit!',
            error: 'Error en realitzar la comanda.'
        },
        profile: {
            browserTitle: 'Amazon - El meu compte',
            title: 'El meu compte',
            profileTab: '👤 Perfil',
            ordersTab: '📦 Les meves comandes',
            personalInfo: 'Informació personal',
            username: 'Nom d\'usuari',
            firstName: 'Nom',
            lastName: 'Cognoms',
            address: 'Adreça d\'enviament',
            phone: 'Telèfon',
            accountNum: 'Número de compte (IBAN)',
            saveBtn: 'Desar canvis',
            notLogged: 'Has d\'iniciar sessió per veure el teu compte.',
            loadingOrders: 'Carregant comandes...',
            noOrders: 'Encara no tens comandes. Comença a comprar!',
            order: 'Comanda',
            items: 'Articles',
            updateSuccess: 'Perfil actualitzat correctament!',
            updateError: 'Error en desar.',
            connError: 'Error de connexió.'
        },
        admin: {
            browserTitle: 'Amazon - Panell d\'Administració',
            title: 'Panell d\'Administració',
            products: 'Gestió de Productes',
            newProduct: '+ Nou producte',
            name: 'Nom',
            description: 'Descripció',
            price: 'Preu (€)',
            stock: 'Estoc',
            image: 'Imatge',
            category: 'Categoria ID',
            save: 'Desar',
            cancel: 'Cancel·lar',
            edit: 'Editar',
            delete: 'Eliminar',
            logout: 'Tancar sessió',
            viewStore: '← Veure botiga',
            authWarn: 'Has d\'iniciar sessió com a administrador per fer servir aquest panell.',
            loading: 'Carregant productes...',
            noProducts: 'Encara no hi ha productes.',
            modalNew: 'Nou Producte',
            modalEdit: 'Editar Producte',
            confirmDelete: 'Eliminar aquest producte? Aquesta acció no es pot desfer.',
            successCreated: 'Producte creat.',
            successUpdated: 'Producte actualitzat.',
            successDeleted: 'Producte eliminat.',
            errorFields: 'Nom i preu són obligatoris.'
        },
        categories: {
            all: 'Tots els productes',
            electronics: 'Electrònica',
            books: 'Llibres',
            clothing: 'Roba',
            accessories: 'Accessoris',
            audio: 'Àudio',
            lighting: 'Il·luminació',
            storage: 'Emmagatzematge',
            audio_cat: 'Àudio',
            photography: 'Fotografia',
            furniture: 'Mobles',
            cleaning: 'Neteja',
            tools: 'Eines',
            hardware: 'Hardware',
            home: 'Llar',
            decor: 'Decoració'
        },
        lang: {
            label: 'Idioma',
        }
    }
};

// ── Core helpers ──────────────────────────────────────────────────────────────

function getNestedValue(obj, keyPath) {
    return keyPath.split('.').reduce((acc, key) => acc && acc[key] !== undefined ? acc[key] : null, obj);
}

function getCurrentLang() {
    return localStorage.getItem('amazon_lang') || 'es';
}

function setLang(lang) {
    if (!TRANSLATIONS[lang]) return;
    localStorage.setItem('amazon_lang', lang);
    applyTranslations(lang);
    updateLangSelectors(lang);
    document.documentElement.lang = lang;
    
    // Dispatch event to notify other scripts
    window.dispatchEvent(new CustomEvent('langChanged', { detail: { lang } }));
}

function applyTranslations(lang) {
    const t = TRANSLATIONS[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        let val = getNestedValue(t, key);
        if (val !== null) {
            // Soporte para parámetros (ej: Hola, {0})
            const param = el.getAttribute('data-i18n-param');
            if (param) val = val.replace('{0}', param);

            if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                el.placeholder = val;
            } else if (el.tagName === 'OPTION') {
                el.text = val;
            } else {
                el.textContent = val;
            }
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const val = getNestedValue(t, key);
        if (val !== null) el.placeholder = val;
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        const val = getNestedValue(t, key);
        if (val !== null) document.title = val;
    });
    
    // Browser tab title
    const browserTitleKey = document.querySelector('[data-i18n-browser-title]')?.getAttribute('data-i18n-browser-title');
    if (browserTitleKey) {
        const val = getNestedValue(t, browserTitleKey);
        if (val) document.title = val;
    }
}

function updateLangSelectors(lang) {
    document.querySelectorAll('.lang-selector').forEach(sel => { sel.value = lang; });
    document.querySelectorAll('.flag-icon').forEach(img => {
        const flags = { es: 'img/bandera-es.png', en: 'img/bandera-en.png', ca: 'img/bandera-ca.png' };
        if (flags[lang]) img.src = flags[lang];
    });
    document.querySelectorAll('.lang-text').forEach(el => {
        el.textContent = lang.toUpperCase();
    });
}

// ── Language selector widget ──────────────────────────────────────────────────

function createLangSelector() {
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'display:inline-flex;align-items:center;gap:6px;';

    const sel = document.createElement('select');
    sel.className = 'lang-selector';
    sel.style.cssText = 'background:#131921;color:white;border:1px solid #555;border-radius:3px;padding:4px 6px;font-size:12px;cursor:pointer;';
    sel.innerHTML = `
        <option value="es">ES</option>
        <option value="en">EN</option>
        <option value="ca">CA</option>
    `;
    sel.value = getCurrentLang();
    sel.addEventListener('change', () => setLang(sel.value));

    wrapper.appendChild(sel);
    return wrapper;
}

function injectLangSelectorIntoNav() {
    const navItem = document.querySelector('.nav-item');
    if (navItem && navItem.querySelector('.flag-icon')) {
        // Replace existing flag nav-item with select
        navItem.innerHTML = '';
        navItem.appendChild(createLangSelector());
    } else {
        // Find nav-right and prepend
        const navRight = document.querySelector('.nav-right');
        if (navRight) {
            // Try to insert before the first nav-item or at the beginning
            const firstItem = navRight.querySelector('.nav-item');
            if (firstItem) navRight.insertBefore(createLangSelector(), firstItem);
            else navRight.appendChild(createLangSelector());
        }
    }
}

// ── Auto-init on DOM ready ────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    const lang = getCurrentLang();
    injectLangSelectorIntoNav();
    applyTranslations(lang);
    updateLangSelectors(lang);
    document.documentElement.lang = lang;
});
