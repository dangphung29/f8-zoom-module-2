axios.defaults.baseURL = 'https://spotify.f8team.dev';
let AUTH_TOKEN = localStorage.getItem('spotifyAccessToken')
axios.defaults.headers.common['Authorization'] = `Bearer ${AUTH_TOKEN}`;
