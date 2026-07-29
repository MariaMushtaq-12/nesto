const card = document.querySelector(".property-card");

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.03)";
card.style.transition=".3s";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

document.querySelector(".details").onclick=()=>{

alert("Later this opens the property page.");

};