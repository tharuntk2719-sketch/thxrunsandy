// ========================================
// ALPHA SMART CANTEEN
// ========================================


// FOOD MENU

const foods = [

    {
        id: 1,
        name: "Bread Bajji",
        price: 10,
        image: "images/bread-bajji.jpg",
        available: true
    },

    {
        id: 2,
        name: "Egg Puffs",
        price: 25,
        image: "images/egg-puffs.jpg",
        available: true
    },

    {
        id: 3,
        name: "Veg Puffs",
        price: 15,
        image: "images/veg-puffs.jpg",
        available: true
    },

    {
        id: 4,
        name: "Miks Bikis",
        price: 5,
        image: "images/miks-bikis.jpg",
        available: true
    },

    {
        id: 5,
        name: "Veg Roll",
        price: 10,
        image: "images/veg-roll.jpg",
        available: true
    },

    {
        id: 6,
        name: "Banana Cake",
        price: 10,
        image: "images/banana-cake.jpg",
        available: true
    },

    {
        id: 7,
        name: "500 ml Water Bottle",
        price: 10,
        image: "images/water-500ml.jpg",
        available: true
    },

    {
        id: 8,
        name: "1 Liter Water Bottle",
        price: 20,
        image: "images/water-1liter.jpg",
        available: true
    },

    {
        id: 9,
        name: "Juice",
        price: 10,
        image: "images/juice.jpg",
        available: true
    },

    {
        id: 10,
        name: "Parotta",
        price: 40,
        image: "images/parotta.jpg",
        available: true
    },

    {
        id: 11,
        name: "Veg Fried Rice",
        price: 70,
        image: "images/veg-fried-rice.jpg",
        available: true
    },

    {
        id: 12,
        name: "Egg Fried Rice",
        price: 80,
        image: "images/egg-fried-rice.jpg",
        available: true
    },

    {
        id: 13,
        name: "Chicken Fried Rice",
        price: 100,
        image: "images/chicken-fried-rice.jpg",
        available: true
    },

    {
        id: 14,
        name: "Veg Pulav",
        price: 60,
        image: "images/veg-pulav.jpg",
        available: true
    }

];


// CART

let cart = [];


// DISPLAY FOOD

function displayFoods(foodList = foods) {

    const container =
        document.getElementById("foodContainer");

    container.innerHTML = "";


    if (foodList.length === 0) {

        container.innerHTML = `
            <p style="text-align:center;">
                No food found.
            </p>
        `;

        return;
    }


    foodList.forEach(food => {

        const card = document.createElement("div");

        card.className = "food-card";


        card.innerHTML = `

            <img
                src="${food.image}"
                alt="${food.name}"
                onerror="this.src='https://placehold.co/600x400/eee/555?text=Food+Image'"
            >

            <div class="food-info">

                <h3>${food.name}</h3>

                <p class="price">
                    ₹${food.price}
                </p>

                ${
                    food.available

                    ? `<p class="available">
                        🟢 Available
                       </p>`

                    : `<p class="sold-out">
                        🔴 Sold Out
                       </p>`
                }


                <button

                    class="add-button"

                    onclick="addToCart(${food.id})"

                    ${!food.available ? "disabled" : ""}

                >

                    ${
                        food.available
                        ? "🛒 Add to Cart"
                        : "Sold Out"
                    }

                </button>

            </div>
        `;


        container.appendChild(card);

    });

}


// ADD TO CART

function addToCart(foodId) {

    const food =
        foods.find(item => item.id === foodId);


    if (!food || !food.available) {

        alert("This item is currently unavailable.");

        return;
    }


    const existing =
        cart.find(item => item.id === foodId);


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: food.id,

            name: food.name,

            price: food.price,

            quantity: 1

        });

    }


    updateCart();

    alert(food.name + " added to cart!");
}


// UPDATE CART

function updateCart() {

    const cartCount =
        document.getElementById("cartCount");


    const totalQuantity =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    cartCount.textContent = totalQuantity;


    displayCart();

}


// DISPLAY CART

function displayCart() {

    const cartItems =
        document.getElementById("cartItems");


    const cartTotal =
        document.getElementById("cartTotal");


    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p style="text-align:center;padding:20px;">
                Your cart is empty.
            </p>
        `;

        cartTotal.textContent = "0";

        return;
    }


    let total = 0;


    cart.forEach(item => {

        const itemTotal =
            item.price * item.quantity;


        total += itemTotal;


        const div =
            document.createElement("div");


        div.className = "cart-item";


        div.innerHTML = `

            <div>

                <h4>${item.name}</h4>

                <p>
                    ₹${item.price} × ${item.quantity}
                </p>

            </div>


            <div class="quantity-buttons">

                <button
                    onclick="changeQuantity(${item.id}, -1)"
                >
                    −
                </button>

                <span style="padding: 0 8px;">
                    ${item.quantity}
                </span>

                <button
                    onclick="changeQuantity(${item.id}, 1)"
                >
                    +
                </button>

            </div>

        `;


        cartItems.appendChild(div);

    });


    cartTotal.textContent = total;

}


// CHANGE QUANTITY

function changeQuantity(foodId, change) {

    const item =
        cart.find(item => item.id === foodId);


    if (!item) return;


    item.quantity += change;


    if (item.quantity <= 0) {

        cart =
            cart.filter(item => item.id !== foodId);

    }


    updateCart();

}


// OPEN CART

function openCart() {

    document.getElementById("cartModal")
        .style.display = "block";

}


// CLOSE CART

function closeCart() {

    document.getElementById("cartModal")
        .style.display = "none";

}


// PLACE ORDER

function placeOrder() {

    const name =
        document.getElementById("customerName")
            .value.trim();


    const registerNumber =
        document.getElementById("registerNumber")
            .value.trim();


    const pickupTime =
        document.getElementById("pickupTime")
            .value;


    if (cart.length === 0) {

        alert("Please add food to your cart.");

        return;
    }


    if (name === "") {

        alert("Please enter your name.");

        return;
    }


    if (registerNumber === "") {

        alert("Please enter your register number.");

        return;
    }


    if (pickupTime === "") {

        alert("Please select pickup time.");

        return;
    }


    // CREATE RANDOM ORDER ID

    const orderId =
        "ALPHA-" +
        Math.floor(
            10000 + Math.random() * 90000
        );


    document.getElementById("orderId")
        .textContent = orderId;


    // SAVE ORDER IN BROWSER

    const order = {

        orderId: orderId,

        customerName: name,

        registerNumber: registerNumber,

        pickupTime: pickupTime,

        items: cart,

        total:
            cart.reduce(
                (sum, item) =>
                    sum + item.price * item.quantity,
                0
            ),

        date: new Date().toLocaleString()

    };


    localStorage.setItem(
        "lastOrder",
        JSON.stringify(order)
    );


    // CLEAR CART

    cart = [];

    updateCart();


    document.getElementById("cartModal")
        .style.display = "none";


    document.getElementById("successModal")
        .style.display = "block";


    // CLEAR FORM

    document.getElementById("customerName")
        .value = "";

    document.getElementById("registerNumber")
        .value = "";

    document.getElementById("pickupTime")
        .value = "";

}


// CLOSE SUCCESS

function closeSuccess() {

    document.getElementById("successModal")
        .style.display = "none";

}


// SEARCH FOOD

function searchFood() {

    const search =
        document.getElementById("searchBox")
            .value
            .toLowerCase();


    const filtered =
        foods.filter(food =>
            food.name
                .toLowerCase()
                .includes(search)
        );


    displayFoods(filtered);

}


// SCROLL TO MENU

function scrollToMenu() {

    document.getElementById("menu")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// CLOSE MODAL WHEN CLICKING OUTSIDE

window.onclick = function(event) {

    const cartModal =
        document.getElementById("cartModal");

    const successModal =
        document.getElementById("successModal");


    if (event.target === cartModal) {

        cartModal.style.display = "none";

    }


    if (event.target === successModal) {

        successModal.style.display = "none";

    }

};


// LOAD FOOD WHEN PAGE OPENS

displayFoods();

updateCart();
