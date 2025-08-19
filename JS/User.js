let userDataBefore = document.querySelector('.userDataBefore')
let userDataAfter = document.querySelector('.userDataAfter')
let signOut = document.querySelector('.signOut')
let userData = document.querySelector('.userData')
let getUserName = localStorage.getItem('userName')
let getPassword = localStorage.getItem('password')
if(getUserName && getPassword){
    userDataBefore.style.display = 'none'
    userDataAfter.style.display = 'flex'
    userData.textContent = getUserName
}
else{
    userDataBefore.style.display = 'flex'
    userDataAfter.style.display = 'none'
}
signOut.addEventListener('click', function(e) {
    e.preventDefault(e)
  Swal.fire({
    title: "Log Out",
    text: "Are you sure?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, log me out"
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        title: `Good Bye ${getUserName}`,
        icon: "success",
        timer: 1000,
        showConfirmButton: false
      });

      localStorage.clear();

      setTimeout(() => {
        window.location = "login.html";
      }, 1000);
    }
  });
});
