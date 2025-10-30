const $ = document.querySelector.bind(document)

const libraryContent = $('.library-content')

async function getLikedArtists() {
    const artists = await axios.get('/api/artists?limit=20&offset=0')
        .then(res => res.data.artists)

    libraryContent.innerHTML = artists.map(artist => {
        if (artist.is_following) {
            return `
            <div class="library-item liked-artist" data-id=${artist.id}>
                <img src="${artist.image_url}" alt=${artist.name} class="item-image" />
                <div class="item-info">
                    <div class="item-title">${artist.name}</div>
                    <div class="item-subtitle">Artist</div>
                </div>
            </div>
            `
        }
    }).join('')
}

export default getLikedArtists