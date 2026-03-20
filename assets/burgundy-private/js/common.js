 document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, TextPlugin);

    // Smooth scroll setup
    const smoother = ScrollSmoother.create({
        wrapper: ".scroll-wrapper",
        content: ".scroll-content",
        smooth: 3,
        effects: true,
    });
});

// fixed button hide js
var element =  document.querySelector('.fixed_button');
  if (typeof(element) != 'undefined' && element != null)
  {
    document.addEventListener("DOMContentLoaded", function () {
      const fixedButton = document.querySelector(".fixed_button");
      const footer = document.querySelector(".footer");

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              fixedButton.classList.add("hide");
            } else {
              fixedButton.classList.remove("hide");
            }
          });
        },
        {
          root: null,
          threshold: 0, // trigger when any part of the footer is visible
        }
      );

      if (footer) {
        observer.observe(footer);
      }
    });
  }

var element =  document.querySelector('.burgundyExp-slider');
if (typeof(element) != 'undefined' && element != null)
{
  var swiper = new Swiper(".burgundyExp-slider", {
    slidesPerView: 4,
    spaceBetween: 50,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      0: {
        slidesPerView: 1.1,
        spaceBetween: 15,
      },
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2.3,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
      1281: {
        slidesPerView: 4,
        spaceBetween: 30,
      },
      1604: {
        slidesPerView: 4,
        spaceBetween: 50,
      },
    },
  });
}


var element =  document.getElementById('leafletContainer');
if (typeof(element) != 'undefined' && element != null)
{
  fetch("./form-leaflet.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("leafletContainer").innerHTML = data;
  });
}
 