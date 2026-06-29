const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

burger.addEventListener("click", function(){

    navLinks.classList.toggle("active");

});

const cookieBox = document.querySelector(".cookie-box");
const acceptBtn = document.querySelector("#acceptBtn");

if(localStorage.getItem("cookiesAccepted")){

    cookieBox.style.display = "none";

}

acceptBtn.addEventListener("click", function(){

    localStorage.setItem("cookiesAccepted","true");

    cookieBox.style.display = "none";

});

async function fetchData() {

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

        const data = await response.json();
        

        console.log(data);

        document.getElementById("userName").textContent =
"Example User: " + data.name;
        



    } catch (err) {

        console.log(err);

    }

}

fetchData();