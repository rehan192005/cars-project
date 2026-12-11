// Date picker for the Book Now buttons.
// Plain JavaScript version of the shadcn/ui DatePicker (an outline "Pick a date" button + a calendar).
//
// On a brand page: clicking a car's Book Now opens a calendar under the button.
// After picking a date, "Continue booking" opens book.html with the car and date filled in.

(function () {
    const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
                    "August", "September", "October", "November", "December"];
    const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

    // "2026-12-25" style text for a date (used in the address and the form).
    function isoDate(d) {
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }
    // "25 December 2026" style text for showing to people.
    function longDate(d) {
        return d.toLocaleDateString(undefined, { dateStyle: "long" });
    }
    function startOfDay(d) {
        return new Date(d.getFullYear(), d.getMonth(), d.getDate());
    }

    // =====================================================
    // Part 1: the picker on pages with car cards
    // =====================================================
    let popover = null;      // the open picker box (or null)
    let opener = null;       // the Book Now button that opened it

    function closePicker() {
        if (!popover) return;
        popover.remove();
        popover = null;
        document.removeEventListener("pointerdown", onOutside, true);
        document.removeEventListener("keydown", onKey);
        if (opener) opener.focus();
        opener = null;
    }
    function onOutside(event) {
        if (popover && !popover.contains(event.target) && event.target !== opener) closePicker();
    }
    function onKey(event) {
        if (event.key === "Escape") closePicker();
    }

    function openPicker(button) {
        closePicker();
        opener = button;

        const card = button.closest(".car-card");
        const carId = card.id;
        const carName = card.querySelector("img").alt;   // e.g. "Kia Seltos"

        const today = startOfDay(new Date());
        let shown = new Date(today.getFullYear(), today.getMonth(), 1);   // month on screen
        let picked = null;                                              // chosen date

        // ----- Build the box -----
        popover = document.createElement("div");
        popover.className = "date-popover";
        popover.setAttribute("role", "dialog");
        popover.setAttribute("aria-label", "Pick a test drive date for " + carName);
        popover.innerHTML =
            '<button type="button" class="dp-close" aria-label="Close">&times;</button>' +
            '<p class="dp-title">Test drive: <strong></strong></p>' +
            '<button type="button" class="dp-trigger" data-empty="true" aria-expanded="true">' +
                '<span class="dp-trigger-text">Pick a date</span>' +
                '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
            '</button>' +
            '<div class="dp-calendar">' +
                '<div class="dp-header">' +
                    '<button type="button" class="dp-nav" data-step="-1" aria-label="Previous month">&lsaquo;</button>' +
                    '<span class="dp-month" aria-live="polite"></span>' +
                    '<button type="button" class="dp-nav" data-step="1" aria-label="Next month">&rsaquo;</button>' +
                '</div>' +
                '<div class="dp-grid" role="grid"></div>' +
            '</div>' +
            '<a class="dp-continue" aria-disabled="true">Continue booking</a>';
        popover.querySelector(".dp-title strong").textContent = carName;
        document.body.appendChild(popover);

        const trigger = popover.querySelector(".dp-trigger");
        const triggerText = popover.querySelector(".dp-trigger-text");
        const calendar = popover.querySelector(".dp-calendar");
        const monthLabel = popover.querySelector(".dp-month");
        const grid = popover.querySelector(".dp-grid");
        const prev = popover.querySelector('[data-step="-1"]');
        const cont = popover.querySelector(".dp-continue");

        // ----- Draw the month -----
        function draw() {
            monthLabel.textContent = MONTHS[shown.getMonth()] + " " + shown.getFullYear();
            // No going back before this month.
            prev.disabled = shown.getFullYear() === today.getFullYear() && shown.getMonth() === today.getMonth();

            grid.innerHTML = "";
            DAYS.forEach(function (name) {
                const head = document.createElement("span");
                head.className = "dp-weekday";
                head.textContent = name;
                grid.appendChild(head);
            });

            const firstDay = shown.getDay();   // 0 = Sunday
            const daysInMonth = new Date(shown.getFullYear(), shown.getMonth() + 1, 0).getDate();
            for (let i = 0; i < firstDay; i++) grid.appendChild(document.createElement("span"));

            for (let day = 1; day <= daysInMonth; day++) {
                const date = new Date(shown.getFullYear(), shown.getMonth(), day);
                const cell = document.createElement("button");
                cell.type = "button";
                cell.className = "dp-day";
                cell.textContent = day;
                cell.setAttribute("aria-label", longDate(date));
                if (date < today) cell.disabled = true;                       // no past days
                if (date.getTime() === today.getTime()) cell.classList.add("dp-today");
                if (picked && date.getTime() === picked.getTime()) {
                    cell.classList.add("dp-selected");
                    cell.setAttribute("aria-pressed", "true");
                }
                cell.addEventListener("click", function () {
                    picked = date;
                    triggerText.textContent = longDate(date);
                    trigger.dataset.empty = "false";
                    cont.removeAttribute("aria-disabled");
                    cont.href = "book.html?car=" + encodeURIComponent(carId) +
                                "&name=" + encodeURIComponent(carName) +
                                "&date=" + isoDate(date);
                    draw();
                    cont.focus();
                });
                grid.appendChild(cell);
            }
        }

        popover.querySelectorAll(".dp-nav").forEach(function (nav) {
            nav.addEventListener("click", function () {
                shown = new Date(shown.getFullYear(), shown.getMonth() + Number(nav.dataset.step), 1);
                draw();
            });
        });

        // The "Pick a date" button shows / hides the calendar, like the original.
        trigger.addEventListener("click", function () {
            calendar.hidden = !calendar.hidden;
            trigger.setAttribute("aria-expanded", String(!calendar.hidden));
        });

        cont.addEventListener("click", function (event) {
            if (!picked) event.preventDefault();
        });
        popover.querySelector(".dp-close").addEventListener("click", closePicker);

        draw();

        // ----- Place the box under the Book Now button -----
        const rect = button.getBoundingClientRect();
        const width = popover.offsetWidth;
        let left = rect.left + rect.width / 2 - width / 2;
        left = Math.max(10, Math.min(left, document.documentElement.clientWidth - width - 10));
        popover.style.left = (left + window.scrollX) + "px";
        popover.style.top = (rect.bottom + window.scrollY + 8) + "px";

        trigger.focus();
        document.addEventListener("pointerdown", onOutside, true);
        document.addEventListener("keydown", onKey);
    }

    // Every Book Now button inside a car card opens the picker instead of going straight to book.html.
    document.querySelectorAll(".car-card .book-now").forEach(function (button) {
        button.addEventListener("click", function (event) {
            event.preventDefault();
            if (popover && opener === button) {
                closePicker();
            } else {
                openPicker(button);
            }
        });
    });

    // =====================================================
    // Part 2: on book.html, fill in the car and date from the address
    // e.g. book.html?car=kia-seltos&name=Kia%20Seltos&date=2026-12-25
    // =====================================================
    const params = new URLSearchParams(window.location.search);
    const carSelect = document.getElementById("car");
    const dateInput = document.getElementById("date");

    if (dateInput && dateInput.type === "date") {
        dateInput.min = isoDate(new Date());   // no past dates in the form either
    }
    if (carSelect && params.get("car")) {
        const id = params.get("car");
        let option = carSelect.querySelector('option[value="' + CSS.escape(id) + '"]');
        if (!option) {
            // The car is not in the list yet: add it.
            option = document.createElement("option");
            option.value = id;
            option.textContent = params.get("name") || id;
            carSelect.appendChild(option);
        }
        option.selected = true;
    }
    if (dateInput && /^\d{4}-\d{2}-\d{2}$/.test(params.get("date") || "")) {
        dateInput.value = params.get("date");
    }
})();
