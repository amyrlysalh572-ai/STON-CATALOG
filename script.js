
const productsContainer =
    document.getElementById("products-container");

const categoriesContainer =
    document.getElementById("categories-container");

const categoriesButton =
    document.getElementById("categories-btn");

const modal =
    document.getElementById("product-modal");

const modalImage =
    document.getElementById("modal-image");

const modalDescription =
    document.getElementById("modal-description");

const modalClose =
    document.getElementById("modal-close");


// نمایش دسته بندی ها
function displayCategories() {

    categoriesContainer.innerHTML = `
        <h3>انتخاب دسته بندی سنگ ها</h3>

        <ul>
            ${categories.map(function(category) {
                return `
                    <li>
                        <button
                            class="category-link"
                            data-category="${category.id}">
                            ${category.name}
                        </button>
                    </li>
                `;
            }).join("")}
        </ul>
    `;

}


// نمایش محصولات دسته بندی شده
function displayProducts() {

    productsContainer.innerHTML = "";

    categories.forEach(function(category) {

        const categorySection =
            document.createElement("section");

        categorySection.classList.add("stone-category");

        categorySection.id = `category-${category.id}`;

        categorySection.innerHTML = `
            <h2 class="category-title">
                ${category.name}
            </h2>

            <div class="category-products"></div>
        `;

        const categoryProducts =
            categorySection.querySelector(".category-products");


        // اگر دسته بندی محصول نداشت
        if (category.products.length === 0) {

            categoryProducts.innerHTML = `
                <p class="empty-category">
                    محصولات این دسته بندی به زودی اضافه می شوند.
                </p>
            `;

        } else {

            // ساخت کارت محصولات
            category.products.forEach(function(product) {

                const productCard =
                    document.createElement("div");

                productCard.classList.add("product-card");

                productCard.innerHTML = `
                    <div class="product-image">

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            onerror="this.style.display='none'">

                    </div>

                    <div class="product-info">

                        <h3>${product.name}</h3>

                        <button
                            class="details-button"
                            data-product-id="${product.id}">
                            مشاهده توضیحات
                        </button>

                    </div>
                `;

                categoryProducts.appendChild(productCard);

            });

        }

        productsContainer.appendChild(categorySection);

    });

}


// کلیک روی دکمه دسته بندی ها
categoriesButton.addEventListener("click", function() {

    categoriesContainer.classList.toggle("show");

    if (categoriesContainer.classList.contains("show")) {

        displayCategories();

    } else {

        categoriesContainer.innerHTML = "";

    }

});


// کلیک روی نام دسته بندی و اسکرول به آن
categoriesContainer.addEventListener("click", function(event) {

    const button = event.target.closest(".category-link");

    if (!button) return;

    const categoryId = button.dataset.category;

    const target =
        document.getElementById(`category-${categoryId}`);

    if (target) {

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

    categoriesContainer.classList.remove("show");

    categoriesContainer.innerHTML = "";

});


// پیدا کردن محصول با شناسه
function findProduct(productId) {

    for (const category of categories) {

        const product = category.products.find(function(item) {

            return item.id === Number(productId);

        });

        if (product) {
            return product;
        }

    }

    return null;

}


// کلیک روی مشاهده توضیحات
productsContainer.addEventListener("click", function(event) {

    const button = event.target.closest(".details-button");

    if (!button) return;

    const product = findProduct(button.dataset.productId);

    if (!product) return;

    modalImage.src = product.image;

    modalImage.alt = product.name;

    modalImage.style.display = "block";

    modalDescription.textContent = product.description;

    modal.classList.add("show");

});


// بستن پنجره توضیحات
function closeModal() {

    modal.classList.remove("show");

}

modalClose.addEventListener("click", closeModal);


// بستن پنجره با کلیک بیرون آن
modal.addEventListener("click", function(event) {

    if (event.target === modal) {

        closeModal();

    }

});


// بستن پنجره با کلید Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeModal();

    }

});


// اجرای اولیه سایت
displayProducts();
