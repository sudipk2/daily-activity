function renderExercises() {
    const muscle = document.getElementById("muscle").value;
    const table = document.getElementById("exerciseTable");
    const tbody = table.querySelector("tbody");

    tbody.innerHTML = "";

    if (!muscle) {
        table.style.display = "none";
        return;
    }

    table.style.display = "table";

    gymExercises[muscle].forEach(ex => {
        const row = document.createElement("tr");

        row.innerHTML = `
          <td>${ex}</td>
          <td>
            <input type="checkbox" onchange="toggleInputs(this)">
          </td>
          <td><input type="number" disabled></td>
          <td><input type="number" disabled></td>
        `;

        tbody.appendChild(row);
    });
}

function toggleInputs(checkbox) {
    const row = checkbox.closest("tr");
    const inputs = row.querySelectorAll("input[type=number]");

    inputs.forEach(i => i.disabled = !checkbox.checked);
}

function saveGymSession() {
    const rows = document.querySelectorAll("#exerciseTable tbody tr");
    let exercises = [];

    rows.forEach(row => {
        const checked = row.querySelector("input[type=checkbox]").checked;
        if (checked) {
            exercises.push({
                name: row.children[0].innerText,
                sets: +row.children[2].children[0].value,
                reps: +row.children[3].children[0].value
            });
        }
    });

    saveDaily({
        gym: exercises.length,
        exercises: exercises
    });

    alert("Gym session saved");
}
