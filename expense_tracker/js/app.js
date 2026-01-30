
// ---------- USER SESSION ----------
const currentUser = localStorage.getItem("loggedInUser");

if (!currentUser) {
    window.location.href = "login.html";
}

// ---------- USER-SCOPED STORAGE KEYS ----------
const DAILY_KEY = `user_${currentUser}_dailyData`;
const WEEKLY_KEY = `user_${currentUser}_weeklyData`;
const PROFILE_KEY = `user_${currentUser}_profile`;

// ---------- LOAD USER DATA ----------
let dailyData = JSON.parse(localStorage.getItem(DAILY_KEY)) || [];
let weeklyData = JSON.parse(localStorage.getItem(WEEKLY_KEY)) || [];
if (!document.getElementById("archive")) {
   // not on archive page → do nothing
   return;
}

// ---------- GYM EXERCISE MAP ----------
const gymExercises = {
  Chest: ["Bench Press", "Incline Press", "Chest Fly", "Push Ups"],
  Back: ["Pull Up", "Lat Pulldown", "Deadlift", "Seated Row"],
  Legs: ["Squat", "Leg Press", "Lunges", "Leg Curl"],
  Shoulders: ["Shoulder Press", "Lateral Raise", "Front Raise"],
  Arms: ["Bicep Curl", "Hammer Curl", "Tricep Pushdown"]
};


// ---------- DAILY SAVE ----------
function saveDaily(data) {
    dailyData.push({
        money: data.money || 0,
        study: data.study || 0,
        gym: data.gym || 0,
        steps: data.steps || 0,
        exercises: data.exercises || []
    });

   localStorage.setItem(DAILY_KEY, JSON.stringify(dailyData));


    if (dailyData.length === 7) {
        archiveWeek();
    }
}


function archiveWeek() {
    const week = {
        id: weeklyData.length + 1,
        startDate: new Date(Date.now() - 6 * 86400000).toDateString(),
        endDate: new Date().toDateString(),
        money: dailyData.reduce((s,d)=>s+d.money,0),
        study: dailyData.reduce((s,d)=>s+d.study,0),
        gym: dailyData.reduce((s,d)=>s+d.gym,0),
        steps: dailyData.reduce((s,d)=>s+d.steps,0)
    };

    weeklyData.push(week);
    localStorage.setItem(weeklyData, JSON.stringify(weeklyData));


    dailyData = [];
    localStorage.setItem("dailyData", JSON.stringify(dailyData));
}



    alert("Week archived & locked.");



// ---------- WEEKLY SUMMARY ----------
function getCurrentWeekSummary() {
    let sum = { money:0, study:0, workout:0, steps:0 };

    dailyData.forEach(d => {
        sum.money += d.money;
        sum.study += d.study;
        sum.workout += d.workout;
        sum.steps += d.steps;
    });

    return sum;
}

// ---------- BAR + PIE CHART ----------
function drawCharts() {
    const canvas = document.getElementById("chart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0,0,canvas.width,canvas.height);

    if (weeklyData.length < 2) {
        ctx.fillText("Need at least 2 weeks data", 150, 150);
        return;
    }

    const w1 = weeklyData[weeklyData.length-2].money;
    const w2 = weeklyData[weeklyData.length-1].money;

    // BAR
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(120, 300 - w1/10, 60, w1/10);
    ctx.fillRect(260, 300 - w2/10, 60, w2/10);

    ctx.fillStyle = "#000";
    ctx.fillText("Week 1", 130, 320);
    ctx.fillText("Week 2", 270, 320);

    // PIE
    const total = w1 + w2;
    const angle = (w1 / total) * Math.PI * 2;

    ctx.beginPath();
    ctx.moveTo(450, 150);
    ctx.fillStyle = "#2563eb";
    ctx.arc(450,150,80,0,angle);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(450, 150);
    ctx.fillStyle = "#e74c3c";
    ctx.arc(450,150,80,angle,Math.PI*2);
    ctx.fill();
}
