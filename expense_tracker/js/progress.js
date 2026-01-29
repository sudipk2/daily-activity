const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

ctx.clearRect(0, 0, canvas.width, canvas.height);

if (weeklyData.length === 0) {
    ctx.fillText("No weekly data yet", 180, 150);
} else {
    const lastWeek = weeklyData[weeklyData.length - 1];

    const total =
        lastWeek.money +
        lastWeek.study +
        lastWeek.gym +
        lastWeek.steps;

    const values = [
        { label: "Money", value: lastWeek.money, color: "#2563eb" },
        { label: "Study", value: lastWeek.study, color: "#22c55e" },
        { label: "Gym", value: lastWeek.gym, color: "#ef4444" },
        { label: "Steps", value: lastWeek.steps, color: "#f59e0b" }
    ];

    let startAngle = 0;

    values.forEach(v => {
        const sliceAngle = (v.value / total) * Math.PI * 2;

        ctx.beginPath();
        ctx.moveTo(250, 150);
        ctx.fillStyle = v.color;
        ctx.arc(250, 150, 100, startAngle, startAngle + sliceAngle);
        ctx.fill();

        startAngle += sliceAngle;
    });
}
