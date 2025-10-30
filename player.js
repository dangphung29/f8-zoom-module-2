const $ = document.querySelector.bind(document)
const $$ = document.querySelectorAll.bind(document)
const popularSection = $('.popular-section')
const player = $('.player')
const progressBar = $('.progress-bar')
const audio = $('audio')
const playBtn = $('.play-btn')
const hitsSection = $('.hits-section')
const artistsSection = $('.artists-section')
const artistHero = $('.artist-hero')
const artistControls = $('.artist-controls')
const currenTimeNowSong = $('.curren-time')
const phatLaiBtn = $('.redo')
const phatRandomBtn = $('.random')
const nextBtn = $(`.next`)
const backBtn = $(`.back`)
const volumeBar = $('.volume-bar')
const removeFromPlaylistBtn = $('.remove-from-playlist')
const addToPlaylistBtn = $('.add-to-playlist')




const tooltip = $('.tooltip-text')

import spotifyToast from "./spotifyToast.js"
import getLikedArtists from "./getLikedArtists.js"






const app = {
    songs: [],
    randomSongIndex: [],
    isPhatLai: false,
    isPhatRandom: false,
    isPlaying: false,
    songIndex: 0,
    definePropertys: function () {
        Object.defineProperty(this, `nowSong`, {
            get: function () {
                return app.songs[app.songIndex]
            }
        })
    },
    addPlayLists: function (tracks, nowTrackIndex) {
        this.songs = tracks
        this.songIndex = nowTrackIndex
    },

    getRandomSongIndex: function () {
        this.randomSongIndex = this.songs.map((song, index) => index).filter(songIndex => songIndex !== this.songIndex)
    },
    save: function () {
        const appStatus = {
            isPhatLai: this.isPhatLai,
            isPhatRandom: this.isPhatRandom,
            songIndex: this.songIndex,
        }
        localStorage.setItem('appStatus', JSON.stringify(appStatus))
    },

    loadSetting: function () {
        const setting = JSON.parse(localStorage.getItem('appStatus')) || {
            isPhatLai: false,
            isPhatRandom: false,
            songIndex: 0,
        }
        this.isPhatLai = setting.isPhatLai
        this.isPhatRandom = setting.isPhatRandom
        this.songIndex = setting.songIndex

        this.isPhatLai ? phatLaiBtn.classList.add('active') : phatLaiBtn.classList.remove('active')
        this.isPhatRandom ? phatRandomBtn.classList.add('active') : phatRandomBtn.classList.remove('active')

    },

    handlePhatRandom: function () {
        this.randomSongIndex.length === 0 && this.getRandomSongIndex()
        let random = Math.round((Math.random()) * (this.randomSongIndex.length - 1))
        this.songIndex = this.randomSongIndex[random]
        this.randomSongIndex.splice(random, 1)
        this.renderNowSong()
        this.save()
    },

    handlerEvents: function () {
        let _this = this

        // Xử lý sự kiện click bài hát để chuyển bài hát
        popularSection.querySelector('.track-list').onclick = function (e) {
            if (e.target.closest(`.track-item`).dataset.index !== this.nowTrack) {
                _this.songIndex = Number(e.target.closest(`.track-item`).dataset.index)
            }

            _this.renderNowSong()
            audio.play()
            _this.save()
        }

        // Xử lý sự kiện click btn play
        const playBtn2 = $('.play-btn-large')


        playBtn.onclick = function () {
            if (!_this.isPlaying) {
                audio.play()

            }
            else {
                audio.pause()
            }
            tooltip.textContent = app.isPlaying ? 'Tạm dừng' : 'Phát'
        }

        playBtn2.onclick = function () {
            if (!_this.isPlaying) {
                audio.play()

            }
            else {
                audio.pause()
            }
        }

        audio.addEventListener('play', () => {
            playBtn.innerHTML = `<i class="fas fa-pause"></i>`
            playBtn2.innerHTML = `<i class="fas fa-pause"></i>`
            _this.isPlaying = true
        })
        audio.addEventListener('pause', () => {
            playBtn.innerHTML = `<i class="fas fa-play"></i>`
            playBtn2.innerHTML = `<i class="fas fa-play"></i>`
            _this.isPlaying = false
        })



        // Xử lý sự kiên click btn phát lại
        phatLaiBtn.onclick = function () {
            if (_this.isPhatRandom === true) {
                if (_this.isPhatLai === false) {
                    _this.isPhatLai = true
                    phatLaiBtn.classList.add('active')
                    _this.isPhatRandom = false
                    phatRandomBtn.classList.remove('active')
                }
            } else {
                if (_this.isPhatLai === false) {
                    _this.isPhatLai = true
                    phatLaiBtn.classList.add('active')
                } else {
                    _this.isPhatLai = false
                    phatLaiBtn.classList.remove('active')
                }
            }
            tooltip.textContent = app.isPhatLai ? 'Tắt phát lại' : 'Bật phát lại'
            _this.save()
        }


        // Xử lý khi click btn phatRandom
        phatRandomBtn.onclick = function () {
            if (_this.isPhatLai) {
                if (_this.isPhatRandom === false) {
                    _this.isPhatRandom = true
                    phatRandomBtn.classList.add('active')
                    _this.isPhatLai = false
                    phatLaiBtn.classList.remove('active')
                }
            } else {
                if (!_this.isPhatRandom) {
                    _this.isPhatRandom = true
                    phatRandomBtn.classList.add('active')
                } else {
                    _this.isPhatRandom = false
                    phatRandomBtn.classList.remove('active')
                }
            }
            tooltip.textContent = app.isPhatRandom ? 'Tắt trộn bài' : 'Bật trộn bài'
            _this.save()
        }

        // Xử lý khi bài hát kết thúc auto next
        audio.onended = function () {
            if (_this.isPhatLai === false && _this.isPhatRandom === false) {
                if (_this.songIndex + 1 == _this.songs.length) {
                    _this.songIndex = 0
                } else {
                    _this.songIndex += 1
                }
                _this.renderNowSong()
                _this.save()
            } else {
                if (_this.isPhatRandom === true) {
                    _this.handlePhatRandom()
                }
            }
            audio.play()
        }


        // Xử lý sự kiện click btn next

        nextBtn.onclick = function () {

            // Xử lý next bài
            //Case 1 bai
            if (_this.songs.length === 1) {
                _this.renderNowSong()
                audio.play()
                return
            }

            //Case random
            if (_this.isPhatRandom === true) {
                _this.handlePhatRandom()
                audio.play()
                return
            }

            //Case thong thuong
            _this.songIndex = (_this.songIndex + 1) % _this.songs.length;

            _this.renderNowSong()
            audio.play()
            _this.save()
        }

        // Xử lý sự kiện click btn back
        backBtn.onclick = function () {

            // Xử lý back bài
            if (audio.currentTime > 2) {
                _this.renderNowSong()
                audio.play()
                return
            }

            if (_this.songs.length === 1) {
                _this.renderNowSong()
                audio.play()
                return
            }

            if (_this.isPhatRandom === true) {
                _this.handlePhatRandom()
                audio.play()
                return
            }

            if (_this.songIndex == 0) {
                _this.songIndex = _this.songs.length - 1
            } else {
                _this.songIndex -= 1
            }
            _this.renderNowSong()
            audio.play()
            _this.save()
        }

        // Xu ly tien do bai hat
        audio.addEventListener('timeupdate', () => {
            const minutes = Math.floor(audio.currentTime / 60);
            const seconds = Math.floor(audio.currentTime % 60);
            currenTimeNowSong.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            progressBar.querySelector('.progress-fill').style.width = `${(audio.currentTime / audio.duration) * 100}%`
        })
        // // Xử lý khi tua
        progressBar.addEventListener('click', (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            // Tính tọa độ click bên trong progressBar
            let x = e.clientX - rect.left;
            audio.currentTime = (x / e.currentTarget.clientWidth) * audio.duration
        })

        // Xu ly am luong
        // < i class="fas fa-volume-down" ></i >
        //     <i class="fa-solid fa-volume-xmark"></i>

        const volumeContainer = $('.volume-container')

        let nowVolume
        volumeContainer.querySelector('.control-btn').addEventListener('click', (e) => {
            if (audio.volume > 0) {
                nowVolume = audio.volume
                volumeContainer.querySelector('.control-btn i').classList.remove('fa-volume-down')
                volumeContainer.querySelector('.control-btn i').classList.add('fa-volume-xmark')
                audio.volume = 0
            } else {
                volumeContainer.querySelector('.control-btn i').classList.add('fa-volume-down')
                volumeContainer.querySelector('.control-btn i').classList.remove('fa-volume-xmark')
                audio.volume = nowVolume
            }




        })

        audio.addEventListener('volumechange', (e) => {
            volumeBar.querySelector('.volume-fill').style.width = `${audio.volume * 100}%`
        })
        volumeBar.addEventListener('click', (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            // // Tính tọa độ click bên trong volumeBar
            let x = e.clientX - rect.left;
            console.dir(audio);
            audio.volume = x / 100

            if (!audio.volume > 0) {
                volumeContainer.querySelector('.control-btn i').classList.remove('fa-volume-down')
                volumeContainer.querySelector('.control-btn i').classList.add('fa-volume-xmark')
            } else {
                volumeContainer.querySelector('.control-btn i').classList.add('fa-volume-down')
                volumeContainer.querySelector('.control-btn i').classList.remove('fa-volume-xmark')
            }


        })
    },




    renderSongs: function (tracks, artist, playlist) {
        if (artist) {
            artistHero.innerHTML = `
            <div class="hero-background">
                <img src=${artist.background_image_url} alt="${artist.name} artist background" class="hero-image" />
                
                <div class="hero-overlay"></div>
            </div>
            <div class="hero-content">
                <div class=${artist.is_verified ? 'verified-badge' : hidden}>
                    <i class="fas fa-check-circle"></i>
                    <span>Verified Artist</span>
                </div>
                <h1 class="artist-name">${artist.name}</h1>
                <button class="follow-btn" id="followBtn"> ${artist.is_following ? 'Following' : 'Follow'}</button>
                <p class="monthly-listeners">
                    ${artist.monthly_listeners} monthly listeners
                </p>
            </div>
            `
        }

        const followBtn = document.querySelector('.follow-btn');

        if (followBtn) {

            followBtn.onclick = async function () {
                try {
                    // Tạm khóa nút khi đang xử lý
                    followBtn.disabled = true;

                    // Lấy trạng thái hiện tại
                    const { data: artistData } = await axios.get(`/api/artists/${artist.id}`);
                    const isFollowing = artistData.is_following;

                    // Gửi request phù hợp
                    if (!isFollowing) {
                        const res = await axios.post(`/api/artists/${artist.id}/follow`);
                        if (res.data.message === 'Artist followed successfully') {
                            spotifyToast('Đã theo dõi thành công');
                            followBtn.innerText = 'Following';
                        }
                    } else {
                        const res = await axios.delete(`/api/artists/${artist.id}/follow`);
                        if (res.data.message === 'Artist unfollowed successfully') {
                            spotifyToast('Đã bỏ theo dõi thành công');
                            followBtn.innerText = 'Follow';
                        }
                    }

                    // Nếu đang ở tab Artists, refresh danh sách
                    const activeTab = document.querySelector('.nav-tabs .active');
                    if (activeTab && activeTab.innerText.trim() === 'Artists') {
                        getLikedArtists();
                    }

                } catch (error) {
                    console.error(error);
                    spotifyToast('Có lỗi xảy ra, vui lòng thử lại!');
                } finally {
                    // Mở khóa nút sau khi xong
                    followBtn.disabled = false;
                }
            }
        }



        if (playlist) {
            artistHero.innerHTML = `
            <div class="hero-background">
                <img src=${playlist.image_url} alt="${playlist.name} artist background" class="hero-image" />
                <div class="hero-overlay"></div>
            </div>
            <div class="hero-content">
                <h1 class="artist-name">${playlist.name}</h1>
                <p class="monthly-listeners">
                    ${playlist.description} monthly listeners
                </p>
            </div>
            `
        }

        popularSection.querySelector('.track-list').innerHTML = tracks.map((track, index) => `
            <div class="track-item" data-index=${index}>
                <div class="track-number">${index + 1}</div>
                <div class="track-image">
                    <img src=${track.image_url} alt=${track.title} />
                </div>
                <div class="track-info">
                    <div class="track-name">
                        ${track.title}
                    </div>
                </div>
                <div class="track-plays">${track.play_count}</div>
                <div class="track-duration">${Math.floor(track.duration / 60)}:${(track.duration % 60).toString().padStart(2, '0')}</div>
                <button class="track-menu-btn">
                    <i class="fas fa-ellipsis-h"></i>
                </button>
            </div>
            `).join('')


        const trackList = document.querySelector('.track-list');

        // Mở menu khi click nút
        const trackMenu = document.getElementById('track-menu');
        document.querySelectorAll('.track-menu-btn').forEach(btn => {

            if (!playlist) {
                removeFromPlaylistBtn.classList.add('hidden')
            } else {
                removeFromPlaylistBtn.classList.remove('hidden')
            }
            // Add song to Playlist




            btn.addEventListener('click', (e) => {
                e.stopPropagation()
                const rect = btn.getBoundingClientRect();
                const menuWidth = 180; // width menu
                const menuHeight = 40; // chiều cao approx 1 item

                let top = rect.bottom + window.scrollY;
                let left = rect.left + window.scrollX;

                // Kiểm tra tràn phải
                if (left + menuWidth > window.innerWidth + window.scrollX) {
                    left = window.innerWidth + window.scrollX - menuWidth - 10;
                }

                // Kiểm tra tràn dưới
                if (top + menuHeight > window.innerHeight + window.scrollY) {
                    top = rect.top + window.scrollY - menuHeight; // hiển thị phía trên nút
                }

                trackMenu.style.top = `${top}px`;
                trackMenu.style.left = `${left}px`;
                trackMenu.style.display = 'block';
                // Lưu track index để dùng khi chọn action
                trackMenu.dataset.trackIndex = btn.closest('.track-item').dataset.index;
            });
        });

        // Click action "Add to Playlist"
        trackMenu.querySelector('.menu-item').addEventListener('click', () => {
            const trackIndex = trackMenu.dataset.trackIndex;

            trackMenu.style.display = 'none';
        });

        // Ẩn menu khi click ra ngoài
        document.addEventListener('click', (e) => {
            if (!trackMenu.contains(e.target) && !e.target.classList.contains('track-menu-btn')) {
                trackMenu.style.display = 'none';
            }
        });



    },

    renderNowSong: function (nowTrack) {
        hitsSection.classList.add('hidden')
        artistsSection.classList.add('hidden')
        artistHero.classList.remove('hidden')
        artistControls.classList.remove('hidden')
        popularSection.classList.remove('hidden')
        player.classList.remove('hidden')



        const nowSongDuration = $('.now-song-duration')
        const trackItems = $$('.track-item')
        let currentTime = $('.curren-time')

        if (!nowTrack) {
            nowTrack = this.songs[this.songIndex]
        }

        player.querySelector('.player-left img').src = nowTrack.image_url
        player.querySelector('.player-title').textContent = nowTrack.title
        player.querySelector('.player-artist').textContent = nowTrack.artist_name
        player.querySelector('audio').src = nowTrack.audio_url
        progressBar.querySelector('.progress-fill').style.width = 0
        nowSongDuration.textContent = `${Math.floor(nowTrack.duration / 60)}:${(nowTrack.duration % 60).toString().padStart(2, '0')}`

        trackItems.forEach((item, index) => {
            if (index === this.songIndex) {
                item.classList.add('playing')
                item.querySelector('.track-number').innerHTML = `<i class="fas fa-volume-up playing-icon"></i>`
                item.querySelector('.track-name').classList.add('playing-text')
            } else {
                item.classList.remove('playing')
                item.querySelector('.track-number').innerHTML = ++index
                item.querySelector('.track-name').classList.remove('playing-text')
            }
        })
        audio.play()
    },


    start: function () {
        this.definePropertys()
        this.handlerEvents()
        this.loadSetting()
    }
}



// Xu ly tooltips

phatRandomBtn.addEventListener('mouseover', (e) => {
    tooltip.textContent = app.isPhatRandom ? 'Tắt trộn bài' : 'Bật trộn bài'
    const rect = phatRandomBtn.getBoundingClientRect();
    tooltip.style.top = `${rect.top - 40}px`;
    tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
    tooltip.style.visibility = 'visible';
    tooltip.style.opacity = '1';
})
phatRandomBtn.addEventListener('mouseout', () => {
    tooltip.style.visibility = 'hidden';
    tooltip.style.opacity = '0';
})


phatLaiBtn.addEventListener('mouseover', (e) => {
    tooltip.textContent = app.isPhatLai ? 'Tắt phát lại' : 'Bật phát lại'
    const rect = phatLaiBtn.getBoundingClientRect();
    tooltip.style.top = `${rect.top - 40}px`;
    tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
    tooltip.style.visibility = 'visible';
    tooltip.style.opacity = '1';
})

phatLaiBtn.addEventListener('mouseout', () => {
    tooltip.style.visibility = 'hidden';
    tooltip.style.opacity = '0';
})

nextBtn.addEventListener('mouseover', (e) => {
    tooltip.textContent = 'Tiếp'
    const rect = nextBtn.getBoundingClientRect();
    tooltip.style.top = `${rect.top - 40}px`;
    tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
    tooltip.style.visibility = 'visible';
    tooltip.style.opacity = '1';
})

nextBtn.addEventListener('mouseout', () => {
    tooltip.style.visibility = 'hidden';
    tooltip.style.opacity = '0';
})


backBtn.addEventListener('mouseover', (e) => {
    tooltip.textContent = 'Trước'
    const rect = backBtn.getBoundingClientRect();
    tooltip.style.top = `${rect.top - 40}px`;
    tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
    tooltip.style.visibility = 'visible';
    tooltip.style.opacity = '1';
})

backBtn.addEventListener('mouseout', () => {
    tooltip.style.visibility = 'hidden';
    tooltip.style.opacity = '0';
})

playBtn.addEventListener('mouseover', (e) => {
    tooltip.textContent = app.isPlaying ? 'Tạm dừng' : 'Phát'
    const rect = playBtn.getBoundingClientRect();
    tooltip.style.top = `${rect.top - 40}px`;
    tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
    tooltip.style.visibility = 'visible';
    tooltip.style.opacity = '1';
})

playBtn.addEventListener('mouseout', () => {
    tooltip.style.visibility = 'hidden';
    tooltip.style.opacity = '0';
})


export default app