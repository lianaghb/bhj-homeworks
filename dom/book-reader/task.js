const text = document.getElementById('book');
const fontSizeControls = document.querySelectorAll('.book__control_font-size .font-size');

const classesFonts = ['book_fs-small', 'book_fs-big'];

const classesValues = {
    small : 'book_fs-small',
    big : 'book_fs-big',
};

fontSizeControls.forEach(control => {
    control.addEventListener('click', (e) => {
        e.preventDefault();

        fontSizeControls.forEach(button => {
            button.classList.remove('font-size_active')
        });

        control.classList.add('font-size_active');

        book.classList.remove(...classesFonts);

        const size = control.dataset.size;
        if (size && classesValues[size]) {
            book.classList.add(classesValues[size]);
        }
    });
});