document.querySelectorAll('.rotator').forEach(rotator =>
    {
        let manyRotators = Array.from(rotator.querySelectorAll('.rotator__case'));
        let index = manyRotators.findIndex(el => {
            el.classList.contains('rotator__case_active');
        });

        if (index === -1) {
            index = 0;
            manyRotators[0].classList.add('rotator__case_active');
        }

        setInterval(() => {
            manyRotators[index].classList.remove('rotator__case_active');
            index = (index + 1) % manyRotators.length;
            manyRotators[index].classList.add('rotator__case_active');
        }, 1000);
    }
)