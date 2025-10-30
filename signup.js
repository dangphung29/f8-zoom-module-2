const signupEmail = document.querySelector('#signupEmail')
const signupPassword = document.querySelector('#signupPassword')
const signupForm = document.getElementById("signupForm");

async function signup(data, loadUserInfo, closeModal) {
    try {
        const response = await axios({
            method: 'post',
            url: '/api/auth/register',
            data: data
        })
        const spotifyAccessToken = response.data.access_token
        localStorage.setItem('spotifyAccessToken', spotifyAccessToken)
        axios.defaults.headers.common['Authorization'] = `Bearer ${spotifyAccessToken}`;
        loadUserInfo()
        closeModal()


    } catch (error) {
        console.log(error);

        switch (error.response.data.error.code) {
            case "VALIDATION_ERROR":

                const errs = error.response.data.error.details
                const emailValidation = errs.filter(err => {
                    return err.message.includes("email")
                })

                const passwordValidation = errs.filter(err => {
                    return err.message.toLowerCase().includes("password")
                })
                // Do Api có khi bị lỗi trả về sai field nên tạm thời không kiểm tra theo field mà kiểm tra message có email hoặc pass ko để xác định field bị lỗi


                if (emailValidation.length !== 0) {
                    signupForm.querySelector('#signupEmail+.error-message span').textContent = emailValidation[0].message
                    signupEmail.closest('.form-group').classList.add('invalid')
                } else {
                    signupEmail.closest('.form-group').classList.remove('invalid')
                }

                if (passwordValidation.length !== 0) {
                    signupForm.querySelector('#signupPassword+.error-message span').textContent = passwordValidation[0].message
                    signupPassword.closest('.form-group').classList.add('invalid')
                } else {
                    signupPassword.closest('.form-group').classList.remove('invalid')
                }
                break;
            case "EMAIL_EXISTS":

                signupEmail.closest('.form-group').classList.add('invalid')
                signupForm.querySelector('#signupEmail+.error-message span').textContent = error.response.data.error.message
                break

            default:
                break;
        }
    }
}

export default signup
