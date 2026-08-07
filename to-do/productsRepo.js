import { addProduct, deleteProduct, updateProduct } from "./api.js"
const error_message = document.querySelector(".error_message")

export function searchItem(item) {
    return products.filter(x => x.name.toLowerCase().includes(item.toLowerCase()))
}


export async function addItem(item) {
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
export async function deleteItems(id) {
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
export async function updateItems(item) {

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
