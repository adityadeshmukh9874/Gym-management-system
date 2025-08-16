import { auth, db } from './firebase-config.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { logAction } from './logger.js';

onAuthStateChanged(auth, async (user) => {
  if (user) {
    const email = user.email;
    logAction("Member logged in", email);
    loadBills(email);
    loadNotifications();
    loadSupplements();
    loadDietDetails(); // ✅ Final module call
  } else {
    alert("Not logged in");
    window.location.href = "login.html";
  }
});

async function loadBills(email) {
  const billList = document.getElementById("billList");
  billList.innerHTML = "";

  const q = query(collection(db, "bills"), where("email", "==", email));
  const querySnapshot = await getDocs(q);

  querySnapshot.forEach((doc) => {
    const data = doc.data();
    const li = document.createElement("li");
    li.textContent = `Amount: ₹${data.amount} | Date: ${new Date(data.date).toLocaleDateString()}`;
    billList.appendChild(li);
  });
}

async function loadNotifications() {
  const notificationList = document.getElementById("notificationList");
  notificationList.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "notifications"));
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    const li = document.createElement("li");
    li.textContent = `${data.message} (${new Date(data.date).toLocaleDateString()})`;
    notificationList.appendChild(li);
  });
}

async function loadSupplements() {
  const supplementList = document.getElementById("supplementList");
  supplementList.innerHTML = "";

  const snapshot = await getDocs(collection(db, "supplements"));
  snapshot.forEach(doc => {
    const data = doc.data();
    const li = document.createElement("li");
    li.textContent = `${data.name} - ₹${data.price}`;
    supplementList.appendChild(li);
  });
}

async function loadDietDetails() {
  const dietList = document.getElementById("dietList");
  dietList.innerHTML = "";

  const snapshot = await getDocs(collection(db, "dietDetails"));
  snapshot.forEach(doc => {
    const data = doc.data();
    const li = document.createElement("li");
    li.textContent = `${data.day}: ${data.breakfast}, ${data.lunch}, ${data.dinner}`;
    dietList.appendChild(li);
  });
}