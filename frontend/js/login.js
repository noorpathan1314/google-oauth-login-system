document.getElementById('loginBtn').addEventListener('click', () => {
  window.open('http://localhost:4000/auth/google', 'auth-popup', 'width=500,height=600');
});

// Poll every second to check if user is logged in (cookie set)
let interval = setInterval(async () => {
  try {
    const res = await fetch('http://localhost:4000/profile', { credentials: 'include' });
    if (res.status === 200) {
      clearInterval(interval);
      window.location.href = '/profile.html';
    }
  } catch (err) {}
}, 1000);