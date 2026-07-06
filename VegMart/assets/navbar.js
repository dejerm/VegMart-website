const navbarLinkContainer = document.querySelector("#navbarLinkContainer");
const navbarIconContainer = document.querySelector("#navbarIconContainer");
const shadow = document.querySelector("#shadow");
const navbarExit = document.querySelector("#navbar-close");

navbarIconContainer.addEventListener("click", function(){
    navbarLinkContainer.classList.toggle("active");
    shadow.classList.toggle('active');
});

// Making it in a way that when you click anywhere in the shadow the shadow will work
shadow.addEventListener('click', function(e){
    navbarLinkContainer.classList.remove("active");
    shadow.classList.remove('active');
 });

navbarExit.addEventListener("click", function(){
    navbarLinkContainer.style.display = 'none';
    shadow.style.display = 'none';
});
