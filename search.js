// Search bar in the nav.
// Brands open their page. Cars open their brand page showing only that one car.

const SEARCH_ITEMS = [
    [
        "Maruti Suzuki",
        "suzuki.html"
    ],
    [
        "Maruti Suzuki Alto K10",
        "suzuki.html#alto-k10"
    ],
    [
        "Maruti Suzuki Wagon R",
        "suzuki.html#wagon-r"
    ],
    [
        "Maruti Suzuki Swift",
        "suzuki.html#swift"
    ],
    [
        "Maruti Suzuki Dzire",
        "suzuki.html#dzire"
    ],
    [
        "Maruti Suzuki Baleno",
        "suzuki.html#baleno"
    ],
    [
        "Maruti Suzuki Fronx",
        "suzuki.html#fronx"
    ],
    [
        "Maruti Suzuki Brezza",
        "suzuki.html#brezza"
    ],
    [
        "Maruti Suzuki Ertiga",
        "suzuki.html#ertiga"
    ],
    [
        "Maruti Suzuki Grand Vitara",
        "suzuki.html#grand-vitara"
    ],
    [
        "Honda",
        "honda.html"
    ],
    [
        "Honda Amaze",
        "honda.html#honda-amaze"
    ],
    [
        "Honda City",
        "honda.html#honda-city"
    ],
    [
        "Honda Elevate",
        "honda.html#honda-elevate"
    ],
    [
        "Hyundai",
        "hyundai.html"
    ],
    [
        "Hyundai Exter",
        "hyundai.html#hyundai-exter"
    ],
    [
        "Hyundai Venue",
        "hyundai.html#hyundai-venue"
    ],
    [
        "Hyundai Verna",
        "hyundai.html#hyundai-verna"
    ],
    [
        "Hyundai Creta",
        "hyundai.html#hyundai-creta"
    ],
    [
        "Skoda",
        "skoda.html"
    ],
    [
        "Skoda Kylaq",
        "skoda.html#skoda-kylaq"
    ],
    [
        "Skoda Slavia",
        "skoda.html#skoda-slavia"
    ],
    [
        "Skoda Kushaq",
        "skoda.html#skoda-kushaq"
    ],
    [
        "Toyota",
        "toyota.html"
    ],
    [
        "Toyota Glanza",
        "toyota.html#toyota-glanza"
    ],
    [
        "Toyota Innova Crysta",
        "toyota.html#toyota-innova-crysta"
    ],
    [
        "Toyota Fortuner",
        "toyota.html#toyota-fortuner"
    ],
    [
        "Toyota Camry",
        "toyota.html#toyota-camry"
    ],
    [
        "Audi",
        "audi.html"
    ],
    [
        "Audi Q3",
        "audi.html#audi-q3"
    ],
    [
        "Audi A4",
        "audi.html#audi-a4"
    ],
    [
        "Audi A6",
        "audi.html#audi-a6"
    ],
    [
        "Audi Q5",
        "audi.html#audi-q5"
    ],
    [
        "Mercedes-Benz",
        "mercedes-benz.html"
    ],
    [
        "Mercedes-Benz GLA",
        "mercedes-benz.html#mercedes-gla"
    ],
    [
        "Mercedes-Benz C-Class",
        "mercedes-benz.html#mercedes-c-class"
    ],
    [
        "Mercedes-Benz GLC",
        "mercedes-benz.html#mercedes-glc"
    ],
    [
        "Mercedes-Benz E-Class",
        "mercedes-benz.html#mercedes-e-class"
    ],
    [
        "BMW",
        "bmw.html"
    ],
    [
        "BMW X1",
        "bmw.html#bmw-x1"
    ],
    [
        "BMW 3 Series Gran Limousine",
        "bmw.html#bmw-3-series"
    ],
    [
        "BMW 5 Series",
        "bmw.html#bmw-5-series"
    ],
    [
        "BMW X5",
        "bmw.html#bmw-x5"
    ],
    [
        "BYD",
        "byd.html"
    ],
    [
        "BYD Atto 3",
        "byd.html#byd-atto-3"
    ],
    [
        "BYD eMAX 7",
        "byd.html#byd-emax-7"
    ],
    [
        "BYD Seal",
        "byd.html#byd-seal"
    ],
    [
        "Tata",
        "tata.html"
    ],
    [
        "Tata Tiago",
        "tata.html#tata-tiago"
    ],
    [
        "Tata Punch",
        "tata.html#tata-punch"
    ],
    [
        "Tata Nexon",
        "tata.html#tata-nexon"
    ],
    [
        "Tata Harrier",
        "tata.html#tata-harrier"
    ],
    [
        "Mahindra",
        "mahindra.html"
    ],
    [
        "Mahindra XUV 3XO",
        "mahindra.html#mahindra-xuv-3xo"
    ],
    [
        "Mahindra Thar",
        "mahindra.html#mahindra-thar"
    ],
    [
        "Mahindra Scorpio Classic",
        "mahindra.html#mahindra-scorpio"
    ],
    [
        "Mahindra XUV700",
        "mahindra.html#mahindra-xuv700"
    ],
    [
        "Kia",
        "kia.html"
    ],
    [
        "Kia Sonet",
        "kia.html#kia-sonet"
    ],
    [
        "Kia Seltos",
        "kia.html#kia-seltos"
    ],
    [
        "Kia Carens",
        "kia.html#kia-carens"
    ],
    [
        "MG",
        "mg.html"
    ],
    [
        "MG Comet EV",
        "mg.html#mg-comet-ev"
    ],
    [
        "MG Windsor EV",
        "mg.html#mg-windsor-ev"
    ],
    [
        "MG Hector",
        "mg.html#mg-hector"
    ],
    [
        "Renault",
        "renault.html"
    ],
    [
        "Renault Kwid",
        "renault.html#renault-kwid"
    ],
    [
        "Renault Triber",
        "renault.html#renault-triber"
    ],
    [
        "Renault Kiger",
        "renault.html#renault-kiger"
    ],
    [
        "Volkswagen",
        "volkswagen.html"
    ],
    [
        "Volkswagen Virtus",
        "volkswagen.html#vw-virtus"
    ],
    [
        "Volkswagen Taigun",
        "volkswagen.html#vw-taigun"
    ],
    [
        "Nissan",
        "nissan.html"
    ],
    [
        "Nissan Magnite",
        "nissan.html#nissan-magnite"
    ],
    [
        "Jeep",
        "jeep.html"
    ],
    [
        "Jeep Compass",
        "jeep.html#jeep-compass"
    ],
    [
        "Jeep Meridian",
        "jeep.html#jeep-meridian"
    ],
    [
        "Volvo",
        "volvo.html"
    ],
    [
        "Volvo EX40",
        "volvo.html#volvo-xc40"
    ],
    [
        "Volvo XC60",
        "volvo.html#volvo-xc60"
    ],
    [
        "Volvo XC90",
        "volvo.html#volvo-xc90"
    ]
];

function findItem(words) {
    words = words.trim().toLowerCase();
    if (!words) return null;
    // First an exact match, then any name that contains the words.
    return SEARCH_ITEMS.find(function (item) { return item[0].toLowerCase() === words; })
        || SEARCH_ITEMS.find(function (item) { return item[0].toLowerCase().includes(words); })
        || null;
}

// ----- The search box -----
document.querySelectorAll(".nav-search, .finder-search").forEach(function (form) {
    const input = form.querySelector("input");

    // The suggestion list (datalist), made once.
    let list = document.getElementById("search-list");
    if (!list) {
        list = document.createElement("datalist");
        list.id = "search-list";
        SEARCH_ITEMS.forEach(function (item) {
            const option = document.createElement("option");
            option.value = item[0];
            list.appendChild(option);
        });
        document.body.appendChild(list);
    }
    // Only the nav search uses the browser's list.
    // The big search on the home page has its own list (see home.js).
    if (form.classList.contains("nav-search")) input.setAttribute("list", "search-list");

    function go(item) {
        input.value = "";
        window.location.href = item[1];
    }

    // Clicking a suggestion opens it straight away.
    input.addEventListener("input", function (event) {
        if (event.inputType && event.inputType !== "insertReplacementText") return;
        const item = SEARCH_ITEMS.find(function (i) { return i[0] === input.value; });
        if (item) go(item);
    });

    // Pressing Enter or the Search button.
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const item = findItem(input.value);
        if (item) {
            go(item);
        } else {
            input.value = "";
            input.placeholder = "No car found - try again";
        }
    });
});

// ----- Show only one car -----
// If the address ends with #car-id (for example kia.html#kia-seltos),
// hide every other car card and add a link to show them all again.
function showOneCar() {
    const grid = document.querySelector(".car-grid");
    if (!grid) return;
    const cards = grid.querySelectorAll(".car-card");
    const id = decodeURIComponent(window.location.hash.slice(1));
    const chosen = id ? document.getElementById(id) : null;
    const single = chosen && chosen.classList.contains("car-card");

    cards.forEach(function (card) {
        card.hidden = single && card !== chosen;
    });
    grid.classList.toggle("single-car", Boolean(single));

    let showAll = document.getElementById("show-all-cars");
    if (single && !showAll) {
        showAll = document.createElement("p");
        showAll.id = "show-all-cars";
        showAll.className = "show-all";
        const link = document.createElement("a");
        link.href = window.location.pathname.split("/").pop();
        link.textContent = "Show all " + cards.length + " cars";
        link.addEventListener("click", function (event) {
            event.preventDefault();
            history.pushState(null, "", link.href);
            showOneCar();
        });
        showAll.appendChild(link);
        grid.parentNode.insertBefore(showAll, grid);
    }
    if (showAll) showAll.hidden = !single;
    if (single) chosen.scrollIntoView({ block: "center" });
}

showOneCar();
window.addEventListener("hashchange", showOneCar);
window.addEventListener("popstate", showOneCar);
