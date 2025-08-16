import { logAction } from './logger.js';
logAction("Added new member", "admin@example.com");
import { db } from './firebase-config.js';
import { collection, addDoc, setDoc, doc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { logAction } from './logger.js';

// Add Member
window.addMember = async function () {
  const name = document.getElementById("memberName").value;
  const email = document.getElementById("memberEmail").value;

  try {
    await setDoc(doc(db, "members", email), {
      name: name,
      email: email,
      joined: new Date().toISOString()
    });
    logAction("Added member", email);
    alert("Member added successfully");
  } catch (error) {
    alert("Error adding member: " + error.message);
  }
};

// Create Bill
window.createBill = async function () {
  const email = document.getElementById("billEmail").value;
  const amount = document.getElementById("billAmount").value;

  try {
    await addDoc(collection(db, "bills"), {
      email: email,
      amount: amount,
      date: new Date().toISOString()
    });
    logAction("Created bill", email);
    alert("Bill created successfully");
  } catch (error) {
    alert("Error creating bill: " + error.message);
  }
};

// Send Notification
window.sendNotification = async function () {
  const message = document.getElementById("notificationText").value;

  try {
    await addDoc(collection(db, "notifications"), {
      message: message,
      date: new Date().toISOString()
    });
    logAction("Sent notification", "admin");
    alert("Notification sent");
  } catch (error) {
    alert("Error sending notification: " + error.message);
  }
};

import { getDocs, collection } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Export Members CSV
window.exportMembers = async function () {
  const snapshot = await getDocs(collection(db, "members"));
  let csv = "Name,Email,Joined\n";

  snapshot.forEach(doc => {
    const data = doc.data();
    csv += `${data.name},${data.email},${data.joined}\n`;
  });

  downloadCSV(csv, "members_report.csv");
};

// Export Bills CSV
window.exportBills = async function () {
  const snapshot = await getDocs(collection(db, "bills"));
  let csv = "Email,Amount,Date\n";

  snapshot.forEach(doc => {
    const data = doc.data();
    csv += `${data.email},${data.amount},${data.date}\n`;
  });

  downloadCSV(csv, "bills_report.csv");
};

// Utility to download CSV
function downloadCSV(content, filename) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Add Supplement Item
window.addSupplement = async function () {
  const name = document.getElementById("supplementName").value;
  const price = document.getElementById("supplementPrice").value;

  try {
    await addDoc(collection(db, "supplements"), {
      name: name,
      price: price,
      addedOn: new Date().toISOString()
    });
    logAction("Added supplement", name);
    alert("Supplement added successfully");
  } catch (error) {
    alert("Error adding supplement: " + error.message);
  }
};