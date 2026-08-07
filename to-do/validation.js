export function itemValidation(name, description, price) {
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