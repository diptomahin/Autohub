// Car Database
const cars = [
    {
        id: 1,
        name: "Tesla Model S",
        price: 89990,
        year: 2024,
        type: "electric",
        mileage: "405 mi range",
        transmission: "Automatic",
        color: "Pearl White",
        engine: "Dual Motor",
        description: "The Tesla Model S combines luxury with cutting-edge electric technology. Experience unparalleled performance with instant torque and zero emissions.",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "BMW X5",
        price: 67900,
        year: 2024,
        type: "suv",
        mileage: "22 mpg",
        transmission: "Automatic",
        color: "Alpine White",
        engine: "3.0L Turbo",
        description: "The BMW X5 offers a perfect blend of luxury, performance, and versatility. Spacious interior with advanced technology features.",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Mercedes-Benz S-Class",
        price: 114500,
        year: 2024,
        type: "sedan",
        mileage: "24 mpg",
        transmission: "Automatic",
        color: "Obsidian Black",
        engine: "3.0L Turbo",
        description: "The pinnacle of luxury sedans. The S-Class sets the standard for comfort, technology, and prestige.",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Porsche 911",
        price: 106100,
        year: 2024,
        type: "sports",
        mileage: "20 mpg",
        transmission: "Manual",
        color: "Guards Red",
        engine: "3.0L Twin-Turbo",
        description: "An icon of performance and design. The Porsche 911 delivers an unforgettable driving experience.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Ford F-150",
        price: 45990,
        year: 2024,
        type: "truck",
        mileage: "20 mpg",
        transmission: "Automatic",
        color: "Oxford White",
        engine: "3.5L EcoBoost",
        description: "America's best-selling truck. The F-150 combines capability, technology, and comfort.",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Audi A8",
        price: 87900,
        year: 2024,
        type: "luxury",
        mileage: "23 mpg",
        transmission: "Automatic",
        color: "Mythos Black",
        engine: "3.0L TFSI",
        description: "The Audi A8 defines modern luxury with its sophisticated design and advanced technology.",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "Toyota RAV4",
        price: 32900,
        year: 2024,
        type: "suv",
        mileage: "30 mpg",
        transmission: "Automatic",
        color: "Ruby Flare Pearl",
        engine: "2.5L Hybrid",
        description: "The RAV4 offers exceptional fuel efficiency and reliability in a versatile SUV package.",
        image: "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=800&auto=format&fit=crop"
    },
    {
        id: 8,
        name: "Honda Accord",
        price: 28900,
        year: 2024,
        type: "sedan",
        mileage: "32 mpg",
        transmission: "Automatic",
        color: "Platinum White",
        engine: "1.5L Turbo",
        description: "The Honda Accord continues to set the standard for midsize sedans with reliability and comfort.",
        image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&auto=format&fit=crop"
    },
    {
        id: 9,
        name: "Rivian R1T",
        price: 73000,
        year: 2024,
        type: "electric",
        mileage: "314 mi range",
        transmission: "Automatic",
        color: "Forest Green",
        engine: "Quad Motor",
        description: "The Rivian R1T revolutionizes the electric truck market with adventure-ready features.",
        image: "https://images.unsplash.com/photo-1612825173281-9a193378527e?w=800&auto=format&fit=crop"
    },
    {
        id: 10,
        name: "Chevrolet Corvette",
        price: 68800,
        year: 2024,
        type: "sports",
        mileage: "18 mpg",
        transmission: "Automatic",
        color: "Torch Red",
        engine: "6.2L V8",
        description: "The mid-engine Corvette delivers supercar performance at an accessible price point.",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop"
    },
    {
        id: 11,
        name: "Lexus RX",
        price: 52900,
        year: 2024,
        type: "luxury",
        mileage: "27 mpg",
        transmission: "Automatic",
        color: "Atomic Silver",
        engine: "2.4L Turbo",
        description: "The Lexus RX combines luxury, reliability, and advanced safety features.",
        image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=800&auto=format&fit=crop"
    },
    {
        id: 12,
        name: "Ram 1500",
        price: 48990,
        year: 2024,
        type: "truck",
        mileage: "22 mpg",
        transmission: "Automatic",
        color: "Granite Crystal",
        engine: "5.7L HEMI V8",
        description: "The Ram 1500 offers impressive towing capacity and a luxurious interior.",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&auto=format&fit=crop"
    }
];

// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Carousel functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');

function showSlide(n) {
    if (!slides.length) return;
    
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    if (indicators[currentSlide]) {
        indicators[currentSlide].classList.add('active');
    }
}

function goToSlide(n) {
    showSlide(n);
}

// Auto-advance carousel
if (slides.length > 0) {
    setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);
}

// Display featured cars (first 6)
function displayFeaturedCars() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;
    
    const featured = cars.slice(0, 6);
    grid.innerHTML = featured.map(car => createCarCard(car)).join('');
}

// Display all cars
function displayAllCars(filterType = 'all', sortBy = 'default') {
    const grid = document.getElementById('allCarsGrid');
    if (!grid) return;
    
    let filteredCars = filterType === 'all' ? [...cars] : cars.filter(car => car.type === filterType);
    
    // Sort cars
    if (sortBy === 'price-low') {
        filteredCars.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
        filteredCars.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'year') {
        filteredCars.sort((a, b) => b.year - a.year);
    }
    
    grid.innerHTML = filteredCars.map(car => createCarCard(car)).join('');
}

// Display category cars
function displayCategoryCars(type) {
    const grid = document.getElementById('categoryCarsGrid');
    const title = document.getElementById('categoryTitle');
    const breadcrumb = document.getElementById('currentCategory');
    
    if (!grid || !title) return;
    
    const categoryNames = {
        suv: 'SUVs',
        sedan: 'Sedans',
        sports: 'Sports Cars',
        electric: 'Electric Vehicles',
        truck: 'Trucks',
        luxury: 'Luxury Cars'
    };
    
    const filteredCars = cars.filter(car => car.type === type);
    title.textContent = categoryNames[type] || 'Cars';
    if (breadcrumb) breadcrumb.textContent = categoryNames[type] || 'Cars';
    
    if (filteredCars.length === 0) {
        grid.innerHTML = '<div class="empty-state"><h3>No cars found in this category</h3><p>Check back soon for new arrivals!</p></div>';
    } else {
        grid.innerHTML = filteredCars.map(car => createCarCard(car)).join('');
    }
}

// Display car detail
function displayCarDetail(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) return;
    
    const container = document.getElementById('carDetailContent');
    const breadcrumbName = document.getElementById('carName');
    
    if (!container) return;
    if (breadcrumbName) breadcrumbName.textContent = car.name;
    
    container.innerHTML = `
        <div class="car-detail-image" style="background-image: url('${car.image}')"></div>
        <div class="car-detail-info">
            <h2>${car.name}</h2>
            <div class="car-detail-price">$${car.price.toLocaleString()}</div>
            
            <div class="car-specs">
                <h3>Specifications</h3>
                <div class="spec-row">
                    <span class="spec-label">Year</span>
                    <span class="spec-value">${car.year}</span>
                </div>
                <div class="spec-row">
                    <span class="spec-label">Type</span>
                    <span class="spec-value">${car.type.charAt(0).toUpperCase() + car.type.slice(1)}</span>
                </div>
                <div class="spec-row">
                    <span class="spec-label">Engine</span>
                    <span class="spec-value">${car.engine}</span>
                </div>
                <div class="spec-row">
                    <span class="spec-label">Transmission</span>
                    <span class="spec-value">${car.transmission}</span>
                </div>
                <div class="spec-row">
                    <span class="spec-label">Fuel Economy</span>
                    <span class="spec-value">${car.mileage}</span>
                </div>
                <div class="spec-row">
                    <span class="spec-label">Color</span>
                    <span class="spec-value">${car.color}</span>
                </div>
            </div>
            
            <div class="car-description">
                <p>${car.description}</p>
            </div>
            
            <div class="detail-btn-group">
                <button class="detail-btn btn-add-cart" onclick="addToCart(${car.id})">Add to Cart</button>
                <button class="detail-btn btn-contact">Contact Dealer</button>
            </div>
        </div>
    `;
}

// Create car card HTML
function createCarCard(car) {
    return `
        <div class="car-card">
            <div class="car-image" style="background-image: url('${car.image}')" onclick="window.location.href='car-detail.html?id=${car.id}'"></div>
            <div class="car-info">
                <h3>${car.name}</h3>
                <div class="car-price">$${car.price.toLocaleString()}</div>
                <div class="car-details">
                    <span>${car.year}</span>
                    <span>${car.mileage}</span>
                    <span>${car.transmission}</span>
                </div>
                <div class="btn-group">
                    <button class="btn btn-primary" onclick="addToCart(${car.id})">Add to Cart</button>
                    <button class="btn btn-secondary" onclick="window.location.href='car-detail.html?id=${car.id}'">View Details</button>
                </div>
            </div>
        </div>
    `;
}

// Add to cart
function addToCart(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) return;
    
    // Check if car already in cart
    if (cart.find(item => item.id === carId)) {
        alert('This car is already in your cart!');
        return;
    }
    
    cart.push(car);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${car.name} added to cart!`);
}

// Remove from cart
function removeFromCart(carId) {
    cart = cart.filter(item => item.id !== carId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

// Update cart count
function updateCartCount() {
    const countElement = document.getElementById('cartCount');
    if (countElement) {
        countElement.textContent = cart.length;
    }
}

// Display cart
function displayCart() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add some cars to get started!</p>
                <a href="all-cars.html"><button>Browse Cars</button></a>
            </div>
        `;
        updateCartTotals(0, 0, 0);
        return;
    }
    
    cartItems.innerHTML = cart.map(car => `
        <div class="cart-item">
            <div class="cart-item-image" style="background-image: url('${car.image}')"></div>
            <div class="cart-item-info">
                <h3>${car.name}</h3>
                <div class="cart-item-details">${car.year} • ${car.type}</div>
                <div class="cart-item-price">$${car.price.toLocaleString()}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${car.id})">Remove</button>
        </div>
    `).join('');
    
    // Calculate totals
    const subtotal = cart.reduce((sum, car) => sum + car.price, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    
    updateCartTotals(subtotal, tax, total);
}

// Update cart totals
function updateCartTotals(subtotal, tax, total) {
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('cartTotal');
    
    if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString();
    if (taxEl) taxEl.textContent = tax.toLocaleString();
    if (totalEl) totalEl.textContent = total.toLocaleString();
}

// Handle checkout
function handleCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    if (localStorage.getItem('loggedIn') !== 'true') {
        alert('Please login to proceed with checkout');
        window.location.href = 'login.html';
        return;
    }
    
    alert('Checkout functionality would be implemented here!\nTotal: $' + cart.reduce((sum, car) => sum + car.price, 0).toLocaleString());
}

// Handle subscribe
function handleSubscribe(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    alert(`Thank you for subscribing with ${email}!`);
    event.target.reset();
    return false;
}

// Handle login
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple validation (in real app, verify with backend)
    if (email && password) {
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('userEmail', email);
        alert('Login successful!');
        window.location.href = 'index.html';
    }
    return false;
}

// Handle register
function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return false;
    }
    
    if (name && email && password) {
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', name);
        alert('Registration successful!');
        window.location.href = 'index.html';
    }
    return false;
}

// Check auth status
function checkAuth() {
    const authBtn = document.getElementById('authBtn');
    if (!authBtn) return;
    
    if (localStorage.getItem('loggedIn') === 'true') {
        authBtn.textContent = 'Logout';
        authBtn.onclick = () => {
            localStorage.removeItem('loggedIn');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            alert('Logged out successfully!');
            window.location.href = 'index.html';
        };
    } else {
        authBtn.textContent = 'Login';
        authBtn.onclick = () => {
            window.location.href = 'login.html';
        };
    }
}