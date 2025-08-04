// Firebase Config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "yourapp.firebaseapp.com",
  projectId: "yourapp",
  storageBucket: "yourapp.appspot.com",
  messagingSenderId: "XXXX",
  appId: "XXXX"
};
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

// Login
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  auth.signInWithEmailAndPassword(email, password)
    .then(() => window.location.href = "admin.html")
    .catch(e => alert("Login Failed: " + e.message));
}

// Upload Certificate
async function uploadCertificate() {
  const name = document.getElementById("studentName").value;
  const email = document.getElementById("studentEmail").value;
  const file = document.getElementById("certificateFile").files[0];
  if (!name || !email || !file) return alert("Fill all fields");

  const certId = Date.now().toString();
  const storageRef = storage.ref("certificates/" + certId + ".pdf");

  await storageRef.put(file);
  const url = await storageRef.getDownloadURL();

  const verifyURL = `https://yourdomain.com/verify.html?id=${certId}`;
  const qrCodeDataUrl = await QRCode.toDataURL(verifyURL);

  await db.collection("certificates").doc(certId).set({
    name, email, certURL: url, verifyURL, qrCode: qrCodeDataUrl
  });

  document.getElementById("result").innerHTML = `
    <p>Uploaded Successfully!</p>
    <img src="${qrCodeDataUrl}" width="150"/>
  `;
}
