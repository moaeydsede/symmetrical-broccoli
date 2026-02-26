import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

function getRoleByUid(uid) {
  const map = (window.ORDERED_CONFIG && window.ORDERED_CONFIG.roleUids) || {};
  if (uid === map.admin) return "admin";
  if (uid === map.sales) return "sales";
  if (uid === map.warehouse) return "warehouse";
  return null;
}

export function setupLogout(btnId="btnLogout"){
  const b=document.getElementById(btnId);
  if(b) b.onclick=()=>signOut(auth);
}

export function requireRole(roles){
  return new Promise((resolve)=>{
    onAuthStateChanged(auth,(u)=>{
      if(!u){ location.href="index.html"; return; }
      const role = getRoleByUid(u.uid);
      if(!role || !roles.includes(role)){ location.href="index.html"; return; }
      resolve({ user:u, role, profile: { uid: u.uid, role, isActive: true } });
    });
  });
}
