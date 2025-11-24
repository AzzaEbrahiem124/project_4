
let userInfo = document.querySelector("#user_info");
let userD = document.querySelector("#user");
let links = document.querySelector(".auth-buttons");

let savedUser = JSON.parse(localStorage.getItem("user"));
let isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

if (savedUser && isLoggedIn) {
    links.style.display = "none";
    userInfo.style.display = "flex";
    userD.innerHTML = savedUser.fname;
} else if (localStorage.getItem("userfirstname")) {
    links.remove();
    userInfo.style.display = "block";
    userD.innerHTML = localStorage.getItem("userfirstname");
} else {
    links.style.display = "flex";
    userInfo.style.display = "none";
}

const logoutBtn = document.getElementById("logout");
logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("user");
    localStorage.setItem("isLoggedIn", "false");
    links.style.display = "flex";
    userInfo.style.display = "none";
});

const searchInput = document.querySelector(".search-bar input");
const searchType = document.querySelector("#searchType");
const products = document.querySelectorAll(".products .card");

function filterProducts() {
    const filter = searchInput.value.toLowerCase();
    const type = searchType.value;

    products.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const category = card.querySelector("p:nth-of-type(2)").textContent.toLowerCase();
        const categoryText = category.replace("category: ", "").trim();

        if ((type === "name" && name.includes(filter)) ||
            (type === "category" && categoryText.includes(filter))) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

document.querySelector(".search-btn")?.addEventListener("click", filterProducts);
searchInput?.addEventListener("input", filterProducts);


let favorites = JSON.parse(localStorage.getItem("favorites")) || {};


const cartBadge = document.querySelector(".shopping_card .badge");
let cartItems = JSON.parse(localStorage.getItem("cart")) || {};

function updateCartBadge() {
    let totalCount = Object.values(cartItems).reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCount;
}

function updateCartDropdown() {
    const cartsProducts = document.querySelector(".carts_products");
    cartsProducts.innerHTML = "";
    let totalCount = 0;

    for (const name in cartItems) {
        const item = cartItems[name];
        totalCount += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div class="product-name-price">
                <span class="product-name">${name}</span>
                <span class="product-price">Price: $${item.price * item.quantity}</span>
            </div>
            <div class="quantity-control">
                <button class="decrease">-</button>
                <span>${item.quantity}</span>
                <button class="increase">+</button>
            </div>
        `;

        div.querySelector(".increase").addEventListener("click", () => {
            item.quantity++;
            updateCartDropdown();
            updateCartBadge();
            localStorage.setItem("cart", JSON.stringify(cartItems));
        });

        div.querySelector(".decrease").addEventListener("click", () => {
            item.quantity--;
            if (item.quantity <= 0) delete cartItems[name];
            updateCartDropdown();
            updateCartBadge();
            localStorage.setItem("cart", JSON.stringify(cartItems));
        });

        cartsProducts.appendChild(div);
    }

    const viewAllDiv = document.createElement("div");
    viewAllDiv.className = "view-all";
    viewAllDiv.textContent = "View All Products";
    viewAllDiv.addEventListener("click", () => {
        window.location.href = "cartproducts.html";
    });
    cartsProducts.appendChild(viewAllDiv);

    cartBadge.textContent = totalCount;
}


document.addEventListener("DOMContentLoaded", () => {
    const hearts = document.querySelectorAll(".heart");
    const cartButtons = document.querySelectorAll(".cart-btn");
    const shoppingCard = document.querySelector(".shopping_card i");

    
    shoppingCard?.addEventListener("click", () => {
        const cartsProducts = document.querySelector(".carts_products");
        cartsProducts.style.display = cartsProducts.style.display === "flex" ? "none" : "flex";
    });

    cartButtons.forEach(btn => {
        const card = btn.closest(".card");
        const name = card.querySelector("h3").textContent;
        const priceText = card.querySelector("p.price").textContent;
        const price = parseFloat(priceText.replace("Price: $", ""));
        const image = card.querySelector("img").src;

       
        if (cartItems[name]) {
            btn.textContent = "Remove from Cart";
            btn.style.backgroundColor = "crimson";
            btn.dataset.inCart = "true";
        } else {
            btn.dataset.inCart = "false";
        }

        btn.addEventListener("click", (e) => {
            e.preventDefault();

            if (!isLoggedIn) {
                window.location.href = "register.html";
                return;
            }

            if (cartItems[name]) {
                delete cartItems[name];
                btn.textContent = "Add to Cart";
                btn.style.backgroundColor = "#007bff";
                btn.dataset.inCart = "false";
            } else {
                cartItems[name] = { name, price, image, quantity: 1 };
                btn.textContent = "Remove from Cart";
                btn.style.backgroundColor = "crimson";
                btn.dataset.inCart = "true";
            }

            localStorage.setItem("cart", JSON.stringify(cartItems));
            updateCartDropdown();
            updateCartBadge();
        });
    });

    hearts.forEach(heart => {
        const card = heart.closest(".card");
        const name = card.querySelector("h3").textContent;
        const priceText = card.querySelector("p.price").textContent;
        const price = parseFloat(priceText.replace("Price: $", ""));
       
        const image = card.querySelector("img").src;

        if (favorites[name]) heart.classList.add("liked");

        heart.addEventListener("click", (e) => {
            e.preventDefault();

            if (!isLoggedIn) {
                window.location.href = "login.html";
                return;
            }

            if (heart.classList.contains("liked")) {
                delete favorites[name];
            } else {
                favorites[name] = { name, price, image };
            }

            localStorage.setItem("favorites", JSON.stringify(favorites));
            heart.classList.toggle("liked");
        });
    });

    updateCartDropdown();
    updateCartBadge();
});
///////////////////////////////////////////
document.addEventListener("DOMContentLoaded", () => {
    const logoutBtn = document.getElementById("logout");
    const userInfo = document.querySelector("#user_info");
    const links = document.querySelector(".auth-buttons");

    logoutBtn.addEventListener("click", () => {
        
        localStorage.removeItem("user");
        localStorage.setItem("isLoggedIn", "false");

        
        links.style.display = "flex";
        userInfo.style.display = "none";

       
        document.querySelectorAll(".cart-btn").forEach(btn => {
            btn.textContent = "Add to Cart";
            btn.style.backgroundColor = "#007bff";
            btn.dataset.inCart = "false";
        });

        
        document.querySelectorAll(".heart").forEach(heart => {
            heart.classList.remove("liked");
        });

        
        const cartBadge = document.querySelector(".shopping_card .badge");
        cartBadge.textContent = 0;

        
        localStorage.removeItem("cart");

       
        const favoritesList = document.getElementById("favoritesList");
        if (favoritesList) favoritesList.innerHTML = "";
    });
});
