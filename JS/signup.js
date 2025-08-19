let userName = document.getElementById('floatingUserName')
let email = document.getElementById('floatingemail')
let password = document.getElementById('floatingPassword')
let form = document.querySelector('form')
form.addEventListener('submit', function(e){
    e.preventDefault()
    if(userName.value.trim() ==='' || email.value.trim() === ''|| password.value.trim() === ''){
        Toastify({
            text: "❌ Please fill in all fields",
            duration: 3000,
            style:{
                background: "white",
            color:"black",
            }
        }).showToast();
    }
    else{
        localStorage.setItem('userName',userName.value.trim())
        localStorage.setItem('email',email.value.trim())
        localStorage.setItem('password',password.value.trim())
        setTimeout(()=>{
            window.location = 'login.html'
        }, 1000)
    }
})