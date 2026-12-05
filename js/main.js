function enlargeImage(image) {
    window.open(image.src, "_blank");
}

function toggleTextSize() {
    document.body.classList.toggle("large-text");

    localStorage.setItem(
        "largeText",
        document.body.classList.contains("large-text")
    );
}

document.addEventListener("DOMContentLoaded", function () {
    if (localStorage.getItem("largeText") === "true") {
        document.body.classList.add("large-text");
    }
});

/*high contrast toggle function*/
function toggleContrast() {
    document.body.classList.toggle("high-contrast");

    localStorage.setItem(
        "highContrast",
        document.body.classList.contains("high-contrast")
    );
}

document.addEventListener("DOMContentLoaded", function () {
    if (localStorage.getItem("highContrast") === "true") {
        document.body.classList.add("high-contrast");
    }
});