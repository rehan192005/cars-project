// The car finder on the home page (under the big picture).

// ----- Select City -----
// Remember the city the user picked, so it is still chosen next time.
const citySelect = document.getElementById("city");
if (citySelect) {
    citySelect.value = localStorage.getItem("city") || "";
    citySelect.addEventListener("change", function () {
        localStorage.setItem("city", citySelect.value);
    });
}

// ----- The list of every car on the site -----
// [name, page link, photo, starting price in lakh, body type, fuels, gearboxes]
const CARS = [
    ["Maruti Suzuki Alto K10", "suzuki.html#alto-k10", "alto-k10.jpg", 4, "Hatchback", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Maruti Suzuki Wagon R", "suzuki.html#wagon-r", "wagon-r.jpg", 5.5, "Hatchback", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Maruti Suzuki Swift", "suzuki.html#swift", "swift.jpg", 6, "Hatchback", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Maruti Suzuki Dzire", "suzuki.html#dzire", "dzire.jpg", 6.5, "Sedan", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Maruti Suzuki Baleno", "suzuki.html#baleno", "baleno.jpg", 6.5, "Hatchback", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Maruti Suzuki Fronx", "suzuki.html#fronx", "fronx.jpg", 7.5, "SUV", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Maruti Suzuki Brezza", "suzuki.html#brezza", "brezza.jpg", 8.5, "SUV", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Maruti Suzuki Ertiga", "suzuki.html#ertiga", "ertiga.jpg", 9, "MUV", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Maruti Suzuki Grand Vitara", "suzuki.html#grand-vitara", "grand-vitara.jpg", 11, "SUV", ["Petrol", "CNG", "Hybrid"], ["Manual", "Automatic"]],
    ["Honda Amaze", "honda.html#honda-amaze", "honda-amaze.jpg", 7.5, "Sedan", ["Petrol"], ["Manual", "Automatic"]],
    ["Honda City", "honda.html#honda-city", "honda-city.jpg", 12, "Sedan", ["Petrol", "Hybrid"], ["Manual", "Automatic"]],
    ["Honda Elevate", "honda.html#honda-elevate", "honda-elevate.jpg", 11, "SUV", ["Petrol"], ["Manual", "Automatic"]],
    ["Hyundai Exter", "hyundai.html#hyundai-exter", "hyundai-exter.jpg", 6, "SUV", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Hyundai Venue", "hyundai.html#hyundai-venue", "hyundai-venue.jpg", 8, "SUV", ["Petrol", "Diesel"], ["Manual", "Automatic"]],
    ["Hyundai Verna", "hyundai.html#hyundai-verna", "hyundai-verna.jpg", 11, "Sedan", ["Petrol"], ["Manual", "Automatic"]],
    ["Hyundai Creta", "hyundai.html#hyundai-creta", "hyundai-creta.jpg", 11, "SUV", ["Petrol", "Diesel"], ["Manual", "Automatic"]],
    ["Skoda Kylaq", "skoda.html#skoda-kylaq", "skoda-kylaq.jpg", 8, "SUV", ["Petrol"], ["Manual", "Automatic"]],
    ["Skoda Slavia", "skoda.html#skoda-slavia", "skoda-slavia.jpg", 10.5, "Sedan", ["Petrol"], ["Manual", "Automatic"]],
    ["Skoda Kushaq", "skoda.html#skoda-kushaq", "skoda-kushaq.jpg", 11, "SUV", ["Petrol"], ["Manual", "Automatic"]],
    ["Toyota Glanza", "toyota.html#toyota-glanza", "toyota-glanza.jpg", 6.5, "Hatchback", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Toyota Innova Crysta", "toyota.html#toyota-innova-crysta", "toyota-innova-crysta.jpg", 19, "MUV", ["Diesel"], ["Manual"]],
    ["Toyota Fortuner", "toyota.html#toyota-fortuner", "toyota-fortuner.jpg", 34, "SUV", ["Petrol", "Diesel"], ["Manual", "Automatic"]],
    ["Toyota Camry", "toyota.html#toyota-camry", "toyota-camry.jpg", 47, "Sedan", ["Hybrid"], ["Automatic"]],
    ["Audi Q3", "audi.html#audi-q3", "audi-q3.jpg", 44, "SUV", ["Petrol"], ["Automatic"]],
    ["Audi A4", "audi.html#audi-a4", "audi-a4.jpg", 45, "Sedan", ["Petrol"], ["Automatic"]],
    ["Audi A6", "audi.html#audi-a6", "audi-a6.jpg", 65, "Sedan", ["Petrol"], ["Automatic"]],
    ["Audi Q5", "audi.html#audi-q5", "audi-q5.jpg", 66, "SUV", ["Petrol"], ["Automatic"]],
    ["Mercedes-Benz GLA", "mercedes-benz.html#mercedes-gla", "mercedes-gla.jpg", 50, "SUV", ["Petrol", "Diesel"], ["Automatic"]],
    ["Mercedes-Benz C-Class", "mercedes-benz.html#mercedes-c-class", "mercedes-c-class.jpg", 60, "Sedan", ["Petrol", "Diesel"], ["Automatic"]],
    ["Mercedes-Benz GLC", "mercedes-benz.html#mercedes-glc", "mercedes-glc.jpg", 75, "SUV", ["Petrol", "Diesel"], ["Automatic"]],
    ["Mercedes-Benz E-Class", "mercedes-benz.html#mercedes-e-class", "mercedes-e-class.jpg", 78, "Sedan", ["Petrol", "Diesel"], ["Automatic"]],
    ["BMW X1", "bmw.html#bmw-x1", "bmw-x1.jpg", 50, "SUV", ["Petrol", "Diesel"], ["Automatic"]],
    ["BMW 3 Series Gran Limousine", "bmw.html#bmw-3-series", "bmw-3-series.jpg", 62, "Sedan", ["Petrol", "Diesel"], ["Automatic"]],
    ["BMW 5 Series", "bmw.html#bmw-5-series", "bmw-5-series.jpg", 73, "Sedan", ["Petrol"], ["Automatic"]],
    ["BMW X5", "bmw.html#bmw-x5", "bmw-x5.jpg", 97, "SUV", ["Petrol", "Diesel"], ["Automatic"]],
    ["BYD Atto 3", "byd.html#byd-atto-3", "byd-atto-3.jpg", 25, "SUV", ["Electric"], ["Automatic"]],
    ["BYD eMAX 7", "byd.html#byd-emax-7", "byd-emax-7.jpg", 27, "MUV", ["Electric"], ["Automatic"]],
    ["BYD Seal", "byd.html#byd-seal", "byd-seal.jpg", 41, "Sedan", ["Electric"], ["Automatic"]],
    ["Tata Tiago", "tata.html#tata-tiago", "tata-tiago.jpg", 5, "Hatchback", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Tata Punch", "tata.html#tata-punch", "tata-punch.jpg", 6, "SUV", ["Petrol", "CNG"], ["Manual", "Automatic"]],
    ["Tata Nexon", "tata.html#tata-nexon", "tata-nexon.jpg", 8, "SUV", ["Petrol", "Diesel", "CNG"], ["Manual", "Automatic"]],
    ["Tata Harrier", "tata.html#tata-harrier", "tata-harrier.jpg", 15, "SUV", ["Diesel"], ["Manual", "Automatic"]],
    ["Mahindra XUV 3XO", "mahindra.html#mahindra-xuv-3xo", "mahindra-xuv-3xo.jpg", 7.5, "SUV", ["Petrol", "Diesel"], ["Manual", "Automatic"]],
    ["Mahindra Thar", "mahindra.html#mahindra-thar", "mahindra-thar.jpg", 11.5, "SUV", ["Petrol", "Diesel"], ["Manual", "Automatic"]],
    ["Mahindra Scorpio Classic", "mahindra.html#mahindra-scorpio", "mahindra-scorpio.jpg", 13.5, "SUV", ["Diesel"], ["Manual"]],
    ["Mahindra XUV700", "mahindra.html#mahindra-xuv700", "mahindra-xuv700.jpg", 14, "SUV", ["Petrol", "Diesel"], ["Manual", "Automatic"]],
    ["Kia Sonet", "kia.html#kia-sonet", "kia-sonet.jpg", 8, "SUV", ["Petrol", "Diesel"], ["Manual", "Automatic"]],
    ["Kia Seltos", "kia.html#kia-seltos", "kia-seltos.jpg", 11, "SUV", ["Petrol", "Diesel"], ["Manual", "Automatic"]],
    ["Kia Carens", "kia.html#kia-carens", "kia-carens.jpg", 11, "MUV", ["Petrol", "Diesel"], ["Manual", "Automatic"]],
    ["MG Comet EV", "mg.html#mg-comet-ev", "mg-comet-ev.jpg", 7, "Hatchback", ["Electric"], ["Automatic"]],
    ["MG Windsor EV", "mg.html#mg-windsor-ev", "mg-windsor-ev.jpg", 14, "SUV", ["Electric"], ["Automatic"]],
    ["MG Hector", "mg.html#mg-hector", "mg-hector.jpg", 14, "SUV", ["Petrol", "Diesel"], ["Manual", "Automatic"]],
    ["Renault Kwid", "renault.html#renault-kwid", "renault-kwid.jpg", 4.7, "Hatchback", ["Petrol"], ["Manual", "Automatic"]],
    ["Renault Triber", "renault.html#renault-triber", "renault-triber.jpg", 6, "MUV", ["Petrol"], ["Manual", "Automatic"]],
    ["Renault Kiger", "renault.html#renault-kiger", "renault-kiger.jpg", 6, "SUV", ["Petrol"], ["Manual", "Automatic"]],
    ["Volkswagen Virtus", "volkswagen.html#vw-virtus", "vw-virtus.jpg", 11.5, "Sedan", ["Petrol"], ["Manual", "Automatic"]],
    ["Volkswagen Taigun", "volkswagen.html#vw-taigun", "vw-taigun.jpg", 11.5, "SUV", ["Petrol"], ["Manual", "Automatic"]],
    ["Nissan Magnite", "nissan.html#nissan-magnite", "nissan-magnite.jpg", 6, "SUV", ["Petrol"], ["Manual", "Automatic"]],
    ["Jeep Compass", "jeep.html#jeep-compass", "jeep-compass.jpg", 19, "SUV", ["Diesel"], ["Manual", "Automatic"]],
    ["Jeep Meridian", "jeep.html#jeep-meridian", "jeep-meridian.jpg", 25, "SUV", ["Diesel"], ["Manual", "Automatic"]],
    ["Volvo EX40", "volvo.html#volvo-xc40", "volvo-xc40.jpg", 57, "SUV", ["Electric"], ["Automatic"]],
    ["Volvo XC60", "volvo.html#volvo-xc60", "volvo-xc60.jpg", 69, "SUV", ["Petrol"], ["Automatic"]],
    ["Volvo XC90", "volvo.html#volvo-xc90", "volvo-xc90.jpg", 100, "SUV", ["Petrol"], ["Automatic"]]
];

// ----- The filter groups and their choices -----
// Each choice has a test: it gets one car and says true if the car fits.
const FILTERS = {
    budget: {
        title: "Budget",
        choices: [
            ["Under ₹5 lakh", function (car) { return car[3] < 5; }],
            ["₹5 - 10 lakh", function (car) { return car[3] >= 5 && car[3] < 10; }],
            ["₹10 - 20 lakh", function (car) { return car[3] >= 10 && car[3] < 20; }],
            ["₹20 - 50 lakh", function (car) { return car[3] >= 20 && car[3] < 50; }],
            ["Above ₹50 lakh", function (car) { return car[3] >= 50; }]
        ]
    },
    body: {
        title: "Body Type",
        choices: ["Hatchback", "Sedan", "SUV", "MUV"].map(function (type) {
            return [type, function (car) { return car[4] === type; }];
        })
    },
    fuel: {
        title: "Fuel Type",
        choices: ["Petrol", "Diesel", "CNG", "Electric", "Hybrid"].map(function (fuel) {
            return [fuel, function (car) { return car[5].includes(fuel); }];
        })
    },
    gear: {
        title: "Transmission",
        // Most cars come with both gearboxes, so the choices are kept apart:
        // a car shows under one choice only.
        choices: [
            ["Manual only", function (car) { return car[6].length === 1 && car[6][0] === "Manual"; }],
            ["Automatic only", function (car) { return car[6].length === 1 && car[6][0] === "Automatic"; }],
            ["Manual & Automatic", function (car) { return car[6].length === 2; }]
        ]
    }
};

// What the user has picked, for example { budget: ["₹5 - 10 lakh"], fuel: ["CNG"] }
const picked = { budget: [], body: [], fuel: [], gear: [] };

const panel = document.getElementById("filter-panel");
const results = document.getElementById("filter-results");
const chips = document.querySelectorAll(".filter-chip");
let openGroup = null;   // which chip's panel is open ("budget", "all", ...)

function priceText(lakh) {
    return lakh >= 100 ? "From ₹" + lakh / 100 + " crore" : "From ₹" + lakh + " lakh";
}

// Draw the panel with the choices of one group (or all groups).
function drawPanel() {
    panel.innerHTML = "";
    panel.hidden = !openGroup;
    if (!openGroup) return;

    const groups = openGroup === "all" ? Object.keys(FILTERS) : [openGroup];
    groups.forEach(function (key) {
        const group = document.createElement("div");
        group.className = "filter-group";

        const heading = document.createElement("p");
        heading.className = "filter-group-title";
        heading.textContent = FILTERS[key].title;
        group.appendChild(heading);

        FILTERS[key].choices.forEach(function (choice) {
            const label = choice[0];
            const button = document.createElement("button");
            button.type = "button";
            button.className = "filter-option";
            button.textContent = label;
            button.setAttribute("aria-pressed", String(picked[key].includes(label)));
            button.addEventListener("click", function () {
                // Click once to pick, click again to un-pick.
                if (picked[key].includes(label)) {
                    picked[key] = picked[key].filter(function (l) { return l !== label; });
                } else {
                    picked[key].push(label);
                }
                button.setAttribute("aria-pressed", String(picked[key].includes(label)));
                update();
            });
            group.appendChild(button);
        });
        panel.appendChild(group);
    });
    placePanel();
}

// Put the dropdown right under the button that opened it.
function placePanel() {
    const chip = document.querySelector('.filter-chip[data-filter="' + openGroup + '"]');
    const finder = panel.offsetParent;          // the dark finder box
    const box = finder.getBoundingClientRect();
    const spot = chip.getBoundingClientRect();
    panel.classList.toggle("wide", openGroup === "all");

    panel.style.top = (spot.bottom - box.top + 8) + "px";
    if (openGroup === "all") {
        panel.style.left = "";                  // the CSS stretches it across
        return;
    }
    // Start under the button, but never stick out past the right edge.
    let left = spot.left - box.left;
    const maxLeft = finder.clientWidth - panel.offsetWidth - 10;
    panel.style.left = Math.max(10, Math.min(left, maxLeft)) + "px";
}

function closePanel() {
    openGroup = null;
    chips.forEach(function (c) { c.setAttribute("aria-expanded", "false"); });
    drawPanel();
}

// Clicking anywhere else, or pressing Esc, closes the dropdown.
document.addEventListener("click", function (event) {
    if (!openGroup) return;
    if (panel.contains(event.target) || event.target.closest(".filter-chip")) return;
    closePanel();
});
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && openGroup) closePanel();
});
window.addEventListener("resize", function () {
    if (openGroup) placePanel();
});

// Does this car fit everything the user picked?
// Inside one group any choice is fine (Petrol OR CNG);
// between groups all must fit (Petrol AND Sedan).
function carFits(car) {
    return Object.keys(picked).every(function (key) {
        if (picked[key].length === 0) return true;
        return FILTERS[key].choices.some(function (choice) {
            return picked[key].includes(choice[0]) && choice[1](car);
        });
    });
}

// Show the cars that fit, plus the chip counts.
function update() {
    chips.forEach(function (chip) {
        const key = chip.dataset.filter;
        const count = key === "all"
            ? Object.values(picked).reduce(function (sum, list) { return sum + list.length; }, 0)
            : picked[key].length;
        let badge = chip.querySelector(".chip-count");
        if (count && !badge) {
            badge = document.createElement("span");
            badge.className = "chip-count";
            chip.appendChild(badge);
        }
        if (badge) {
            if (count) badge.textContent = count; else badge.remove();
        }
        chip.classList.toggle("has-picks", count > 0);
    });

    const anyPicked = Object.values(picked).some(function (list) { return list.length; });
    results.hidden = !anyPicked;
    results.innerHTML = "";
    if (!anyPicked) return;

    const found = CARS.filter(carFits);

    const top = document.createElement("div");
    top.className = "results-top";
    const count = document.createElement("p");
    count.textContent = found.length === 1 ? "1 car found" : found.length + " cars found";
    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "results-clear";
    clear.textContent = "Clear all filters";
    clear.addEventListener("click", function () {
        Object.keys(picked).forEach(function (key) { picked[key] = []; });
        drawPanel();
        update();
    });
    top.appendChild(count);
    top.appendChild(clear);
    results.appendChild(top);

    if (found.length === 0) {
        const none = document.createElement("p");
        none.className = "results-none";
        none.textContent = "No car fits all these filters. Try removing one.";
        results.appendChild(none);
        return;
    }

    const grid = document.createElement("div");
    grid.className = "results-grid";
    found.forEach(function (car) {
        const card = document.createElement("a");
        card.className = "result-card";
        card.href = car[1];
        card.innerHTML =
            '<img src="assets/cars/' + car[2] + '" alt="" loading="lazy">' +
            "<strong></strong><span class=\"result-price\"></span><span class=\"result-tags\"></span>";
        card.querySelector("strong").textContent = car[0];
        card.querySelector(".result-price").textContent = priceText(car[3]);
        card.querySelector(".result-tags").textContent =
            car[4] + " · " + car[5].join(", ") + " · " + car[6].join(" / ");
        grid.appendChild(card);
    });
    results.appendChild(grid);
}

// ----- The chips: click to open their choices, click again to close -----
chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
        openGroup = openGroup === chip.dataset.filter ? null : chip.dataset.filter;
        chips.forEach(function (c) {
            c.setAttribute("aria-expanded", String(c.dataset.filter === openGroup));
        });
        drawPanel();
    });
});

// ----- Suggestions under the big search box -----
// They show only after the user types, right under the box.
const finderInput = document.querySelector(".finder-search input");
const suggestBox = document.getElementById("finder-suggest");
let highlighted = -1;   // which suggestion the arrow keys are on

function closeSuggest() {
    suggestBox.hidden = true;
    suggestBox.innerHTML = "";
    finderInput.setAttribute("aria-expanded", "false");
    highlighted = -1;
}

function showSuggest() {
    const words = finderInput.value.trim().toLowerCase();
    if (!words) { closeSuggest(); return; }

    // SEARCH_ITEMS comes from search.js. Names that start with the words come first.
    const matches = SEARCH_ITEMS
        .filter(function (item) { return item[0].toLowerCase().includes(words); })
        .sort(function (a, b) {
            return b[0].toLowerCase().startsWith(words) - a[0].toLowerCase().startsWith(words);
        })
        .slice(0, 8);

    suggestBox.innerHTML = "";
    highlighted = -1;
    if (matches.length === 0) {
        const li = document.createElement("li");
        li.className = "suggest-none";
        li.textContent = "No car found";
        suggestBox.appendChild(li);
    }
    matches.forEach(function (item) {
        const li = document.createElement("li");
        li.setAttribute("role", "option");
        li.textContent = item[0];
        li.dataset.link = item[1];
        // mousedown (not click) so it runs before the box loses focus
        li.addEventListener("mousedown", function (event) {
            event.preventDefault();
            window.location.href = item[1];
        });
        suggestBox.appendChild(li);
    });
    suggestBox.hidden = false;
    finderInput.setAttribute("aria-expanded", "true");
}

function moveHighlight(step) {
    const options = suggestBox.querySelectorAll('[role="option"]');
    if (!options.length) return;
    highlighted = (highlighted + step + options.length) % options.length;
    options.forEach(function (li, i) {
        li.classList.toggle("is-highlighted", i === highlighted);
        li.setAttribute("aria-selected", String(i === highlighted));
    });
}

if (finderInput && suggestBox) {
    finderInput.addEventListener("input", showSuggest);
    finderInput.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") { event.preventDefault(); moveHighlight(1); }
        else if (event.key === "ArrowUp") { event.preventDefault(); moveHighlight(-1); }
        else if (event.key === "Escape") { closeSuggest(); }
        else if (event.key === "Enter" && highlighted >= 0) {
            event.preventDefault();
            const li = suggestBox.querySelectorAll('[role="option"]')[highlighted];
            window.location.href = li.dataset.link;
        }
    });
    finderInput.addEventListener("blur", closeSuggest);
}
