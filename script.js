const form = document.getElementById('contactForm');

if(form){

    form.addEventListener('submit', function(e){

        e.preventDefault();

        const successMessage =
        document.getElementById('success-message');

        successMessage.style.display = 'block';

        form.reset();

    });

}