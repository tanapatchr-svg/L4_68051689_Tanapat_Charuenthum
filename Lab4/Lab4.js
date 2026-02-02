const smallImg = document.querySelectorAll(".gallery img");
const modal = document.querySelector(".modal");
const fullImg = document.querySelector(".full-image");

smallImg.forEach(img => {
    img.addEventListener("click", () => {
        fullImg.src = img.src;
        modal.classList.add("open");
    });
});


modal.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
        modal.classList.remove("open");
    }
});
