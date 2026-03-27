const TOAST_CONFIG = {
  success: {
    icon: "✓",
    title: "Thành công!",
    message: "Hành động đã được thực hiện thành công.",
    duration: 4000,
  },
  error: {
    icon: "✕",
    title: "Xảy ra lỗi!",
    message: "Không thể kết nối. Vui lòng thử lại.",
    duration: 5000,
  },
  info: {
    icon: "ℹ",
    title: "Thông tin",
    message: "Có cập nhật mới đang chờ bạn.",
    duration: 4000,
  },
  warning: {
    icon: "⚠",
    title: "Cảnh báo",
    message: "Mạng đang chậm, thao tác có thể bị trễ.",
    duration: 4500,
  },
};

const MAX_TOAST = 3;
let toastCount = 0;
function showToast(type) {
  if (toastCount >= MAX_TOAST) return;

  const config = TOAST_CONFIG[type];
  toastCount++;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  toast.innerHTML = `
        <div class="toast-stripe"></div>
        <div class="toast-icon">${config.icon}</div>
        <div class="toast-body">
          <div class="toast-title">${config.title}</div>
          <div class="toast-msg">${config.message}</div>
        </div>
        <button class="toast-close" onclick="closeToast(this.parentElement)">×</button>
        <div class="toast-progress" style="animation-duration: ${config.duration}ms"></div>
      `;

  document.getElementById("toast-container").appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 10);

  setTimeout(() => closeToast(toast), config.duration);
}

function closeToast(toast) {
  if (!toast || !toast.parentElement) return;
  toast.classList.remove("show");
  setTimeout(() => {
    toast.remove();
    toastCount--;
  }, 300);
}
