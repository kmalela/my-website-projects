 // 1. Task 2: Show More/Less using slideToggle
    $('.show-more-btn').click(function() {
        $(this).siblings('.extra-details').slideToggle();
        $(this).text($(this).text() === 'Show More' ? 'Show Less' : 'Show More');
    });

    // 2. Task 3 & 4: Form Validation & Success Message
    $('#regForm').submit(function(e) {
        e.preventDefault();
        
        let adm = $('#adm').val();
        let name = $('#name').val();
        let email = $('#email').val();

        if (adm === "" || name === "" || email === "") {
            alert("All fields are required!");
        } else {
            $('#success-msg').fadeIn().text("Registration Successful for " + name + "!");
        }
    });
 // 3. Task 1: Simple Slideshow Logic
    let currentImg = 0;
    const images = [
        'https://via.placeholder.com/1200x400/333',
        'https://via.placeholder.com/1200x400/555',
        'https://via.placeholder.com/1200x400/777'
    ];

    setInterval(() => {
        currentImg = (currentImg + 1) % images.length;
        $('#slideshow-img').attr('src', images[currentImg]);
    }, 3000);