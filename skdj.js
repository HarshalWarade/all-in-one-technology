var swiper = new Swiper(".swiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 3,
        slideShadows: true
    },
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true
    },
    autoplay: {
        delay: 3000, // Delay between slides in milliseconds
        disableOnInteraction: false // Enable autoplay even when user interacts with swiper
    },
    breakpoints: {
        640: {
            slidesPerView: 2
        },
        768: {
            slidesPerView: 1
        },
        1024: {
            slidesPerView: 2
        },
        1560: {
            slidesPerView: 3
        }
    }
});



// first page sliding

// machine
// cutterlower
// water chamber
// turboventilator frp
// frp toilet
// tulsirundavan
// frp connector
// gutter
// gradingfrp
// kundi
// fanshroud
// polycarbonateBase
// doors -- rangit and ek 3 number

