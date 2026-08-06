import { fetchProducts, addProduct, deleteProduct, updateProduct } from "./api.js"


let products = []
const error_message = document.querySelector(".error_message")

function showItems(items) {
    console.log("show items run")
    let ul = document.getElementById("items")
    ul.innerHTML = "";
    if (items.length) {
        ul.innerHTML = items.map(product => `
                       <li data-id=${product.id} class="item col-md-6 col-lg-4 list-unstyled">
                        <div class="card h-100 shadow border-0">
                            <div class="card-body d-flex flex-column">
                                <h4  class="fw-bold text-primary productName">
                                    ${product.name}
                                </h4>
                                <p  class="text-muted productDescription">
                                    ${product.description}
                                </p>
                                <h5  class="text-success fw-bold mb-3 productPrice">
                                    ${product.price}
                                </h5>
                                <p  class="text-success f mb-3 update_alert">
                                </p>
                                <div class="mt-auto d-flex gap-2">
                                    <button  type="button" class="btn btn-danger w-50 delete">
                                        Delete
                                    </button>
                                    <button type="button" class="btn btn-success w-50 update">
                                        Edit
                                    </button>
                                </div>
                            </div>
                        </div>
                    </li>
                    `
        ).join("");
    }
    else {
        ul.innerHTML = `
                    <p> no any items right now </p>
                `
    }


}

async function getProducts() {
    const loading=document.querySelector(".loading-cards")
    try {
        loading.classList.remove("d-none")
        error_message.classList.add("d-none")
        products = await fetchProducts()
        showItems(products);

    }
    catch (e) {
        error_message.classList.remove("d-none")
        error_message.classList.add("text-primary")
        error_message.innerHTML = `Error ${e.message}`
    }
    finally{
        loading.classList.add("d-none")
    }
}

document.addEventListener("DOMContentLoaded", getProducts)

function itemValidation(name, description, price) {
    let isValid = true;

    if (!name.value.trim()) {
        name.classList.add("is-invalid");
        isValid = false;
    }
    else {
        name.classList.remove("is-invalid");
    }

    if (!description.value.trim()) {
        description.classList.add("is-invalid");
        isValid = false;
    }
    else {
        description.classList.remove("is-invalid");
    }

    if (!price.value.trim() || Number(price.value) <= 0) {
        price.classList.add("is-invalid");
        isValid = false;
    }
    else {
        price.classList.remove("is-invalid");
    }

    return isValid;
}


function searchItem(item) {
    return products.filter(x => x.name.toLowerCase().includes(item.toLowerCase()))
}


async function addItem(item) {
    try {
        error_message.classList.add("d-none")
        const response = await addProduct(item)
        return [...products, response]
    }
    catch (e) {

        error_message.classList.remove("d-none")
        error_message.innerHTML = `Error ${e.message}`
    }


}
async function deleteItems(id) {
    try {
        error_message.classList.add("d-none")
        const response = await deleteProduct(id)
        return products.filter(x => x.id !== id)
    }
    catch (e) {
        error_message.classList.remove("d-none")
        error_message.innerHTML = `Error ${e.message}`
    }

}
async function updateItems(item) {

    try {
        error_message.classList.add("d-none")
        const response = await updateProduct(item)
        if (response) {
            let newArry = products.map(p => {
                if (p.id === item.id) {
                    return { ...p, ...item }
                }
                return p;
            })

            return newArry;
        }
        else {
            return []
        }
    }
    catch (e) {
        error_message.classList.remove("d-none")
        error_message.innerHTML = `Error ${e.message}`
    }
}


let searchInput = document.getElementById("search")
searchInput.addEventListener("input", () => {
    let item = searchInput.value;
    console.log(item)
    if (item) {
        let searchProducts = searchItem(item)
        console.log(searchProducts)
        showItems(searchProducts);
    }
    else {
        showItems(products)
    }

})

const addP = document.getElementById("productForm")
addP.addEventListener("click", async (e) => {
    e.preventDefault;
    if (e.target.id === "addProduct") {

        console.log("in add button")
        let name = document.getElementById("name");
        let description = document.getElementById("description")
        let price = document.getElementById("price")
        let alert = document.getElementById("addItemAlert")
        if (itemValidation(name, description, price)) {

            let item = {
                name: name.value,
                description: description.value,
                price: price.value
            }
            products = await addItem(item)
            showItems(products);
            alert.innerHTML = "Item added successfully "
            name.value = "";
            description.value = "";
            price.value = "";
        }
        else {
            alert.innerHTML = ""
        }
    }

})


// delete items / update items

let items = document.getElementById("items")
items.addEventListener("click", async (e) => {
    e.preventDefault()
    let parent = e.target.closest(".item")
    console.log(parent)
    if (e.target.classList.contains("delete")) {
        const id = parent.dataset.id
        console.log(id)
        const item = await deleteItems(id)
        if (item) {
            parent.remove()
        }

    }

    else if (e.target.classList.contains("update")) {
        console.log("edit is clicked")
        let description = e.target.closest(".card-body").querySelector(".productDescription")
        let price = e.target.closest(".card-body").querySelector(".productPrice")
        let name = e.target.closest(".card-body").querySelector(".productName")
        console.log(description)
        description.outerHTML = `
                    <textarea
                        class="productDescription"
                    >${description.textContent}</textarea>
                `;
        name.outerHTML = `
                     <textarea
                        class=" productName"
                    >${name.textContent}</textarea>
                `;
        price.outerHTML = `
                     <textarea
                        class="productPrice"
                    >${price.textContent}</textarea>
                `;
        e.target.outerHTML = `
                    <button
                    class="btn btn-success w-50 save">
                        Save
                    </button>
                    
                `;

    }

    else if (e.target.classList.contains("save")) {
        console.log("save is clicked")
        e.preventDefault();
        const id = parent.dataset.id
        let Uname = e.target.closest(".card-body").querySelector(".productName")
        let Udescription = e.target.closest(".card-body").querySelector(".productDescription")
        let Uprice = e.target.closest(".card-body").querySelector(".productPrice")


        if (itemValidation(Uname, Udescription, Uprice)) {
            const name = Uname.value.trim()
            const description = Udescription.value.trim()
            const price = Uprice.value.trim()
            console.log(name)
            const item = {
                id,
                name,
                description,
                price
            }
            error_message.classList.remove("d-none")
            const result = await updateItems(item)
            if (result.length > 0) {
                products = result
            }
            else {
                error_message.classList.remove("d-none")
                error_message.innerHTML = `Error ${e.message}`
            }

            showItems(products)

        }

    }
    else {
        console.log("press button instead")
    }
})