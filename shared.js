// shared.js
function updateUserNav() {
  const nav = document.getElementById('userNav');
  const user = JSON.parse(localStorage.getItem('user'));
  if (user) {
    nav.innerHTML = `<span class="welcome">مرحباً ${user.name}</span><button onclick="logout()" class="btn">تسجيل الخروج</button>`;
  } else {
    nav.innerHTML = `<a href="login.html" class="btn">تسجيل الدخول</a><a href="register.html" class="btn">إنشاء حساب</a>`;
  }
}

function logout() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
  alert('تم تسجيل الخروج');
  location.reload();
}