const reveal = document.querySelectorAll('.reveal');

function showReveal(){
    const windowHeight = window.innerHeight;

    reveal.forEach(el => {
        if (el.classList.contains('reveal_active')) return;

        const rect = el.getBoundingClientRect();
        
        if (rect.top < windowHeight && rect.bottom > 0) {
                el.classList.add('reveal_active');
            }
    });
    
}

window.addEventListener('scroll', showReveal);
window.addEventListener('load', showReveal);
showReveal();