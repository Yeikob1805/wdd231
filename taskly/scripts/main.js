const currentYear=document.querySelector("#currentyear");
const lastModified=document.querySelector("#lastModified");
const menuButton=document.querySelector("#menu");
const navigation=document.querySelector(".navigation");

if(currentYear){
    currentYear.textContent=new Date().getFullYear();
}

if(lastModified){
    lastModified.textContent=`Last Modified: ${document.lastModified}`;
}

if(menuButton && navigation){
    menuButton.addEventListener("click",()=>{
        const isOpen=navigation.classList.toggle("open");
        menuButton.classList.toggle("open");
        menuButton.setAttribute("aria-expanded",isOpen);
        menuButton.setAttribute("aria-label",isOpen ? "Close navigation" : "Open navigation");
    });

    navigation.querySelectorAll("a").forEach(link=>{
        link.addEventListener("click",()=>{
            if(window.innerWidth<768){
                navigation.classList.remove("open");
                menuButton.classList.remove("open");
                menuButton.setAttribute("aria-expanded","false");
                menuButton.setAttribute("aria-label","Open navigation");
            }
        });
    });

    window.addEventListener("resize",()=>{
        if(window.innerWidth>=768){
            navigation.classList.remove("open");
            menuButton.classList.remove("open");
            menuButton.setAttribute("aria-expanded","false");
            menuButton.setAttribute("aria-label","Open navigation");
        }
    });
}
