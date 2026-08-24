/* =========================================================
   HABITFLOW - SCRIPT
========================================================= */


/* =========================================================
   1. ELEMENTS
========================================================= */

const dashboardSection =
    document.getElementById("dashboardSection");

const habitsSection =
    document.getElementById("habitsSection");

const dashboardNav =
    document.getElementById("dashboardNav");

const habitsNav =
    document.getElementById("habitsNav");


/* =========================================================
   2. DASHBOARD / HABITS NAVIGATION
========================================================= */

function showDashboard() {

    if (dashboardSection) {
        dashboardSection.style.display = "block";
    }

    if (habitsSection) {
        habitsSection.style.display = "none";
    }

    setActiveNavigation(dashboardNav);
}


function showHabits() {

    if (dashboardSection) {
        dashboardSection.style.display = "none";
    }

    if (habitsSection) {
        habitsSection.style.display = "block";
    }

    setActiveNavigation(habitsNav);
}


function setActiveNavigation(activeItem) {

    document
        .querySelectorAll(".nav-item")
        .forEach(item => {

            item.classList.remove("active");

        });


    if (activeItem) {
        activeItem.classList.add("active");
    }

}


/* Dashboard button */

if (dashboardNav) {

    dashboardNav.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            showDashboard();

        }
    );

}


/* Habits button */

if (habitsNav) {

    habitsNav.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            showHabits();

        }
    );

}


/* =========================================================
   3. INITIAL PAGE
========================================================= */

showDashboard();


/* =========================================================
   4. CURRENT DATE
========================================================= */

function updateDate() {

    const dateElement =
        document.getElementById("currentDate");


    if (!dateElement) {
        return;
    }


    const today = new Date();


    const options = {

        weekday: "long",

        month: "long",

        day: "numeric",

        year: "numeric"

    };


    dateElement.textContent =
        today.toLocaleDateString(
            "en-US",
            options
        );

}


updateDate();


/* =========================================================
   5. WEEKLY CHART
========================================================= */

const chartCanvas =
    document.getElementById(
        "progressChart"
    );


if (chartCanvas && typeof Chart !== "undefined") {

    const ctx =
        chartCanvas.getContext("2d");


    new Chart(ctx, {

        type: "line",


        data: {

            labels: [
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun"
            ],


            datasets: [

                {

                    label: "Completed Habits",

                    data: [
                        5,
                        6,
                        6,
                        4,
                        7,
                        6,
                        3
                    ],

                    borderColor: "#16a34a",

                    backgroundColor:
                        "rgba(22, 163, 74, 0.08)",

                    borderWidth: 3,

                    tension: 0.4,

                    fill: true,

                    pointRadius: 4

                }

            ]

        },


        options: {

            responsive: true,

            maintainAspectRatio: false,


            plugins: {

                legend: {
                    display: false
                }

            },


            scales: {

                y: {

                    beginAtZero: true,

                    suggestedMax: 8,

                    ticks: {
                        stepSize: 2
                    }

                },

                x: {

                    grid: {
                        display: false
                    }

                }

            }

        }

    });

}


/* =========================================================
   6. COMPLETE / UNCOMPLETE HABITS
========================================================= */

function setupHabitButtons() {

    const buttons =
        document.querySelectorAll(
            ".check-button"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            function() {

                this.classList.toggle(
                    "completed"
                );


                if (
                    this.classList.contains(
                        "completed"
                    )
                ) {

                    this.innerHTML =
                        '<i class="fa-solid fa-check"></i>';

                }
                else {

                    this.innerHTML = "";

                }


                updateCompletedCount();

            }
        );

    });

}


setupHabitButtons();


/* =========================================================
   7. COMPLETED COUNT
========================================================= */

function updateCompletedCount() {

    const completed =
        document.querySelectorAll(
            ".habit-list .check-button.completed"
        ).length;


    const completedElement =
        document.getElementById(
            "completedToday"
        );


    if (completedElement) {

        completedElement.textContent =
            completed;

    }

}


updateCompletedCount();


/* =========================================================
   8. BOOTSTRAP MODAL
========================================================= */

const habitModalElement =
    document.getElementById(
        "habitModal"
    );


let habitModal = null;


if (
    habitModalElement &&
    typeof bootstrap !== "undefined"
) {

    habitModal =
        new bootstrap.Modal(
            habitModalElement
        );

}


/* =========================================================
   9. OPEN ADD HABIT MODAL
========================================================= */

const addHabitButton =
    document.getElementById(
        "addHabitButton"
    );


const pageAddHabitButton =
    document.getElementById(
        "pageAddHabitButton"
    );


if (addHabitButton) {

    addHabitButton.addEventListener(
        "click",
        function() {

            if (habitModal) {
                habitModal.show();
            }

        }
    );

}


if (pageAddHabitButton) {

    pageAddHabitButton.addEventListener(
        "click",
        function() {

            if (habitModal) {
                habitModal.show();
            }

        }
    );

}


/* =========================================================
   10. SAVE NEW HABIT
========================================================= */

const saveHabitButton =
    document.getElementById(
        "saveHabitButton"
    );


if (saveHabitButton) {

    saveHabitButton.addEventListener(
        "click",
        function() {

            const name =
                document.getElementById(
                    "habitName"
                ).value.trim();


            const category =
                document.getElementById(
                    "habitCategory"
                ).value;


            const goal =
                document.getElementById(
                    "habitGoal"
                ).value.trim();


            if (!name) {

                alert(
                    "Please enter a habit name."
                );

                return;

            }


            createHabit(
                name,
                category,
                goal
            );


            document.getElementById(
                "habitName"
            ).value = "";


            document.getElementById(
                "habitGoal"
            ).value = "";


            if (habitModal) {
                habitModal.hide();
            }

        }
    );

}


/* =========================================================
   11. CREATE HABIT
========================================================= */

function createHabit(
    name,
    category,
    goal
) {

    const habitList =
        document.querySelector(
            ".habit-list"
        );


    if (!habitList) {
        return;
    }


    const row =
        document.createElement(
            "div"
        );


    row.className =
        "habit-row";


    let categoryClass =
        category
            .toLowerCase()
            .replace(" ", "-");


    row.innerHTML = `

        <div class="habit-icon coding">
            ✓
        </div>


        <div class="habit-name">

            <strong>
                ${name}
            </strong>

            <span class="category ${categoryClass}">
                ${category}
            </span>

        </div>


        <button class="check-button">
        </button>


        <div class="progress-wrapper">

            <div class="progress-bar">

                <div
                    class="progress-fill green-fill"
                    style="width:0%"
                ></div>

            </div>

            <span>
                0%
            </span>

        </div>


        <button class="row-menu">

            <i class="fa-solid fa-ellipsis-vertical"></i>

        </button>

    `;


    habitList.appendChild(row);


    const button =
        row.querySelector(
            ".check-button"
        );


    button.addEventListener(
        "click",
        function() {

            this.classList.toggle(
                "completed"
            );


            const progress =
                row.querySelector(
                    ".progress-fill"
                );


            const percentage =
                row.querySelector(
                    ".progress-wrapper span"
                );


            if (
                this.classList.contains(
                    "completed"
                )
            ) {

                this.innerHTML =
                    '<i class="fa-solid fa-check"></i>';

                progress.style.width =
                    "100%";

                percentage.textContent =
                    "100%";

            }
            else {

                this.innerHTML = "";

                progress.style.width =
                    "0%";

                percentage.textContent =
                    "0%";

            }


            updateCompletedCount();

        }
    );


    updateTotalHabits();

}


/* =========================================================
   12. TOTAL HABITS
========================================================= */

function updateTotalHabits() {

    const total =
        document.querySelectorAll(
            ".habit-list .habit-row"
        ).length;


    const totalElement =
        document.getElementById(
            "totalHabits"
        );


    if (totalElement) {

        totalElement.textContent =
            total;

    }

}


updateTotalHabits();


/* =========================================================
   13. HABITS PAGE SEARCH
========================================================= */

const habitSearch =
    document.getElementById(
        "habitSearch"
    );


if (habitSearch) {

    habitSearch.addEventListener(
        "input",
        function() {

            const value =
                this.value
                    .toLowerCase()
                    .trim();


            const rows =
                document.querySelectorAll(
                    "#habitTableBody tr"
                );


            rows.forEach(row => {

                const text =
                    row.textContent
                        .toLowerCase();


                row.style.display =
                    text.includes(value)
                        ? ""
                        : "none";

            });

        }
    );

}


/* =========================================================
   14. CATEGORY FILTER
========================================================= */

const categoryFilter =
    document.getElementById(
        "categoryFilter"
    );


if (categoryFilter) {

    categoryFilter.addEventListener(
        "change",
        function() {

            const selected =
                this.value;


            const rows =
                document.querySelectorAll(
                    "#habitTableBody tr"
                );


            rows.forEach(row => {

                const category =
                    row.querySelector(
                        ".category"
                    );


                if (!category) {
                    return;
                }


                const categoryName =
                    category.textContent
                        .trim()
                        .toLowerCase();


                row.style.display =
                    selected === "all" ||
                    categoryName === selected
                        ? ""
                        : "none";

            });

        }
    );

}


/* =========================================================
   15. STATUS FILTER
========================================================= */

const statusFilter =
    document.getElementById(
        "statusFilter"
    );


if (statusFilter) {

    statusFilter.addEventListener(
        "change",
        function() {

            const selected =
                this.value;


            const rows =
                document.querySelectorAll(
                    "#habitTableBody tr"
                );


            rows.forEach(row => {

                const status =
                    row.querySelector(
                        ".status"
                    );


                if (!status) {
                    return;
                }


                const completed =
                    status.classList.contains(
                        "completed-status"
                    );


                if (selected === "all") {

                    row.style.display = "";

                }
                else if (
                    selected === "completed"
                ) {

                    row.style.display =
                        completed
                            ? ""
                            : "none";

                }
                else {

                    row.style.display =
                        completed
                            ? "none"
                            : "";

                }

            });

        }
    );

}


/* =========================================================
   16. DELETE HABIT FROM TABLE
========================================================= */

document.addEventListener(
    "click",
    function(event) {

        const deleteButton =
            event.target.closest(
                ".action-button.delete"
            );


        if (!deleteButton) {
            return;
        }


        const row =
            deleteButton.closest("tr");


        if (!row) {
            return;
        }


        const habitName =
            row.querySelector(
                ".table-habit strong"
            );


        const confirmed =
            confirm(
                `Delete "${habitName.textContent}"?`
            );


        if (confirmed) {

            row.remove();

            updateHabitTableCount();

        }

    }
);


/* =========================================================
   17. HABIT TABLE COUNT
========================================================= */

function updateHabitTableCount() {

    const rows =
        document.querySelectorAll(
            "#habitTableBody tr"
        );


    const count =
        document.getElementById(
            "habitCount"
        );


    if (count) {

        count.textContent =
            `${rows.length} habits`;

    }

}


updateHabitTableCount();


/* =========================================================
   18. DARK MODE
========================================================= */

const themeButton =
    document.getElementById(
        "themeButton"
    );


if (themeButton) {

    themeButton.addEventListener(
        "click",
        function() {

            document.body.classList.toggle(
                "dark-mode"
            );

        }
    );

}


/* =========================================================
   19. SEARCH DASHBOARD HABITS
========================================================= */

const dashboardSearch =
    document.querySelector(
        ".search-box input"
    );


if (dashboardSearch) {

    dashboardSearch.addEventListener(
        "input",
        function() {

            const value =
                this.value
                    .toLowerCase()
                    .trim();


            const habits =
                document.querySelectorAll(
                    ".habit-list .habit-row"
                );


            habits.forEach(habit => {

                const name =
                    habit
                        .querySelector(
                            ".habit-name strong"
                        )
                        ?.textContent
                        .toLowerCase();


                if (!name) {
                    return;
                }


                habit.style.display =
                    name.includes(value)
                        ? "grid"
                        : "none";

            });

        }
    );

}