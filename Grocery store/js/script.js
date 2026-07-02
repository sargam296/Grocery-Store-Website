let searchForm = document.querySelector('.search-form');

document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

let shoppingCart = document.querySelector('.shopping-cart');

document.querySelector('#cart-btn').onclick = () => {
    shoppingCart.classList.toggle('active');
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

let loginForm = document.querySelector('.login-form');
document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    navbar.classList.remove('active');
}

let navbar = document.querySelector('.navbar');

document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
}

window.onscroll = () => {
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

const productSwiper = new Swiper(".product-slider", {
    loop: true,

    speed: 600,

    spaceBetween: 25,

    grabCursor: true,

    allowTouchMove: true,

    centeredSlides: false,

    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        576: {
            slidesPerView: 2,
        },
        768: {
            slidesPerView: 3,
        },
        1024: {
            slidesPerView: 4,
        },
    },
});
const reviewSwiper = new Swiper(".review-slider", {

    loop: true,

    speed: 700,

    spaceBetween: 25,

    grabCursor: true,

    allowTouchMove: true,

    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    breakpoints: {
        0: {
            slidesPerView: 1,
        },

        768: {
            slidesPerView: 2,
        },

        1024: {
            slidesPerView: 3,
        },
    },
});
const categorySwiper = new Swiper(".category-slider", {
    loop: true,

    speed: 600,

    spaceBetween: 25,

    grabCursor: true,

    allowTouchMove: true,

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        576: {
            slidesPerView: 2,
        },
        768: {
            slidesPerView: 3,
        },
        1024: {
            slidesPerView: 4,
        },
    },
});
/* ================= SHOPPING CART ================= */

let cartItemsContainer = document.querySelector(".cart-items");
let totalElement = document.querySelector(".total");

let cart = [];

document.querySelectorAll(".add-to-cart").forEach(button => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        let product = this.parentElement;

        let image = product.querySelector("img").src;
        let name = product.querySelector("h3").innerText;

        let priceText = product.querySelector(".price").innerText;
        let price = parseFloat(priceText.replace("$", "").split("-")[0]);

        let existing = cart.find(item => item.name === name);

        if (existing) {

            existing.qty++;

        } else {

            cart.push({
                image: image,
                name: name,
                price: price,
                qty: 1
            });

        }

        updateCart();

    });

});

function updateCart() {

    cartItemsContainer.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        total += item.price * item.qty;
        count += item.qty;

        cartItemsContainer.innerHTML += `
            <div class="box">

                <i class="fas fa-trash" onclick="removeItem(${index})"></i>

                <img src="${item.image}" alt="">

                <div class="content">

                    <h3>${item.name}</h3>

                    <span class="price">$${item.price.toFixed(2)}</span>

                    <span class="quantity">Qty : ${item.qty}</span>

                </div>

            </div>
        `;

    });

    // Update Total
    totalElement.innerHTML = `Total : $${total.toFixed(2)}`;

    // Update Cart Badge
    const badge = document.getElementById("cart-count");

    if (count > 0) {
        badge.style.display = "flex";
        badge.textContent = count;
    } else {
        badge.style.display = "none";
    }

}

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}
/* ================= LOGIN VALIDATION ================= */

const login = document.getElementById("login-form");

login.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {

        alert("Please fill all the fields!");

        return;

    }

    alert("Login Successful 🎉");

    login.reset();

    loginForm.classList.remove("active");

});

/* ================= PRODUCT SEARCH ================= */

const searchBox = document.getElementById("search-box");

searchBox.addEventListener("keyup", function () {

    const value = searchBox.value.toLowerCase();

    const products = document.querySelectorAll(".products .swiper-slide");

    products.forEach(product => {

        const name = product.querySelector("h3").textContent.toLowerCase();

        if (name.includes(value)) {

            product.style.display = "block";

        }

        else {

            product.style.display = "none";

        }

    });

});