function showAction(action) {
    alert(action + " page is coming soon! 🌸");
}

// Highlight selected sidebar menu
const menuLinks = document.querySelectorAll(".sidebar nav a");

menuLinks.forEach(link => {
    link.addEventListener("click", function() {

        menuLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Notification demo
document.querySelector(".notification").addEventListener("click", function() {
    alert("You have no new notifications! 💜");
});