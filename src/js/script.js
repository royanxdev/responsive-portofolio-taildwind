const hamberger = document.querySelector('#menu_btn');
const dropdown = document.querySelector('#dropdown');

hamberger.addEventListener('click', function() {
    hamberger.classList.toggle('menu_btn-active');
    dropdown.classList.toggle('hidden');
});

window.onscroll = function() {
    const header = document.querySelector('header');
    const fixedNav = header.offsetTop;
    if (window.pageYOffset > fixedNav) {
        header.classList.add('nav_fixed');
    }
    else {
        header.classList.remove('nav_fixed');
    }
}