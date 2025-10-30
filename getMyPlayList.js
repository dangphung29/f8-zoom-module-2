const $ = document.querySelector.bind(document)

const libraryContent = $('.library-content')

async function getMyPlayLists() {
    const playlists = await axios.get('/api/me/playlists')
        .then(res => res.data.playlists)

    playlists.reverse()
    libraryContent.innerHTML = playlists.map(playlist => {
        if (playlist.name === 'Liked Songs') return `
            <div class="library-item my-playlist" data-id=${playlist.id}>
                <div class="item-icon liked-songs">
                    <i class="fas fa-heart"></i>
                </div>
                <div class="item-info">
                    <div class="item-title">${playlist.name}</div>
                    <div class="item-subtitle">
                        <i class="fas fa-thumbtack"></i>
                        Playlist • ${playlist.total_tracks} songs
                    </div>
                </div>
            </div>
            `
        return `
            <div class="library-item my-playlist" data-id=${playlist.id}>
                <img src="${playlist.image_url}" alt=${playlist.name} class="item-image" />
                <div class="item-info">
                    <div class="item-title">${playlist.name}</div>
                    <div class="item-subtitle">Playlist • ${playlist.total_tracks} songs</div>
                </div>
            </div>
            `
    }).join('')
}

export default getMyPlayLists