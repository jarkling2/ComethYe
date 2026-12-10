
const dropdowns = document.querySelectorAll(".dropdown-toggle");

dropdowns.forEach(dropdown => {

    dropdown.addEventListener("click", function(event) {

        const menu = this.nextElementSibling;

        // If there is no submenu, allow normal navigation
        if (!menu || !menu.classList.contains("dropdown-menu")) {
            return;
        }

        // Prevent navigation only when there is a submenu
        event.preventDefault();

        // Toggle the clicked dropdown
        this.classList.toggle("active");

        // Open or close the submenu
        if (this.classList.contains("active")) {

            menu.style.maxHeight = menu.scrollHeight + "px";

        } else {

            menu.style.maxHeight = "0px";

        }

    });

});

const image = document.querySelector(".profile-hero img");
const popup = document.getElementById("image-popup");
const popupImage = document.getElementById("popup-image");
const closeButton = document.querySelector(".close-popup");

image.addEventListener("click", function () {
    popupImage.src = this.src;
    popup.style.display = "flex";
});

closeButton.addEventListener("click", function () {
    popup.style.display = "none";
});

popup.addEventListener("click", function (event) {
    if (event.target === popup) {
        popup.style.display = "none";
    }
});