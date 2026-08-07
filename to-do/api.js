const url = "http://localhost:3000"

export async function fetchProducts() {
    console.log("fetchProducts called");

    const response = await fetch(url + "/products");
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const products = await response.json();
    return products;
}

export async function addProduct(product) {
    console.log("add product called");

    const response = await fetch(url + "/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    });

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const products = await response.json();

    console.log(products);

    return products;
}


export async function deleteProduct(id) {
    console.log("delete product called");

    const response = await fetch(url+`/products/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const item = await response.json();

    console.log(item);

    return item;
}


export async function updateProduct(item) {
    console.log("update product called");

    const response = await fetch(url+`/products/${item.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(item)
    });

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log(data);

    return data;
}



