
    let currentIndex = 0;

    const slides = document.querySelectorAll(".slide-image");

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove("active-slide");
            if (i === index) {
                slide.classList.add("active-slide");
            }
        });
    }

    window.changeSlide = function(step) {
        currentIndex += step;
        if (currentIndex >= slides.length) {
            currentIndex = 0;
        } else if (currentIndex < 0) {
            currentIndex = slides.length - 1;
        }
        showSlide(currentIndex);
    };

    
    showSlide(currentIndex);

