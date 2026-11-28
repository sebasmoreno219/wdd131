document.addEventListener("DOMContentLoaded", () => {

    let count = Number(localStorage.getItem("reviewCount")) || 0;

    count += 1;

    localStorage.setItem("reviewCount", count);

    const countDisplay = document.getElementById("reviewCount");
    if (countDisplay) {
        countDisplay.textContent = count;
    }

    const yearSpan = document.getElementById("currentYear");
    const modifiedP = document.getElementById("lastModified");

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    if (modifiedP) {
        modifiedP.textContent = `Last Modification: ${document.lastModified}`;
    }
});
