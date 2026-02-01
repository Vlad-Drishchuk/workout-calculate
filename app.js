import { auth, db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

let chart;

logout.onclick = () => signOut(auth);

auth.onAuthStateChanged(async user => {
  if (!user) {
    location.href = "index.html";
    return;
  }

  await setDoc(
    doc(db, "users", user.uid),
    { email: user.email, createdAt: Date.now() },
    { merge: true }
  );

  loadExercises();
});

async function loadExercises() {
  const uid = auth.currentUser.uid;

  const snap = await getDocs(
    collection(db, "users", uid, "exercises")
  );

  exerciseSelect.innerHTML = "";

  snap.forEach(d => {
    const opt = document.createElement("option");
    opt.value = d.id;
    opt.textContent = d.data().name;
    exerciseSelect.appendChild(opt);
  });

  if (exerciseSelect.value) loadChart();
}

window.addExercise = async () => {
  const uid = auth.currentUser.uid;

  await addDoc(
    collection(db, "users", uid, "exercises"),
    { name: exerciseName.value }
  );

  exerciseName.value = "";
  loadExercises();
};

window.addWorkout = async () => {
  const uid = auth.currentUser.uid;

  await addDoc(
    collection(db, "users", uid, "workouts"),
    {
      exerciseId: exerciseSelect.value,
      date: date.value,
      sets: Number(sets.value)
    }
  );

  loadChart();
};

async function loadChart() {
  const uid = auth.currentUser.uid;

  const q = query(
    collection(db, "users", uid, "workouts"),
    where("exerciseId", "==", exerciseSelect.value),
    orderBy("date")
  );

  const snap = await getDocs(q);

  const labels = [];
  const values = [];

  snap.forEach(d => {
    labels.push(d.data().date);
    values.push(d.data().sets);
  });

  if (chart) chart.destroy();

  chart = new Chart(chartCanvas, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Підходи",
        data: values,
        tension: 0.3
      }]
    }
  });
}
