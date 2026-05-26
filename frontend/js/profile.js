const baseURL = 'http://localhost:4000';

async function loadProfile() {
  try {
    const res = await fetch(`${baseURL}/profile`, { credentials: 'include' });
    if (res.status === 401) {
      window.location.href = '/login.html';
      return;
    }
    const user = await res.json();
    document.getElementById('userInfo').innerHTML = `
      <img src="${user.picture}" alt="Profile Picture" />
      <p><strong>Name:</strong> ${user.name}</p>
      <p><strong>Email:</strong> ${user.email}</p>
    `;
  } catch (err) {
    window.location.href = '/login.html';
  }
}

async function logout() {
  await fetch(`${baseURL}/logout`, { method: 'POST', credentials: 'include' });
  window.location.href = '/login.html';
}

document.getElementById('logoutBtn').addEventListener('click', logout);
loadProfile();