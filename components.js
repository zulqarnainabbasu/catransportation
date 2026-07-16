async function loadComponent(id,file){

    try{

        const response = await fetch(file);

        if(!response.ok){
            throw new Error(`Failed to load ${file}`);
        }

        const html = await response.text();

        document.getElementById(id).innerHTML = html;

    }catch(error){

        console.error(error);

    }

}

document.addEventListener("DOMContentLoaded", async ()=>{

    await loadComponent("header","header.html");
    await loadComponent("footer","footer.html");

    initializeMenu();

});
function initializeMenu(){

    const toggle = document.querySelector(".menu-toggle");
    const mobileNav = document.querySelector(".mobile-nav");

    if(!toggle || !mobileNav) return;

    toggle.addEventListener("click", () => {

        mobileNav.classList.toggle("active");

        const icon = toggle.querySelector("i");

        if(icon){

            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");

        }

    });

}
