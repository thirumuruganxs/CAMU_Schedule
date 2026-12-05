const subjects = {
    web: [
        "Fundamentals of Web Application Development",
        "19AI414",
        "Xavier Retin"
    ],

    fcc: [
        "Fundamentals of Cryptocurrency",
        "19CS547",
        "Sasikala G M"
    ],

    python: [
        "Python Programming",
        "19AI301",
        "Trainer 3"
    ],

    maths: [
        "Calculus and Matrix Algebra",
        "19MA201",
        "Sravya P R"
    ],

    mentor: [
        "Mentor Meet",
        "ECA-M",
        "Thamizharasi M"
    ],

    cds: [
        "Career Development Skills",
        "19EY708",
        "Sanaa Parween"
    ],

    de: [
        "Digital Electronics",
        "19EE404",
        "Ferminus Raj A"
    ],

    beee: [
        "Basic Electrical, Electronics and Measurement Engineering",
        "19EE305",
        "Muthuvel P"
    ],

    tamil: [
        "Heritage of Tamils",
        "22HS101",
        "Manimaran G"
    ]
};

const timings = [
    "8:00 AM - 9:00 AM",
    "9:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "1:00 PM - 2:00 PM",
    "2:00 PM - 3:00 PM",
    "3:00 PM - 4:00 PM",
    "4:00 PM - 5:00 PM"
];

const schedule = {
    monday: [
        "web", "web", null, null,
        null, null, null, null
    ],

    tuesday: [
        "fcc", "fcc", "python", "python",
        "maths", "maths", "web", "web"
    ],

    wednesday: [
        "maths", "maths", null, null,
        "mentor", "mentor", null, null
    ],

    thursday: [
        "web", "web", "python", "python",
        "cds", "cds", "de", "de"
    ],

    friday: [
        "fcc", "fcc", null, null,
        null, null, null, null
    ],

    saturday: [
        "python", "python", "beee", "beee",
        "de", "de", null, null
    ]
};

const daySelect = document.getElementById("daySelect");
const dailySchedule = document.getElementById("dailySchedule");

function displaySchedule(day) {

    dailySchedule.innerHTML = "";

    schedule[day].forEach((subject, index) => {

        if (subject !== null) {

            const details = subjects[subject];

            dailySchedule.innerHTML += `
                <tr>
                    <td>${timings[index]}</td>
                    <td class="fw-semibold">${details[0]}</td>
                    <td>${details[1]}</td>
                    <td>${details[2]}</td>
                </tr>
            `;
        }
    });

    if (day === "thursday") {

        dailySchedule.innerHTML += `
            <tr>
                <td>6:18 PM - 6:19 PM</td>
                <td class="fw-semibold">${subjects.tamil[0]}</td>
                <td>${subjects.tamil[1]}</td>
                <td>${subjects.tamil[2]}</td>
            </tr>
        `;
    }
}

daySelect.addEventListener("change", function () {
    displaySchedule(this.value);
});

displaySchedule("monday");