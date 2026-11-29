document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);

    const productName = params.get("productName");
    const rating = params.get("rating");
    const installDate = params.get("installDate");
    const validSubmission = Boolean(
        productName &&
        /^[1-5]$/.test(rating || "") &&
        installDate
    );

    let count = Number(localStorage.getItem("reviewCount")) || 0;

    if (validSubmission) {
        count += 1;
        localStorage.setItem("reviewCount", String(count));

        window.history.replaceState({}, document.title, window.location.pathname);
    } else {
        const title = document.getElementById("confirmationTitle");
        const message = document.getElementById("confirmationMessage");

        if (title) {
            title.textContent = "No Review Submitted";
        }

        if (message) {
            message.textContent = "Please complete the review form before viewing the confirmation page.";
        }
    }

    const countDisplay = document.getElementById("reviewCount");
    if (countDisplay) {
        countDisplay.textContent = String(count);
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
