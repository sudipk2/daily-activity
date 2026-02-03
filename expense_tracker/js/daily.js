const exerciseMap = {
  chest: ["Bench Press", "Incline Press", "Chest Fly"],
  back: ["Pull Up", "Deadlift", "Lat Pulldown"],
  legs: ["Squat", "Leg Press", "Lunges"],
  shoulders: ["Shoulder Press", "Lateral Raise"],
  arms: ["Bicep Curl", "Tricep Pushdown"],
  core: ["Plank", "Crunches", "Leg Raise"]
};

function loadExercises() {
  const bodyPart = bodyPartSelect.value;
  exercise.innerHTML = "";

  if (!exerciseMap[bodyPart]) return;

  // --- Select All option ---
  const allOpt = document.createElement("option");
  allOpt.value = "__ALL__";
  allOpt.textContent = "Select All Exercises";
  exercise.appendChild(allOpt);

  exerciseMap[bodyPart].forEach(ex => {
    const opt = document.createElement("option");
    opt.value = ex;
    opt.textContent = ex;
    exercise.appendChild(opt);
  });
}

function addSelectedExercises() {
  const selected = [...exercise.selectedOptions].map(o => o.value);

  if (selected.length === 0) {
    alert("Select at least one exercise");
    return;
  }

  let toAdd = selected.includes("__ALL__")
    ? exerciseMap[bodyPartSelect.value]
    : selected;

  toAdd.forEach(ex => {
    exercises.push({
      ex,
      s: sets.value,
      r: reps.value,
      w: weight.value
    });

    const li = document.createElement("li");
    li.textContent = `${ex} — ${sets.value}×${reps.value} @ ${weight.value || 0}kg`;
    exerciseList.appendChild(li);
  });

  sets.value = reps.value = weight.value = "";
}


function addExercise() {
  const ex = exercise.value;
  const s = sets.value;
  const r = reps.value;
  const w = weight.value;

  if (!ex || !s || !r) {
    alert("Fill exercise, sets, reps");
    return;
  }

  exercises.push({ ex, s, r, w });

  const li = document.createElement("li");
  li.textContent = `${ex} — ${s} sets × ${r} reps @ ${w || 0}kg`;
  exerciseList.appendChild(li);

  sets.value = reps.value = weight.value = "";
}

function saveDay() {
  const dayData = {
    study: study.value,
    screen: screen.value,
    movies: movies.value,
    outdoor: outdoor.value,
    steps: steps.value,
    exercises
  };

  localStorage.setItem("daily_" + Date.now(), JSON.stringify(dayData));
  alert("Daily activity saved!");
  location.reload();
}
