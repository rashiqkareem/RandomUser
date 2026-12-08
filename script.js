const users = document.getElementById("users");
const count = document.getElementById("count");
const userbtn = document.getElementById("userbtn");

async function theuser() {
    users.textContent = "Loading...";

    try{
        const response = await fetch("https://randomuser.me/api/?results=" + count.value);

        const data = await response.json();
        users.innerHTML = "";

        data.results.forEach(function(user){
            users.innerHTML += `
                <div class="col-md-4 mb-4">
                    <div class="card">
                        <img src="${user.picture.large}" class="card-img-top" alt="profile picture">
                        <div class="card-body">
                            <h5 class="card-title">${user.name.first} ${user.name.last}</h5>
                        </div>
                        <ul class="list-group list-group-flush">
                            <li class="list-group-item">Email: ${user.email}</li>
                            <li class="list-group-item">Location: ${user.location.city}, ${user.location.country}</li>
                            <li class="list-group-item">Phone: ${user.phone}</li>
                        </ul>
                    </div>
                </div>`;
        });
    }catch(error){
        users.textContent = "no";
        console.log(error);
        
    }
}

userbtn.addEventListener("click",theuser);