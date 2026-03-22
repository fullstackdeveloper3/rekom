// --- 1. Sticky Header Scroll Effect ---
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- 2. Navigation Logic ---
function showPage(pageId) {
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active-btn');
    });
    const activeBtn = document.querySelector(`button[onclick="showPage('${pageId}')"]`);
    if(activeBtn) activeBtn.classList.add('active-btn');
}

// --- 3. Product Data (Matching Your Local Photos) ---
const inventory = [
    { id: 1, name: "سيارة سباق R/C", category: "Toys", price: "25,000 IQD", image: "images/photo_2026-03-21_16-06-14.jpg" },
    { id: 2, name: "سيف كاتانا (أبيض وأسود)", category: "Swords", price: "35,000 IQD", image: "images/photo_2026-03-21_16-06-11.jpg" },
    { id: 3, name: "سيف كاتانا (أسود وفضي)", category: "Swords", price: "40,000 IQD", image: "images/photo_2026-03-21_16-06-06.jpg" },
    { id: 4, name: "سيف كاتانا (بنفسجي)", category: "Swords", price: "35,000 IQD", image: "images/photo_2026-03-21_16-05-57.jpg" },
    { id: 5, name: "سيف كاتانا (أحمر شيطاني)", category: "Swords", price: "35,000 IQD", image: "images/photo_2026-03-21_16-05-53.jpg" },
    { id: 6, name: "سيف كاتانا (أصفر صاعق)", category: "Swords", price: "35,000 IQD", image: "images/photo_2026-03-21_16-05-49.jpg" },
    { id: 7, name: "سيف كاتانا (أخضر)", category: "Swords", price: "35,000 IQD", image: "images/photo_2026-03-21_16-06-01.jpg" },
    { id: 8, name: "سيف كاتانا (أسود كلاسيكي)", category: "Swords", price: "35,000 IQD", image: "images/photo_2026-03-21_16-05-36.jpg" }
];

const productGrid = document.getElementById('productGrid');
const searchBar = document.getElementById('searchBar');

// --- 4. Render Products Function (With Staggered Animations) ---
function displayProducts(productsToDisplay) {
    productGrid.innerHTML = ''; 
    
    if(productsToDisplay.length === 0) {
        productGrid.innerHTML = '<p style="color: #a0a0a0; text-align: center; grid-column: 1 / -1; font-size: 1.2rem; margin-top: 2rem;">لا توجد منتجات مطابقة لبحثك. (No products found)</p>';
        return;
    }

    productsToDisplay.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        // Add a slight delay to each card based on its index so they cascade in beautifully
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="img-container">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="card-info">
                <p class="category" dir="ltr">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="price" dir="ltr">${product.price}</p>
                <a href="https://www.instagram.com/rekom.store" target="_blank" class="inquire-btn">طلب عبر انستغرام</a>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// --- 5. Search Logic ---
searchBar.addEventListener('input', (e) => {
    const searchString = e.target.value.toLowerCase();
    
    const activeCategoryBtn = document.querySelector('.active-filter');
    let categoryFilter = 'All';
    
    if (activeCategoryBtn) {
        const btnText = activeCategoryBtn.innerText;
        if (btnText.includes('Swords')) categoryFilter = 'Swords';
        if (btnText.includes('Toys')) categoryFilter = 'Toys';
    }

    const filteredProducts = inventory.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchString) || 
                              product.category.toLowerCase().includes(searchString);
        const matchesCategory = categoryFilter === 'All' ? true : product.category === categoryFilter;

        return matchesSearch && matchesCategory;
    });
    
    displayProducts(filteredProducts);
});

// --- 6. Category Filter Logic ---
function filterCategory(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active-filter'));
    event.target.classList.add('active-filter');

    searchBar.value = '';

    if(category === 'All') {
        displayProducts(inventory);
    } else {
        const filtered = inventory.filter(product => product.category === category);
        displayProducts(filtered);
    }
}

// Initialize the page
displayProducts(inventory);
