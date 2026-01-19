const navBar = document.querySelector('.header')
const func = document.querySelector('.function')
const btnMenuMobile = document.querySelector('.btn-menu-mobile')
const menuMobile = document.querySelector('.nav-menu-mobile')
const body = document.querySelector('body')

document.addEventListener('scroll', () => {
    const scrollTop = window.scrollY

    if (scrollTop > 10) {
        navBar.classList.add('change-bg-menu')
        func.classList.add('hidden')
    } else {
        navBar.classList.remove('change-bg-menu')
        func.classList.remove('hidden')
    }
}, { passive: true })

btnMenuMobile.addEventListener('click', () => {
    btnMenuMobile.classList.toggle('active')
    menuMobile.classList.toggle('open-mobile-menu')
    body.classList.toggle('no-overflow')
})


