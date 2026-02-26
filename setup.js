import { app } from "./firebase.js";

const $ = (id)=>document.getElementById(id);

function open(url){ window.open(url, "_blank"); }

$("btnOpenAuthDomains").onclick = ()=> open("https://console.firebase.google.com/");
$("btnOpenSignIn").onclick = ()=> open("https://console.firebase.google.com/");
$("btnOpenFirestore").onclick = ()=> open("https://console.firebase.google.com/");

$("btnDiag").onclick = ()=>{
  const info = {
    now: new Date().toISOString(),
    origin: location.origin,
    host: location.host,
    href: location.href,
    userAgent: navigator.userAgent,
    firebaseAppName: app?.name || null,
  };
  $("diag").textContent = JSON.stringify(info, null, 2);
};
