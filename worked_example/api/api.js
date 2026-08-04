    const url = "https://jsonplaceholder.typicode.com/users"


    export async function fetchUsers() {
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }

            })
            if (!response.ok) {
                throw new Error(`client side error: ${response.status}`)
            }
            const data = await response.json();
            return data;
        
        
    }
