const usernameInput = document.getElementById('username');
const loginBtn = document.getElementById('loginBtn');
const loginResult = document.getElementById('loginResult');
const loadFeedBtn = document.getElementById('loadFeedBtn');
const feedList = document.getElementById('feed');

const baseHeaders = {
  'Content-Type': 'application/json',
  'x-mus-client-version': '6.1.3'
};

async function login() {
  loginResult.textContent = 'Bezig met inloggen...';

  try {
    const response = await fetch('/rest/passport/v2/login', {
      method: 'POST',
      headers: baseHeaders,
      body: JSON.stringify({ username: usernameInput.value })
    });

    const data = await response.json();
    const profile = data?.result?.userProfile;

    if (!profile) {
      loginResult.textContent = 'Login mislukt: ongeldig antwoord.';
      return;
    }

    loginResult.textContent = `Ingelogd als ${profile.userHandle} (${profile.countryCode})`;
  } catch (error) {
    loginResult.textContent = `Login fout: ${error.message}`;
  }
}

async function loadFeed() {
  feedList.innerHTML = '<li>Feed wordt geladen...</li>';

  try {
    const response = await fetch('/rest/musical/v1/feed', {
      headers: baseHeaders
    });

    const data = await response.json();
    const items = data?.result?.items || [];

    feedList.innerHTML = '';

    if (!items.length) {
      feedList.innerHTML = '<li>Geen feed items.</li>';
      return;
    }

    for (const item of items) {
      const li = document.createElement('li');
      li.innerHTML = `
        <strong>@${item.username}</strong> — ${item.title}
        <small>❤️ ${item.likes} · 💬 ${item.comments} · 🔁 ${item.shares}</small>
      `;
      feedList.appendChild(li);
    }
  } catch (error) {
    feedList.innerHTML = `<li>Feed fout: ${error.message}</li>`;
  }
}

loginBtn.addEventListener('click', login);
loadFeedBtn.addEventListener('click', loadFeed);
