const loginForm = document.getElementById("loginForm");
const loginEmail = document.querySelector('#loginEmail');
const loginPassword = document.querySelector('#loginPassword');

async function login(data, loadUserInfo, closeModal) {
    try {
        const res = await axios.post('/api/auth/login', data);
        const spotifyAccessToken = res.data.access_token;

        // Lưu token vào localStorage
        localStorage.setItem('spotifyAccessToken', spotifyAccessToken);
        axios.defaults.headers.common['Authorization'] = `Bearer ${spotifyAccessToken}`;


        // Gọi callback khi login thành công
        loadUserInfo();
        closeModal();

    } catch (error) {

        if (!error.response || !error.response.data) {
            return;
        }

        const { code, details, message } = error.response.data.error;

        switch (code) {
            case "VALIDATION_ERROR":
                const emailValidation = details.filter(err => err.message.includes("email"));
                const passwordValidation = details.filter(err => err.message.toLowerCase().includes("password"));

                // Xử lý lỗi email
                if (emailValidation.length) {
                    loginForm.querySelector('#loginEmail+.error-message span').textContent = emailValidation[0].message;
                    loginEmail.closest('.form-group').classList.add('invalid');
                } else {
                    loginEmail.closest('.form-group').classList.remove('invalid');
                }

                // Xử lý lỗi password
                if (passwordValidation.length) {
                    loginForm.querySelector('#loginPassword+.error-message span').textContent = passwordValidation[0].message;
                    loginPassword.closest('.form-group').classList.add('invalid');
                } else {
                    loginPassword.closest('.form-group').classList.remove('invalid');
                }
                break;

            case "EMAIL_EXISTS":
                loginEmail.closest('.form-group').classList.add('invalid');
                loginForm.querySelector('#signupEmail+.error-message span').textContent = message;
                break;

            case "INVALID_CREDENTIALS":
                loginPassword.closest('.form-group').classList.add('invalid');
                loginForm.querySelector('#loginPassword+.error-message span').textContent = message;
                break;

            default:
                break;
        }
    }
}

export default login;
