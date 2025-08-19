let userName = document.getElementById('floatingUserNameLogin')
let password = document.getElementById('floatingPasswordLogin')
let getUserName = localStorage.getItem('userName')
let getPassword = localStorage.getItem('password')
let form = document.querySelector('form')
form.addEventListener('submit', function(e){
    e.preventDefault()
    if(userName.value.trim() ==='' || password.value.trim() === ''){
        Toastify({
            text: "❌ Please fill in all fields",
            duration: 3000,
            style:{
                background: "white",
            color:"black",
            }
        }).showToast();
    }
    else if(getUserName && getUserName.trim() === userName.value.trim()
            && getPassword && getPassword.trim() === password.value.trim())
        {
            Toastify({
                text: `✅ Welcome ${getUserName}`,
                duration: 3000,
                style:{
                    background: "white",
                color:"black",
                }
            }).showToast();    
            setTimeout(()=>{
                window.location = 'index.html'
            }, 1000)
    }
})