const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/7210c09be95c4474772ae52e5f31c23c08112784/full/500%2C/0/default"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/d9c313eb96c173d0ad32f21f461ce994129c9e8d/full/500%2C/0/default"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/7b998062094c11eca393eeeeac1e50df07c8fd34/full/500%2C/0/default"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/9f541175bcfc11eca77eeeeeac1ea52488fbff2f/full/500%2C/0/default"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/9bbc2a18ee4b11eb90efeeeeac1e68824aabff60/full/500%2C/0/default"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/b800f5245ce311fb987aabd6ee6b2230b7c8b04f/full/500%2C/0/default"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/2dbb637a01da374959e9b50dd072294645917ea4/full/500%2C/0/default"
    },
    {
        templeName: "Cochabamba Bolivia",
        location: "Cochabamba, Bolivia",
        dedicated: "2000, April, 30",
        area: 33302,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/e012ebb4075dc7976a314471fc0a3b3058e37c1a/full/500%2C/0/default"
    },
    {
        templeName: "Concepción Chile",
        location: "Concepción, Chile",
        dedicated: "2018, October, 28",
        area: 23095,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/7873102ba98c0c2b6f45ca655d737cf5a5e7f7c2/full/500%2C/0/default"
    },
    {
        templeName: "Laie Hawaii",
        location: "Laie, Hawaii, United States",
        dedicated: "1919, November, 27",
        area: 42100,
        imageUrl: "https://www.churchofjesuschrist.org/imgs/809f567ccf240d2f1c8e457e8c81fbd94ef96759/full/500%2C/0/default"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
        if (isOpen) {
            menuToggle.textContent = "×";
            menuToggle.setAttribute("aria-label", "Close navigation menu");
        } else {
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    });

    const currentYearSpan = document.getElementById("currentyear");
    currentYearSpan.textContent = new Date().getFullYear();

    const lastModifiedSpan = document.getElementById("lastModified");
    lastModifiedSpan.textContent = document.lastModified;

    const cardsContainer = document.getElementById("temple-cards");
    const pageTitle = document.getElementById("page-title");

    function displayTemples(filteredList) {
        cardsContainer.innerHTML = "";

        filteredList.forEach((temple) => {
            const card = document.createElement("section");
            card.className = "temple-card";

            const name = document.createElement("h2");
            name.textContent = temple.templeName;

            const location = document.createElement("p");
            location.innerHTML = `<span class="label">Location:</span> ${temple.location}`;

            const dedicated = document.createElement("p");
            dedicated.innerHTML = `<span class="label">Dedicated:</span> ${temple.dedicated}`;

            const area = document.createElement("p");
            area.innerHTML = `<span class="label">Size:</span> ${temple.area} sq ft`;

            const img = document.createElement("img");
            img.src = temple.imageUrl;
            img.alt = `${temple.templeName} Temple`;
            img.loading = "lazy";
            img.width = 400;
            img.height = 250;

            card.appendChild(name);
            card.appendChild(location);
            card.appendChild(dedicated);
            card.appendChild(area);
            card.appendChild(img);

            cardsContainer.appendChild(card);
        });
    }

    function setActiveNav(activeLink, titleText) {
        document.querySelectorAll("nav a").forEach((link) => {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        });
        activeLink.classList.add("active");
        activeLink.setAttribute("aria-current", "page");
        pageTitle.textContent = titleText;

        if (navMenu.classList.contains("open")) {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    }

    const homeLink = document.getElementById("home");
    const oldLink = document.getElementById("old");
    const newLink = document.getElementById("new");
    const largeLink = document.getElementById("large");
    const smallLink = document.getElementById("small");

    homeLink.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveNav(homeLink, "Home");
        displayTemples(temples);
    });

    oldLink.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveNav(oldLink, "Old");
        const oldTemples = temples.filter((temple) => {
            const year = parseInt(temple.dedicated.split(",")[0], 10);
            return year < 1900;
        });
        displayTemples(oldTemples);
    });

    newLink.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveNav(newLink, "New");
        const newTemples = temples.filter((temple) => {
            const year = parseInt(temple.dedicated.split(",")[0], 10);
            return year > 2000;
        });
        displayTemples(newTemples);
    });

    largeLink.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveNav(largeLink, "Large");
        const largeTemples = temples.filter((temple) => temple.area > 90000);
        displayTemples(largeTemples);
    });

    smallLink.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveNav(smallLink, "Small");
        const smallTemples = temples.filter((temple) => temple.area < 10000);
        displayTemples(smallTemples);
    });

    displayTemples(temples);
});
