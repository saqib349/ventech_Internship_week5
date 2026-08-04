import { getAllUsers } from "./services/user.js";

async function showAllUsers() {
    let isloading= document.getElementById("isloading")
    let  ul= document.getElementById("users")
    try {
        isloading.classList.remove("d-none")
        ul.innerHTML = ""; 
        let users = await getAllUsers()

        if (users.length === 0) {
            ul.innerHTML = `<p>no any items right now</p>`
        }
        else {
            ul.innerHTML = createCards(users)
        }
        

    }
    catch (error) {
        ul.innerHTML=`
            <div class="alert alert-danger text-center">
                Error: Something went wrong.
            </div>
        `
        console.log(`ERROR: ${error.message}`)
    }
    finally{
        isloading.classList.add("d-none")
    }
}

function createCards(users) {
    return users.map(user => {

        const {
            id,
            name,
            username,
            email,
            address,
            company
        } = user;

        const { street, city, zipcode } = address;

        const initials = createInitials(name);

        return `
        <div class="col-12 col-md-6 col-lg-4 ">

            <div class="card h-100 shadow-sm border-0 rounded-4 user-card">

                <div class="card-body">

                    <!-- Profile -->

                    <div class="d-flex align-items-center mb-4">

                        <div class="avatar me-3">
                            ${initials}
                        </div>

                        <div>
                            <h5 class="mb-1 fw-bold">${name}</h5>

                            <p class="text-muted mb-0">
                                @${username}
                            </p>
                        </div>

                    </div>

                    <hr>

                    <!-- Details -->

                    <div class="mb-3">

                        <small class="text-secondary fw-semibold">
                            📧 Email
                        </small>

                        <p class="mb-0 text-break">
                            ${email}
                        </p>

                    </div>

                    <div class="mb-3">

                        <small class="text-secondary fw-semibold">
                            📍 Address
                        </small>

                        <p class="mb-0">
                            ${street},
                            ${city}
                        </p>

                        <small class="text-muted">
                            ZIP : ${zipcode}
                        </small>

                    </div>

                    <div class="mb-4">

                        <small class="text-secondary fw-semibold">
                            🏢 Company
                        </small>

                        <p class="mb-0">
                            ${company.name}
                        </p>

                    </div>

                </div>

                <div class="card-footer bg-white border-0">

                    <div class="d-flex justify-content-between align-items-center">

                        <span class="badge text-bg-primary rounded-pill px-3 py-2">
                            User #${id}
                        </span>

                        <button class="btn btn-outline-primary btn-sm">
                            View Profile
                        </button>

                    </div>

                </div>

            </div>

        </div>
        `;
    }).join("");
}
function createInitials(fullName){
    const initials= fullName.split(" ").map(n=>n[0]).join("").toUpperCase()
    return initials;
}




document.addEventListener("DOMContentLoaded", showAllUsers)
