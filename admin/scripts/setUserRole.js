const admin = require('firebase-admin');
admin.initializeApp();

const uid = '<USER_UID>'; // Replace with actual UID
const role = 'admin';     // 'trainer' or 'receptionist'

admin.auth().setCustomUserClaims(uid, { role })
  .then(() => console.log(`Role '${role}' set for user ${uid}`))
  .catch(err => console.error('Error setting role:', err));