const exerciseData = {
    Chest: ["Bench Press", "Push Ups", "Chest Fly"],
    Back: ["Pull Ups", "Deadlift", "Lat Pulldown"],
    Legs: ["Squats", "Lunges", "Leg Press"],
    Shoulders: ["Overhead Press", "Lateral Raise"],
    Arms: ["Bicep Curls", "Tricep Dips"]
};

function renderExercises() {
    const muscle = document.getElementById("muscle").value;
    const table = document.getElementById("exerciseTable");
    const tbody = table.querySelector("tbody");

    tbody.innerHTML = "";

    if (!muscle) {
        table.style.display = "none";
        return;
    }

    const exercises = exerciseData[muscle];

    exercises.forEach(ex => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${ex}</td>
            <td><input type="checkbox"></td>
            <td><input type="number" min="1" placeholder="Sets"></td>
            <td><input type="number" min="1" placeholder="Reps"></td>
        `;

        tbody.appendChild(row);
    });

    table.style.display = "table";
}

function saveGymSession() {
    const muscle = document.getElementById("muscle").value;
    const rows = document.querySelectorAll("#exerciseTable tbody tr");

    let session = [];

    rows.forEach(row => {
        const exercise = row.children[0].innerText;
        const done = row.children[1].querySelector("input").checked;
        const sets = row.children[2].querySelector("input").value;
        const reps = row.children[3].querySelector("input").value;

        if (done) {
            session.push({
                exercise,
                sets,
                reps
            });
        }
    });

    if (session.length === 0) {
        alert("No exercise marked as done");
        return;
    }

    localStorage.setItem("gym_" + new Date().toDateString(), JSON.stringify({
        muscle,
        session
    }));

    alert("Gym session saved successfully!");
}
