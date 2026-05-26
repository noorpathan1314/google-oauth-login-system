import { CLIENT_ID, CLIENT_SECRET, REDIRECT_URI } from '../config/index.js';

export async function fetchUserFromGoogle(code) {
    console.log('Fetching user info from Google...');

    const payload = new URLSearchParams({
        code: code,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        redirect_uri: REDIRECT_URI,
        grant_type: 'authorization_code',
    });

    const response = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload
    })

    const data = await response.json();
    if (data.error) {
        console.error('Google token error:', data);
        return null;
    }

    // id_token is a JWT
    const payloadBase64 = data.id_token.split('.')[1];
    const userInfo = JSON.parse(Buffer.from(payloadBase64, 'base64').toString('utf-8'));
    return userInfo; // contains { sub, email, name, picture, ... }
}   