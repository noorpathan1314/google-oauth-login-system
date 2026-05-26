const sid = new URLSearchParams(location.search).get('sid');
const baseURL = 'http://localhost:4000';

if (sid) {
  fetch(`${baseURL}/session-cookie?sid=${sid}`, { credentials: 'include' })
    .then(res => {
      if (res.ok) {
        document.body.innerHTML = '<h2>Login successful! You can close this window.</h2>';
      } else {
        document.body.innerHTML = '<h2>Login failed. Please try again.</h2>';
      }
    })
    .catch(err => {
      document.body.innerHTML = '<h2>Error occurred. Please try again.</h2>';
    });
} else {
  document.body.innerHTML = '<h2>No session ID received.</h2>';
}