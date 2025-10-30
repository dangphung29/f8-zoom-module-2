const $ = document.querySelector.bind(document)
const $$ = document.querySelectorAll.bind(document)

const authButtons = $('.auth-buttons')
const userAvatar = $('.user-avatar')
const userNameTag = $('.user-name')
const navTabs = $('.nav-tabs')
const searchLibrary = $('.search-library')
const libraryContent = $('.library-content')

import getMyPlayLists from "./getMyPlayList.js"
import getLikedArtists from "./getLikedArtists.js"

async function loadUserInfo() {
    try {
        const res = await axios.get('/api/users/me')
        const user = res.data.user

        // Hiển thị avatar và email người dùng
        userAvatar.classList.remove('hidden')
        authButtons.classList.add('hidden')
        userAvatar.querySelector('img').src = user.avatar_url ?? `placeholder.svg?height=32&width=32`
        userNameTag.textContent = user.email

        getMyPlayLists()

        // Hiển thị các phần khác của UI
        navTabs.classList.remove('hidden')
        searchLibrary.classList.remove('hidden')
        libraryContent.classList.remove('hidden')

    } catch (error) {
        authButtons.classList.remove('hidden')
    }
}

export default loadUserInfo
