const myForm = document.querySelector("#myForm");
console.log(myForm);

myForm.addEventListener("submit", function(e){
    const name = e.target.name;
    const email = e.target.email;
    const password = e.target.password;
    const confirmPassword = e.target.confirmPassword;

    const nameSpanElement = name.parentElement.querySelector("span");
    const emailSpanElement = email.parentElement.querySelector("span");
    const passwordSpanElement = password.parentElement.querySelector("span");
    const confirmPasswordSpanElement = confirmPassword.parentElement.querySelector("span");

    nameSpanElement.innerText = "";
    emailSpanElement.innerText = "";
    passwordSpanElement.innerText = "";
    confirmPasswordSpanElement.innerText = "";


    if(name.value.trim() == ""){
        nameSpanElement.innerText = "Please enter name";
    }
    if(password.value.trim() == ""){
        passwordSpanElement.innerText = "Enter password";
    }
    if(confirmPassword.value.trim() == "" || confirmPassword.value.trim() != password.value.trim()){
        confirmPasswordSpanElement.innerText = "Password doesn't match. Retry!"
    }

    e.target.name.value = "";
    e.target.email.value = "";
    e.target.password.value = "";
    e.target.confirmPassword.value = "";

})