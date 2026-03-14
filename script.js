// product card 1 swiper 
var swiper = new Swiper('.product-cardd', {
    loop: true,
    grabCursor: true,
    spaceBetween: 25,

    // Default parameters (Mobile first)
    slidesPerView: 1.2, // Shows a peek of the next card
    slidesPerGroup: 1,

    pagination: {
        el: '.cardd-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.cardd-next',
        prevEl: '.cardd-prev',
    },

    // Responsive breakpoints
    breakpoints: {
        // When window width is >= 480px (Large Phones)
        480: {
            slidesPerView: 2,
            slidesPerGroup: 1,
            spaceBetween: 20
        },
        // When window width is >= 768px (Tablets)
        768: {
            slidesPerView: 3,
            slidesPerGroup: 1,
            spaceBetween: 25
        },
        // When window width is >= 1024px (Desktop)
        1024: {
            slidesPerView: 4,
            slidesPerGroup: 2,
            spaceBetween: 30
        }
    }
});

// <!-- testimonials -->
var swiper = new Swiper('.testimoni', {
    // Default mobile settings (0px to 767px)
    slidesPerView: 1,
    slidesPerGroup: 1,
    spaceBetween: 20,
    loop: true,
    grabCursor: true,

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    pagination: {
        el: '.testimoni-pagination',
        clickable: true,
    },

    navigation: {
        nextEl: '.testimoni-next',
        prevEl: '.testimoni-prev',
    },

    // Responsive breakpoints
    breakpoints: {
        // When window width is >= 768px (Tablets)
        768: {
            slidesPerView: 2,
            slidesPerGroup: 2,
            spaceBetween: 30,
        },
        // When window width is >= 1024px (Desktops)
        1024: {
            slidesPerView: 3,
            slidesPerGroup: 3,
            spaceBetween: 38,
        }
    }
});

let email = document.querySelector("#emaill");
let form = document.querySelector("form");
form.addEventListener("submit", function (dets) {
    dets.preventDefault();
    document.querySelector("#emailError").textContent = "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let emailans = emailRegex.test(email.value);
    let isValid = true;
    if (!emailans) {
        document.querySelector("#emailError").textContent = "Email is not valid";
        isValid = false;

    };
    if (isValid) {
        document.querySelector("#successmsg").textContent = "Subscribed Succesfully";
        form.reset();
    };
});