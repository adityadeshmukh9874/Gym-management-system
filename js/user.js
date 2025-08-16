import { db } from './firebase-config.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { logAction } from './logger.js';

window.searchMember = async function () {
  const email = document.getElementById("searchEmail").value;
  const resultDiv = document.getElementById("searchResult");
  resultDiv.innerHTML = "";

  try {
    const docRef = doc(db, "members", email);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      resultDiv.innerHTML = `
        <p>Name: ${data.name}</p>
        <p>Email: ${data.email}</p>
        <p>Joined: ${new Date(data.joined).toLocaleDateString()}</p>
      `;
      logAction("Searched member", email);
    } else {
      resultDiv.innerHTML = "<p>No member found.</p>";
    }
  } catch (error) {
    resultDiv.innerHTML = "<p>Error fetching member data.</p>";
  }
};