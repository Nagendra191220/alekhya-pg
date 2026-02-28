function sendToWhatsApp(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    const whatsappNumber = "919550908515";

    const text =
        `Name: ${name}%0A` +
        `Phone: ${phone}%0A` +
        `Message: ${message}`;

    const url = `https://wa.me/${whatsappNumber}?text=${text}`;

    window.open(url, "_blank");
}

function openModal(roomType) {
    const modal = document.getElementById("imageModal");
    if (modal) {
        modal.style.display = "block";
        document.body.style.overflow = "hidden"; // Prevent background scrolling

        // Filter images based on roomType
        const images = document.querySelectorAll('.gallery-img');
        if (images.length > 0 && roomType) {
            images.forEach(img => {
                if (img.classList.contains(roomType)) {
                    img.style.display = "block";
                } else {
                    img.style.display = "none";
                }
            });
        }
    }
}

function closeModal() {
    const modal = document.getElementById("imageModal");
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// Close modal when clicking outside of the images
window.addEventListener("click", function (event) {
    const modal = document.getElementById("imageModal");
    if (event.target === modal) {
        closeModal();
    }
});

// Ensure page always starts at top on reload
window.history.scrollRestoration = 'manual';

window.addEventListener("load", () => {
    // Sometimes browsers need a tiny delay to override scroll position
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 10);
});