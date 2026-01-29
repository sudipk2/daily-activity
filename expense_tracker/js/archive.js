const dailyBox = document.getElementById("dailyDataBox");
const weeklyBox = document.getElementById("weeklyDataBox");

/* ---------- SHOW DAILY DATA (ALWAYS) ---------- */
dailyBox.innerHTML = "";

if (dailyData.length === 0) {
    dailyBox.innerText = "No daily data saved yet.";
} else {
    dailyData.forEach((d, i) => {
        const div = document.createElement("div");
        div.style.marginBottom = "10px";

        div.innerHTML = `
          <strong>Day ${i + 1}</strong><br>
          Money: ₹${d.money}<br>
          Study: ${d.study} hrs<br>
          Gym: ${d.gym}<br>
          Steps: ${d.steps}<br>
          Exercises: ${d.exercises?.map(e => e.name).join(", ") || "None"}
          <hr>
        `;

        dailyBox.appendChild(div);
    });
}

/* ---------- SHOW WEEKLY DATA (AFTER 7 DAYS) ---------- */
weeklyBox.innerHTML = "";

if (weeklyData.length === 0) {
    weeklyBox.innerText = "Weekly data will appear after 7 days.";
} else {
    weeklyData.forEach(w => {
        const div = document.createElement("div");
        div.style.marginBottom = "15px";

        div.innerHTML = `
          <strong>Week ${w.id}</strong><br>
          ${w.startDate} → ${w.endDate}<br>
          Money: ₹${w.money}<br>
          Study: ${w.study} hrs<br>
          Gym: ${w.gym}<br>
          Steps: ${w.steps}
          <hr>
        `;

        weeklyBox.appendChild(div);
    });
}
