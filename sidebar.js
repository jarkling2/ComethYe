
document.addEventListener("DOMContentLoaded", function () {

    const sidebarContainer =
        document.getElementById("sidebar-container");

    if (!sidebarContainer) {
        console.error("Sidebar container not found!");
        return;
    }

    fetch("/sidebar.html")

        .then(response => {

            if (!response.ok) {
                throw new Error("Sidebar HTML could not be loaded");
            }

            return response.text();

        })

        .then(html => {

            sidebarContainer.innerHTML = html;

            // DROPDOWN FUNCTIONALITY

            const dropdowns =
                sidebarContainer.querySelectorAll(".dropdown-toggle");

            dropdowns.forEach(toggle => {

                toggle.addEventListener("click", function (event) {

                    event.preventDefault();

                    const menu = this.nextElementSibling;

                    if (!menu) return;

                    // Toggle ONLY the selected dropdown

                    this.classList.toggle("active");

                    if (this.classList.contains("active")) {

                        menu.style.maxHeight =
                            menu.scrollHeight + "px";

                    } else {

                        menu.style.maxHeight = null;

                    }

                });

            });

        })

        .catch(error => {

            console.error("Sidebar loading error:", error);

        });

});
