/* =====================================
   ETHIOPIAN CALENDAR - JAVASCRIPT
===================================== */

/* ETHIOPIAN MONTHS */

const monthNames = [
    "Meskerem", "Tikimt", "Hidar", "Tahsas",
    "Tir", "Yekatit", "Megabit", "Miyazia",
    "Ginbot", "Sene", "Hamle", "Nehasse", "Pagume"
];

const weekdayNames = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

/* ETHIOPIAN HOLIDAYS */

const holidays = [
    { month: 1, day: 1, name: "Ethiopian New Year" },
    { month: 1, day: 17, name: "Meskel" },
    { month: 4, day: 29, name: "Ethiopian Christmas" },
    { month: 5, day: 11, name: "Timket" },
    { month: 6, day: 23, name: "Adwa Victory Day" },
    { month: 8, day: 20, name: "Patriots' Victory Day" }
];

/* SAINT INFORMATION */

const monthlySaints = {
    1: "ልደታ ማርያም",
    2: "ቅዱስ ጴጥሮስ",
    3: "ቤተ ማርያም",
    4: "ቅዱስ ዮሐንስ",
    5: "አቡነ ገብረ መንፈስ ቅዱስ",
    6: "ኢየሱስ እና ቁስቋም",
    7: "ቅድስት ሥላሴ",
    8: "አርባዕቱ እንስሳ",
    9: "ቅዱስ ቶማስ",
    10: "በዓለ መስቀል",
    11: "ቅድስት ሐና",
    12: "ቅዱስ ሚካኤል",
    13: "ቅዱስ ሩፋኤል",
    14: "አቡነ አረጋዊ",
    15: "ቅዱስ ቂርቆስ",
    16: "ኪዳነ ምሕረት",
    17: "ቅዱስ እስጢፋኖስ",
    18: "አቡነ ኤዎስጣቴዎስ",
    19: "ቅዱስ ገብርኤል",
    20: "ነቢዩ ኤልሳዕ",
    21: "ቅድስት ማርያም",
    22: "ቅዱስ ኡራኤል",
    23: "ቅዱስ ጊዮርጊስ",
    24: "አቡነ ተክለ ሃይማኖት",
    25: "ቅዱስ መርቆሬዎስ",
    26: "ነቢዩ ሆሴዕ",
    27: "መድኃኔ ዓለም",
    28: "ኢማኑኤል",
    29: "ቅዱስ ማርቆስ",
    30: "ቅዱስ ማርቆስ"
};

/* GET ETHIOPIAN DATE */

function getEthiopianDate(date) {
    const parts = new Intl.DateTimeFormat(
        "en-US-u-ca-ethiopic-nu-latn",
        {
            year: "numeric",
            month: "numeric",
            day: "numeric",
            timeZone: "UTC"
        }
    ).formatToParts(date);

    const getValue = type => {
        return Number(parts.find(part => part.type === type).value);
    };

    return {
        year: getValue("year"),
        month: getValue("month"),
        day: getValue("day")
    };
}

/* TODAY */

function getTodayEthiopianDate() {
    const now = new Date();

    const localDate = new Date(Date.UTC(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        12
    ));

    return getEthiopianDate(localDate);
}

let today = getTodayEthiopianDate();

let currentYear = today.year;
let currentMonth = today.month;

/* GET HTML ELEMENTS */

const calendarDays = document.getElementById("calendarDays");
const monthYear = document.getElementById("monthYear");
const monthSelect = document.getElementById("monthSelect");
const yearSelect = document.getElementById("yearSelect");

/* FIND ETHIOPIAN NEW YEAR */

function findYearStart(year) {
    const gregorianYear = year + 7;

    for (let day = 5; day <= 15; day++) {
        const date = new Date(Date.UTC(
            gregorianYear, 8, day, 12
        ));

        const ethiopian = getEthiopianDate(date);

        if (
            ethiopian.year === year &&
            ethiopian.month === 1 &&
            ethiopian.day === 1
        ) {
            return date;
        }
    }

    return null;
}

/* FIND START OF ANY ETHIOPIAN MONTH */

function getMonthStart(year, month) {
    const newYear = findYearStart(year);

    if (!newYear) {
        return null;
    }

    const start = new Date(newYear);

    start.setUTCDate(
        start.getUTCDate() + (month - 1) * 30
    );

    return start;
}

/* GET MONTH LENGTH */

function getMonthLength(year, month) {
    const start = getMonthStart(year, month);

    if (!start) {
        return 0;
    }

    if (month < 13) {
        return 30;
    }

    const nextYearStart = findYearStart(year + 1);

    if (!nextYearStart) {
        return 5;
    }

    return Math.round(
        (nextYearStart - start) / 86400000
    );
}

/* SETTINGS */

const defaultSettings = {
    theme: "green",
    font: "medium",
    weekStart: "sunday",
    showHolidays: true,
    showSaints: true,
    siteTitle: "Ethiopian Calendar"
};

let settings = { ...defaultSettings };

/* POPULATE MONTH SELECT */

function populateMonthSelect() {
    monthSelect.innerHTML = "";

    monthNames.forEach((month, index) => {
        const option = document.createElement("option");

        option.value = index + 1;
        option.textContent = month;

        monthSelect.appendChild(option);
    });
}

/* POPULATE YEAR SELECT */

function populateYearSelect() {
    yearSelect.innerHTML = "";

    for (
        let year = today.year - 30;
        year <= today.year + 30;
        year++
    ) {
        const option = document.createElement("option");

        option.value = year;
        option.textContent = year;

        yearSelect.appendChild(option);
    }
}

/* DISPLAY WEEKDAYS */

function renderWeekdays() {
    const weekdays = document.getElementById("weekdays");

    weekdays.innerHTML = "";

    let days = [...weekdayNames];

    if (settings.weekStart === "monday") {
        days.push(days.shift());
    }

    days.forEach(day => {
        const element = document.createElement("div");

        element.textContent = day.slice(0, 3);

        weekdays.appendChild(element);
    });
}

/* RENDER CALENDAR */

function renderCalendar() {
    calendarDays.innerHTML = "";

    monthYear.textContent =
        `${monthNames[currentMonth - 1]} ${currentYear}`;

    monthSelect.value = currentMonth;

    if (
        !Array.from(yearSelect.options).some(
            option => Number(option.value) === currentYear
        )
    ) {
        const option = document.createElement("option");

        option.value = currentYear;
        option.textContent = currentYear;

        yearSelect.appendChild(option);
    }

    yearSelect.value = currentYear;

    const firstDay = getMonthStart(
        currentYear,
        currentMonth
    );

    if (!firstDay) {
        calendarDays.textContent =
            "Calendar date could not be calculated.";
        return;
    }

    let startingDay = firstDay.getUTCDay();

    if (settings.weekStart === "monday") {
        startingDay = (startingDay + 6) % 7;
    }

    const totalDays = getMonthLength(
        currentYear,
        currentMonth
    );

    /* EMPTY CELLS */

    for (let i = 0; i < startingDay; i++) {
        const empty = document.createElement("div");

        empty.className = "empty-day";

        calendarDays.appendChild(empty);
    }

    /* DATE CELLS */

    for (let day = 1; day <= totalDays; day++) {
        const cell = document.createElement("div");

        cell.className = "calendar-day";
        cell.textContent = day;

        const holiday = holidays.find(item =>
            item.month === currentMonth &&
            item.day === day
        );

        if (holiday && settings.showHolidays) {
            cell.classList.add("holiday-cell");
            cell.textContent = `${day} ★`;
            cell.title = holiday.name;
        }

        if (
            currentYear === today.year &&
            currentMonth === today.month &&
            day === today.day
        ) {
            cell.classList.add("today-cell");
        }

        cell.addEventListener("click", () => {
            showDateInformation(day, holiday);
        });

        calendarDays.appendChild(cell);
    }
}

/* SHOW DATE INFORMATION */

function showDateInformation(day, holiday) {
    const popup = document.getElementById("saintPopup");

    document.getElementById("popupTitle").textContent =
        `${day} ${monthNames[currentMonth - 1]} ${currentYear}`;

    let message = "";

    if (settings.showSaints) {
        message += "Saint information: " +
            (monthlySaints[day] || "No information available.");
    }

    if (holiday && settings.showHolidays) {
        if (message) {
            message += "\n\n";
        }

        message += "Holiday: " + holiday.name;
    }

    if (!message) {
        message = "No additional information available.";
    }

    document.getElementById("popupText").textContent = message;

    popup.hidden = false;
}

/* CLOSE POPUP */

document.getElementById("closePopup").addEventListener("click", () => {
    document.getElementById("saintPopup").hidden = true;
});

document.getElementById("saintPopup").addEventListener("click", event => {
    if (event.target.id === "saintPopup") {
        event.currentTarget.hidden = true;
    }
});

/* PREVIOUS MONTH */

document.getElementById("prevMonth").addEventListener("click", () => {
    currentMonth--;

    if (currentMonth < 1) {
        currentMonth = 13;
        currentYear--;
    }

    renderCalendar();
});

/* NEXT MONTH */

document.getElementById("nextMonth").addEventListener("click", () => {
    currentMonth++;

    if (currentMonth > 13) {
        currentMonth = 1;
        currentYear++;
    }

    renderCalendar();
});

/* SELECT MONTH */

monthSelect.addEventListener("change", () => {
    currentMonth = Number(monthSelect.value);

    renderCalendar();
});

/* SELECT YEAR */

yearSelect.addEventListener("change", () => {
    currentYear = Number(yearSelect.value);

    renderCalendar();
});

/* GO TO TODAY */

document.getElementById("todayButton").addEventListener("click", () => {
    today = getTodayEthiopianDate();

    currentYear = today.year;
    currentMonth = today.month;

    renderCalendar();
    showToday();
});

/* SHOW TODAY */

function showToday() {
    today = getTodayEthiopianDate();

    document.getElementById("todayDate").textContent =
        `${today.day} ${monthNames[today.month - 1]} ${today.year}`;

    document.getElementById("gregorianToday").textContent =
        new Date().toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

/* DATE CONVERTER */

document.getElementById("convertButton").addEventListener("click", () => {
    const input = document.getElementById("gregorianDate").value;

    const result = document.getElementById("conversionResult");

    if (!input) {
        result.textContent = "Please select a Gregorian date.";
        return;
    }

    const [year, month, day] = input.split("-").map(Number);

    const gregorianDate = new Date(Date.UTC(
        year,
        month - 1,
        day,
        12
    ));

    const ethiopian = getEthiopianDate(gregorianDate);

    result.textContent =
        `Ethiopian Date: ${ethiopian.day} ` +
        `${monthNames[ethiopian.month - 1]} ${ethiopian.year}`;
});

/* DISPLAY HOLIDAYS */

function showHolidays() {
    const list = document.getElementById("holidayList");

    list.innerHTML = "";

    holidays.forEach(holiday => {
        const item = document.createElement("li");

        item.textContent =
            `${holiday.name} — ${holiday.day} ` +
            `${monthNames[holiday.month - 1]}`;

        list.appendChild(item);
    });
}

/* NAVIGATION */

const pages = {
    home: document.getElementById("homePage"),
    settings: document.getElementById("settingsPage"),
    about: document.getElementById("aboutPage")
};

const navigationButtons = {
    home: document.getElementById("homeNav"),
    calendar: document.getElementById("calendarNav"),
    settings: document.getElementById("settingsNav"),
    about: document.getElementById("aboutNav")
};

function showPage(page) {
    pages.home.hidden = page !== "home";
    pages.settings.hidden = page !== "settings";
    pages.about.hidden = page !== "about";

    Object.values(navigationButtons).forEach(button => {
        button.classList.remove("active");
    });

    navigationButtons[page].classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

navigationButtons.home.addEventListener("click", () => {
    showPage("home");
});

navigationButtons.calendar.addEventListener("click", () => {
    showPage("home");

    setTimeout(() => {
        document.getElementById("calendarSection").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 100);
});

navigationButtons.settings.addEventListener("click", () => {
    showPage("settings");
});

navigationButtons.about.addEventListener("click", () => {
    showPage("about");
});

/* APPLY SETTINGS */

function applySettings() {
    document.body.classList.remove(
        "theme-green",
        "theme-light",
        "theme-dark",
        "theme-gold",
        "font-small",
        "font-medium",
        "font-large"
    );

    document.body.classList.add("theme-" + settings.theme);
    document.body.classList.add("font-" + settings.font);

    document.getElementById("siteHeading").textContent =
        settings.siteTitle;

    document.title = settings.siteTitle;

    document.getElementById("themeSelect").value =
        settings.theme;

    document.getElementById("fontSelect").value =
        settings.font;

    document.getElementById("weekStart").value =
        settings.weekStart;

    document.getElementById("showHolidays").checked =
        settings.showHolidays;

    document.getElementById("showSaints").checked =
        settings.showSaints;

    document.getElementById("siteTitle").value =
        settings.siteTitle;

    document.getElementById("holidaySection").hidden =
        !settings.showHolidays;

    renderWeekdays();
    renderCalendar();
}

/* SAVE SETTINGS */

document.getElementById("saveSettings").addEventListener("click", () => {
    settings.theme =
        document.getElementById("themeSelect").value;

    settings.font =
        document.getElementById("fontSelect").value;

    settings.weekStart =
        document.getElementById("weekStart").value;

    settings.showHolidays =
        document.getElementById("showHolidays").checked;

    settings.showSaints =
        document.getElementById("showSaints").checked;

    settings.siteTitle =
        document.getElementById("siteTitle").value.trim() ||
        "Ethiopian Calendar";

    try {
        localStorage.setItem(
            "calendarSettings",
            JSON.stringify(settings)
        );

        applySettings();

        document.getElementById("settingsMessage").textContent =
            "Settings saved successfully!";
    } catch (error) {
        document.getElementById("settingsMessage").textContent =
            "Could not save settings in this browser.";
    }
});

/* RESET SETTINGS */

document.getElementById("resetSettings").addEventListener("click", () => {
    settings = { ...defaultSettings };

    try {
        localStorage.removeItem("calendarSettings");
    } catch (error) {
        console.log("Could not clear saved settings.");
    }

    applySettings();

    document.getElementById("settingsMessage").textContent =
        "Settings restored to default.";
});

/* LOAD SAVED SETTINGS */

function loadSettings() {
    try {
        const saved = localStorage.getItem("calendarSettings");

        if (saved) {
            const loaded = JSON.parse(saved);

            settings = {
                ...defaultSettings,
                ...loaded
            };
        }
    } catch (error) {
        settings = { ...defaultSettings };
    }
}

/* INITIALIZE WEBSITE */

function initializeWebsite() {
    populateMonthSelect();
    populateYearSelect();

    loadSettings();

    showToday();
    showHolidays();

    applySettings();
}

initializeWebsite();