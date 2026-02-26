import { auth } from "./firebase.js";
import { $ } from "./utils.js";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const msg = $("msg");

function setMsg(text, isErr=false){
  msg.classList.toggle("err", !!isErr);
  msg.textContent = text || "";
}

function getRoleByUid(uid) {
  const map = (window.ORDERED_CONFIG && window.ORDERED_CONFIG.roleUids) || {};
  if (uid === map.admin) return "admin";
  if (uid === map.sales) return "sales";
  if (uid === map.warehouse) return "warehouse";
  return null;
}

function go(role){
  if(role==="admin") location.href="admin.html";
  else if(role==="sales") location.href="sales.html";
  else if(role==="warehouse") location.href="warehouse.html";
  else location.href="index.html";
}

$("btnLogin").onclick = async ()=>{
  setMsg("");
  const email = $("email").value.trim();
  const pass  = $("pass").value;
  try{
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    const role = getRoleByUid(cred.user.uid);
    if(!role){
      await signOut(auth);
      setMsg("هذا الحساب غير مخوّل للدخول على النظام.", true);
      return;
    }
    go(role);
  }catch(e){
    setMsg(e?.message || "Login failed", true);
  }
};

onAuthStateChanged(auth,(u)=>{
  if(!u) return;
  const role = getRoleByUid(u.uid);
  if(role) go(role);
});
