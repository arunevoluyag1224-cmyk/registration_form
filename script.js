const form=document.querySelector(".form")
const username=document.querySelector(".username")
const email=document.querySelector(".email")
const password=document.querySelector(".password")
const cpassword=document.querySelector(".cpassword")

function registeration(event){
    const usernamevalue=username.value.trim()
    const emailvalue=email.value
    const passwordvalue=password.value
    const cpasswordvalue=cpassword.value

    if(!username || !email || !password ||cpassword ){
        alert("required")
    }

}
