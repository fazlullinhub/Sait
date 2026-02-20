document.addEventListener("DOMContentLoaded", function(){
    const btn = document.querySelector('.menu-btn');
    if (btn) {
        btn.addEventListener('click', function(){
            console.log('Click!');
        });
    } else{
        console.warn("not found")
    }
})

document.querySelectorAll('a[href^=a"]'),forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) targetElement.scrollIntoView({ behavior: 'smooth' });
    });
});

const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionheight / 3) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('nav ul li a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#${current}') {
            link.classList.add('active');
        }
    });
});