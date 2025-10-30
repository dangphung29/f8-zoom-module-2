import login from "./login.js"
import loadUserInfo from "./loadUserInfo.js"
import signup from "./signup.js"
import app from "./player.js"

import spotifyToast from "./spotifyToast.js"
import getLikedArtists from "./getLikedArtists.js"
import getMyPlayLists from "./getMyPlayList.js"


const $ = document.querySelector.bind(document)
const $$ = document.querySelectorAll.bind(document)

const audio = document.querySelector('audio')
const removeFromPlaylistBtn = $('.remove-from-playlist')


const hitsSection = $('.hits-section')
const artistsSection = $('.artists-section')
const artistHero = $('.artist-hero')
const artistControls = $('.artist-controls')
const popularSection = $('.popular-section')

const signupBtn = document.querySelector(".signup-btn");
const loginBtn = document.querySelector(".login-btn");
const authModal = document.getElementById("authModal");
const modalClose = document.getElementById("modalClose");
const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
const showLoginBtn = document.getElementById("showLogin");
const showSignupBtn = document.getElementById("showSignup");

const signupEmail = document.querySelector('#signupEmail')
const signupPassword = document.querySelector('#signupPassword')
const loginEmail = document.querySelector('#loginEmail')
const loginPassword = document.querySelector('#loginPassword')
const homeBtn = $('.home-btn')
const logo = $('.logo i')
const sortBtn = $('.sort-btn')
const recents = $('.recents')

const createPlaylistBtn = $('.create-btn')




// Auth Modal Functionality
document.addEventListener("DOMContentLoaded", function () {

    // Function to show signup form
    function showSignupForm() {
        signupForm.style.display = "block";
        loginForm.style.display = "none";
    }

    // Function to show login form
    function showLoginForm() {
        signupForm.style.display = "none";
        loginForm.style.display = "block";
    }

    // Function to open modal
    function openModal() {
        authModal.classList.add("show");
        document.body.style.overflow = "hidden"; // Prevent background scrolling
    }

    // Open modal with Sign Up form when clicking Sign Up button
    signupBtn.addEventListener("click", function () {
        showSignupForm();
        openModal();
    });

    // Open modal with Login form when clicking Login button
    loginBtn.addEventListener("click", function () {
        showLoginForm();
        openModal();
    });

    // Close modal function
    function closeModal() {
        authModal.classList.remove("show");
        document.body.style.overflow = "auto"; // Restore scrolling
    }

    // Close modal when clicking close button
    modalClose.addEventListener("click", closeModal);

    // Close modal when clicking overlay (outside modal container)
    authModal.addEventListener("click", function (e) {
        if (e.target === authModal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && authModal.classList.contains("show")) {
            closeModal();
        }
    });

    // Switch to Login form
    showLoginBtn.addEventListener("click", function () {
        showLoginForm();
    });

    // Switch to Signup form
    showSignupBtn.addEventListener("click", function () {
        showSignupForm();
    });

    // Check login status?
    function isLogined() {
        return localStorage.getItem('spotifyAccessToken') ? true : false
    }

    // Click button home
    homeBtn.addEventListener('click', renderHome)
    logo.addEventListener('click', renderHome)

    // render Home
    function renderHome() {
        hitsSection.classList.remove('hidden')
        artistsSection.classList.remove('hidden')
        artistHero.classList.add('hidden')
        artistControls.classList.add('hidden')
        popularSection.classList.add('hidden')
    }

    // sortBtn
    sortBtn.addEventListener('click', () => {
        recents.classList.toggle('hidden')
    })


    document.addEventListener('click', (e) => {
        if (!e.target.closest('.sort-btn') && !recents.classList.contains('hidden')) {
            recents.classList.add('hidden')
        }
    })


    recents.addEventListener('click', (e) => {
        e.stopPropagation()
        const recentsTitle = $('.sort-by')
        if (e.target.closest('.sort-by-item')) {
            recents.querySelectorAll('.sort-by-item').forEach(li => {
                li.classList.remove('active')
                li.querySelector('.fa-solid').classList.remove('fa-check')
            }
            )
            e.target.closest('.sort-by-item').classList.add('active')
            e.target.closest('.sort-by-item').querySelector('i').classList.add('fa-check')
            recentsTitle.innerText = e.target.closest('.sort-by-item').querySelector('p').innerText
        }


        if (e.target.closest('.view-as-item')) {
            recents.querySelectorAll('.view-as-item').forEach(li => {
                li.classList.remove('active')
            })
            e.target.closest('.view-as-item').classList.add('active')
        }
    })








    // Đăng ký tài khoản
    signupForm.addEventListener('submit', e => {
        e.preventDefault()
        const data = {
            "email": signupEmail.value,
            "password": signupPassword.value
        }
        signup(data, loadUserInfo, closeModal);
    })


    loadUserInfo()


    // Login
    loginForm.addEventListener('submit', e => {
        e.preventDefault()
        const data = {
            "email": loginEmail.value,
            "password": loginPassword.value
        }
        login(data, loadUserInfo, closeModal)
    })

});


// User Menu Dropdown Functionality
document.addEventListener("DOMContentLoaded", function () {
    const userAvatar = document.getElementById("userAvatar");
    const userDropdown = document.getElementById("userDropdown");
    const logoutBtn = document.getElementById("logoutBtn");

    // Toggle dropdown when clicking avatar
    userAvatar.addEventListener("click", function (e) {
        e.stopPropagation();
        userDropdown.classList.toggle("show");
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", function (e) {
        if (
            !userAvatar.contains(e.target) &&
            !userDropdown.contains(e.target)
        ) {
            userDropdown.classList.remove("show");
        }
    });

    // Close dropdown when pressing Escape
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && userDropdown.classList.contains("show")) {
            userDropdown.classList.remove("show");
        }
    });

    // Handle logout button click
    logoutBtn.addEventListener("click", function () {
        userDropdown.classList.remove("show");
        localStorage.removeItem('spotifyAccessToken')
        location.reload()
        axios({
            method: 'post',
            url: '/api/auth/logout',
        })

    });
});

// Other functionality
document.addEventListener("DOMContentLoaded", async function () {

    // Xu ly lay trending track va render
    const hitsGrid = document.querySelector('.hits-grid')

    try {
        const biggestHits = await axios({
            method: 'get',
            url: '/api/tracks/trending?limit=20',
        })
            .then(res => res.data.tracks)

        hitsGrid.innerHTML = biggestHits.map(track => {
            return `
            <div class="hit-card" data-id=${track.id} data-album_id=${track.album_id}>
                <div class="hit-card-cover">
                    <img src="${track.image_url}" alt="${track.title}" />
                    <button class="hit-play-btn">
                        <i class="fas fa-play"></i>
                    </button>
                </div>
                <div class="hit-card-info">
                    <h3 class="hit-card-title">${track.title}</h3>
                    <p class="hit-card-artist">${track.artist_name}</p>
                </div>
            </div>
            `
        }).join('')

    } catch (error) {
        console.log(error);
    }

    // Xu ly lay Popular artists va render
    const artistsGrid = document.querySelector('.artists-grid')

    try {
        const popularArtists = await axios({
            method: 'get',
            url: '/api/artists/trending?limit=20',
        })
            .then(res => res.data.artists)

        artistsGrid.innerHTML = popularArtists.map(artist => {
            return `
            <div class="artist-card" data-id=${artist.id}>
                <div class="artist-card-cover">
                    <img src=${artist.image_url} alt="Đen" />
                    <button class="artist-play-btn">
                        <i class="fas fa-play"></i>
                    </button>
                </div>
                <div class="artist-card-info">
                    <h3 class="artist-card-name">${artist.name}</h3>
                    <p class="artist-card-type">Artist</p>
                </div>
            </div>
            `
        }).join('')

    } catch (error) {
        console.log(error);
    }

    // xu ly click lay detail


    const hitCards = Array.from(hitsGrid.querySelectorAll('.hit-card'));
    const artistCards = Array.from(artistsGrid.querySelectorAll('.artist-card'))
    const artistHero = document.querySelector('.artist-hero')
    const artistControls = document.querySelector('.artist-controls')
    const popularSection = document.querySelector('.popular-section')
    const player = document.querySelector('.player')


    hitsGrid.addEventListener('click', async (e) => {
        const card = e.target.closest('.hit-card');
        if (!card) return;
        const info = card.dataset;

        const tracks = await axios({
            method: 'get',
            url: `/api/albums/${info.album_id}/tracks`
        })
            .then(res => res.data.tracks)

        let nowTrackIndex = tracks.findIndex((track) => track.id === info.id)
        let nowTrack = tracks.find((track) => track.id === info.id)


        const artist = await axios({
            method: 'get',
            url: `/api/artists/${nowTrack.artist_id}`
        })
            .then(res => res.data)

        app.addPlayLists(tracks, nowTrackIndex)
        app.renderSongs(tracks, artist)
        app.renderNowSong(nowTrack)
    });



    artistsGrid.addEventListener('click', async (e) => {
        const card = e.target.closest('.artist-card');
        if (!card) return;
        const artistID = card.dataset.id;


        const albumsID = await axios({
            method: 'get',
            url: `/api/artists/${artistID}/albums`
        })
            .then(res => res.data.albums[0] ? res.data.albums[0].id : spotifyToast('Không tìm thấy album'))
        if (albumsID) {
            const artist = await axios({
                method: 'get',
                url: `/api/artists/${artistID}`
            })
                .then(res => res.data)

            const tracks = await axios({
                method: 'get',
                url: `/api/albums/${albumsID}/tracks`
            })
                .then(res => res.data.tracks)

            let nowTrackIndex = 0
            let nowTrack = tracks[0]


            app.addPlayLists(tracks, nowTrackIndex)
            app.renderSongs(tracks, artist)
            app.renderNowSong(nowTrack)
        }
    });






    // =======================================================================================

    app.start()


    // =======================================================================================

    // Xu ly lien quan den my playlist

    // Khi click vao playlist thi render songs
    const libraryContent = $('.library-content')
    libraryContent.addEventListener('click', async (e) => {

        if (e.target.closest('.my-playlist')) {
            const item = e.target.closest('.my-playlist');
            const info = item.dataset.id;

            const tracks = await axios({
                method: 'get',
                url: `/api/playlists/${info}/tracks`
            })
                .then(res => res.data.tracks)
            // Xu ly lai du lieu cua tracks
            const newTracks = tracks.map(track => {
                const { track_title, track_duration, track_audio_url, track_image_url, track_play_count, ...rest } = track
                return {
                    ...rest,
                    title: track_title,
                    duration: track_duration,
                    audio_url: track_audio_url,
                    image_url: track_image_url,
                    play_count: track_play_count
                }
            })

            const playList = await axios({
                method: 'get',
                url: `/api/playlists/${info}`
            })
                .then(res => res.data)
            let nowTrackIndex;
            let nowTrack;
            if (!audio.paused) {
                nowTrackIndex = newTracks.length - 1; // nên trừ 1 vì mảng bắt đầu từ 0
                nowTrack = newTracks[nowTrackIndex];
                app.addPlayLists(newTracks, nowTrackIndex)
                app.renderSongs(newTracks, undefined, playList)
            } else {
                nowTrackIndex = 0;
                nowTrack = newTracks[nowTrackIndex];
                app.addPlayLists(newTracks, nowTrackIndex)
                app.renderSongs(newTracks, undefined, playList)
                app.renderNowSong(nowTrack);
            }
        }

        if (e.target.closest('.liked-artist')) {
            const item = e.target.closest('.liked-artist');

            const artistID = item.dataset.id;


            const albumsID = await axios({
                method: 'get',
                url: `/api/artists/${artistID}/albums`
            })
                .then(res => res.data.albums[0].id)

            const artist = await axios({
                method: 'get',
                url: `/api/artists/${artistID}`
            })
                .then(res => res.data)

            const tracks = await axios({
                method: 'get',
                url: `/api/albums/${albumsID}/tracks`
            })
                .then(res => res.data.tracks)

            let nowTrackIndex = 0
            let nowTrack = tracks[0]

            app.addPlayLists(tracks, nowTrackIndex)
            app.renderSongs(tracks, artist)
            app.renderNowSong(nowTrack)
        }

    })


    // Tooltips




    // Xu ly lien quan den playlist

    // Search
    function normalizeAndMap(original) {
        const nfd = original.normalize('NFD');
        let norm = '';
        const normToOrig = [];
        for (let i = 0; i < nfd.length; i++) {
            const ch = nfd[i];
            const code = ch.charCodeAt(0);
            if (code >= 0x0300 && code <= 0x036f) {
                continue;
            }
            norm += ch.normalize('NFC');
        }

        norm = '';
        const map = [];
        for (let i = 0; i < original.length; i++) {
            const ch = original[i];
            const n = ch.normalize('NFD');
            let base = '';
            for (let j = 0; j < n.length; j++) {
                const c = n[j];
                const code = c.charCodeAt(0);
                if (code >= 0x0300 && code <= 0x036f) continue;
                base += c;
            }
            if (base === 'đ') base = 'd';
            if (base === 'Đ') base = 'D';
            for (let k = 0; k < base.length; k++) {
                norm += base[k];
                map.push(i);
            }
        }

        return { norm, map };
    }

    function removeVietnamese(str) {
        return normalizeAndMap(str).norm.toLowerCase();
    }

    function highlightAll(original, query) {
        if (!query) return escapeHtml(original);

        const { norm, map } = normalizeAndMap(original);
        const normLower = norm.toLowerCase();
        const q = normalizeAndMap(query).norm.toLowerCase();

        if (!q) return escapeHtml(original);

        let start = 0;
        const parts = [];
        while (true) {
            const idx = normLower.indexOf(q, start);
            if (idx === -1) break;
            const origStart = map[idx];
            const origEnd = map[idx + q.length - 1] + 1;
            parts.push([origStart, origEnd]);
            start = idx + q.length;
        }

        if (parts.length === 0) return escapeHtml(original);
        let out = '';
        let last = 0;
        for (let i = 0; i < parts.length; i++) {
            const [s, e] = parts[i];
            if (last < s) out += escapeHtml(original.slice(last, s));
            out += `<span class="highlight">${escapeHtml(original.slice(s, e))}</span>`;
            last = e;
        }
        if (last < original.length) out += escapeHtml(original.slice(last));
        return out;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function debounce(fn, wait) {
        let t;
        return function (...args) {
            clearTimeout(t);
            t = setTimeout(() => fn.apply(this, args), wait);
        };
    }

    const input = document.getElementById('searchInput');
    const panel = document.getElementById('resultsPanel');

    // ===== Call API =====
    async function searchAPI(query) {
        if (!query.trim()) return { artists: [], tracks: [], albums: [] };

        try {
            const res = await axios({
                method: 'get',
                url: `/api/search`,
                params: {
                    q: query,
                    type: 'all',
                    limit: 20,
                    offset: 0
                }
            });

            const data = res.data.results || {};
            return {
                artists: data.artists || [],
                tracks: data.tracks || [],
                albums: data.albums || []
            };
        } catch (err) {
            console.error('Lỗi khi gọi API:', err);
            throw err;
        }
    }

    // ===== Hiển thị kết quả tìm kiếm =====
    async function renderResultsForQuery(query) {
        const qs = query.trim();
        if (!qs) {
            panel.style.display = 'none';
            panel.innerHTML = '';
            return;
        }

        // Loading UI
        panel.style.display = 'block';
        panel.innerHTML = `<div class="loading">Đang tìm kiếm...</div>`;

        try {
            const { artists, tracks, albums } = await searchAPI(qs);
            let html = '';

            if (artists.length === 0 && tracks.length === 0 && albums.length === 0) {
                html = `<div class="no-results">Không tìm thấy kết quả cho "<strong>${escapeHtml(qs)}</strong>"</div>`;
                panel.innerHTML = html;
                panel.style.display = 'block';
                return;
            }

            // --- Nghệ sĩ ---
            if (artists.length) {
                html += `<div class="section-title">Nghệ sĩ</div>`;
                artists.forEach(it => {
                    const title = highlightAll(it.title || '', qs);
                    const subtitle = escapeHtml(it.subtitle || ''); // ❌ Không highlight subtitle
                    html += `
              <div class="result-item" data-id="${escapeHtml(it.id)}" data-type="${escapeHtml(it.type)}">
                <img class="result-img" src="${escapeHtml(it.image_url)}" alt="${escapeHtml(it.title)}" />
                <div class="result-info">
                  <div class="result-title">${title}</div>
                  <div class="result-sub">${subtitle}</div>
                </div>
              </div>
            `;
                });
            }

            // --- Bài hát ---
            if (tracks.length) {
                html += `<div class="section-title">Bài hát</div>`;
                tracks.forEach(it => {
                    const title = highlightAll(it.title || '', qs);
                    const subtitle = escapeHtml(it.subtitle || ''); // ❌ Không highlight subtitle
                    html += `
              <div class="result-item" data-id="${escapeHtml(it.id)}" data-type="${escapeHtml(it.type)}">
                <img class="result-img" src="${escapeHtml(it.image_url)}" alt="${escapeHtml(it.title)}" />
                <div class="result-info">
                  <div class="result-title">${title}</div>
                  <div class="result-sub">${subtitle}</div>
                </div>
              </div>
            `;
                });
            }

            // --- Album ---
            if (albums.length) {
                html += `<div class="section-title">Album</div>`;
                albums.forEach(it => {
                    const title = highlightAll(it.title || '', qs);
                    const subtitle = escapeHtml(it.subtitle || ''); // ❌ Không highlight subtitle
                    html += `
              <div class="result-item" data-id="${escapeHtml(it.id)}" data-type="${escapeHtml(it.type)}">
                <img class="result-img" src="${escapeHtml(it.image_url)}" alt="${escapeHtml(it.title)}" />
                <div class="result-info">
                  <div class="result-title">${title}</div>
                  <div class="result-sub">${subtitle}</div>
                </div>
              </div>
            `;
                });
            }

            panel.innerHTML = html;
            panel.style.display = 'block';
        } catch (err) {
            panel.innerHTML = `<div class="error">Lỗi khi tải dữ liệu. Vui lòng thử lại sau.</div>`;
            panel.style.display = 'block';
        }
    }

    // ===== debounce tránh spam API =====
    const debouncedRender = debounce((v) => renderResultsForQuery(v), 250);

    input.addEventListener('input', (e) => {
        debouncedRender(e.target.value);
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.wrap')) {
            panel.style.display = 'none';
        }
    });

    input.focus();


    // Xử lý khi click vào kết quả

    panel.addEventListener('click', async (e) => {
        const resultItem = e.target.closest('.result-item');
        if (!resultItem) return;
        const resultItemType = resultItem.dataset.type;

        if (resultItemType === 'artist') {
            const artistID = resultItem.dataset.id
            const albumsID = await axios({
                method: 'get',
                url: `/api/artists/${artistID}/albums`
            })
                .then(res => res.data.albums[0].id)

            const artist = await axios({
                method: 'get',
                url: `/api/artists/${artistID}`
            })
                .then(res => res.data)

            const tracks = await axios({
                method: 'get',
                url: `/api/albums/${albumsID}/tracks`
            })
                .then(res => res.data.tracks)

            let nowTrackIndex = 0
            let nowTrack = tracks[0]

            app.addPlayLists(tracks, nowTrackIndex)
            app.renderSongs(tracks, artist)
            app.renderNowSong(nowTrack)
        }

        if (resultItemType === 'track') {
            const trackId = resultItem.dataset.id

            const track = await axios({
                method: 'get',
                url: `/api/tracks/${trackId}`
            })
                .then(res => res.data)

            const artistID = track.artist_id
            const albumsID = await axios({
                method: 'get',
                url: `/api/artists/${artistID}/albums`
            })
                .then(res => res.data.albums[0].id)

            const artist = await axios({
                method: 'get',
                url: `/api/artists/${artistID}`
            })
                .then(res => res.data)

            const tracks = await axios({
                method: 'get',
                url: `/api/albums/${albumsID}/tracks`
            })
                .then(res => res.data.tracks)

            let nowTrackIndex = tracks.findIndex(t => {
                return t.id === track.id
            })
            let nowTrack = tracks[nowTrackIndex]


            app.addPlayLists(tracks, nowTrackIndex)
            app.renderSongs(tracks, artist)
            app.renderNowSong(nowTrack)
        }

        if (resultItemType === 'album') {
            const albumsID = resultItem.dataset.id

            const tracks = await axios({
                method: 'get',
                url: `/api/albums/${albumsID}/tracks`
            })
                .then(res => res.data.tracks)

            const artist = await axios({
                method: 'get',
                url: `/api/artists/${tracks[0].artist_id}`
            })
                .then(res => res.data)

            let nowTrackIndex = 0
            let nowTrack = tracks[0]

            app.addPlayLists(tracks, nowTrackIndex)
            app.renderSongs(tracks, artist)
            app.renderNowSong(nowTrack)
        }
    });


    // Xử lý liên quan đến library
    const navTabs = $('.nav-tabs')
    navTabs.addEventListener('click', (e) => {
        const navTab = e.target.closest('.nav-tab');
        if (navTab) {
            navTabs.querySelector('.active').classList.remove('active')
            navTab.classList.add('active')

            if (navTab.innerText.toLowerCase() === 'playlists') {
                getMyPlayLists()
            }
            if (navTab.innerText.toLowerCase() === 'artists') {
                getLikedArtists()
            }
            console.dir(navTab.innerText.toLowerCase());

        }

    })






});
