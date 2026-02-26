// Ordered Pro - Runtime Config (GitHub Pages Ready)
// يمكنك تعديل القيم هنا بدون لمس باقي الأكواد.

window.ORDERED_CONFIG = window.ORDERED_CONFIG || {};
window.ORDERED_CONFIG.onesignalAppId = "os_v2_app_mchq7hlfj5fvlfdmdagxtsj2hdprnd4rpgyepd53uzu4uvdc4cneyelwn7ohhx3ru4lx73acoc7fgmm7r5ye4ylemloxmsftc3cycyq";
window.ORDERED_CONFIG.workerUrl = "https://ordered-notify.moaeydsede98.workers.dev";

// توافق للخلفية (بعض الملفات كانت تستخدم APP_CONFIG)
window.APP_CONFIG = window.APP_CONFIG || {};
window.APP_CONFIG.onesignalAppId = window.ORDERED_CONFIG.onesignalAppId;
window.APP_CONFIG.workerUrl = window.ORDERED_CONFIG.workerUrl;

// Role UIDs (for UID-based routing/guards)
window.ORDERED_CONFIG.roleUids = {
  admin: "wvqlMTH2unQuDzPqPzZI59Cxp1n2",
  sales: "wW7OMiOGCUSjT3z8pABqZd03zHT2",
  warehouse: "oW6Bg8geHAN2j4kwmyJssw3bIat1"
};
