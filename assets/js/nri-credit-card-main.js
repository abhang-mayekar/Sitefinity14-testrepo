  $(document).ready(function() {
            $('.yes_journey').on('click', function() {
                $('.git_main_form_selection_wrapper').addClass('d-none');
				$('.get_in_touch_left_form').addClass('yes_journey_setup');
                $('.step1_image').addClass('d-none');
                $('.step_2_video').removeClass('d-none');
                $('.yes_journey_wrapper').removeClass('d-none');
                $('.yes_journey_wrapper').addClass('from-left');
            });
			
			$('#yes_journey_btn').on('click', function() {
				event.preventDefault()
                $('.get_intouch_grid_Wrapper').addClass('yes_journey_last_step');
                
                $('.get_in_touch_right').addClass('d-none');
                $('.git_steppr_wrapper').addClass('d-none');
                $('.step1_head').addClass('d-none');
                $('.last_step_wrapper').removeClass('d-none');
                $('.last_step_wrapper').addClass('from-left');
                $('.yes_journey_wrapper').addClass('d-none');
            });
			
			$('.no_journey').on('click', function() {
                $('.git_main_form_selection_wrapper').addClass('d-none');
				$('.get_in_touch_left_form').addClass('no_journey_setup');
                $('.step1_image').addClass('d-none');
                $('.step_2_video').removeClass('d-none');
                $('.no_journey_wrapper').removeClass('d-none');
                $('.no_journey_wrapper').addClass('from-left');
            });
						
			$('#yes_journey_existing_customer_link').on('click', function() {
				
				$('.git_main_form_selection_wrapper').removeClass('d-none');
				$('.get_in_touch_left_form').removeClass('yes_journey_setup');
                $('.step1_image').removeClass('d-none');
                $('.step_2_video').addClass('d-none');
                $('.yes_journey_wrapper').addClass('d-none');
                $('.yes_journey_wrapper').removeClass('from-left');
				
            });	
			
			$('#no_journey_existing_customer_link').on('click', function() {
                $('.git_main_form_selection_wrapper').removeClass('d-none');

                $('.step1_image').removeClass('d-none');
                $('.get_in_touch_left_form').removeClass('no_journey_setup');
                $('.step_2_video').addClass('d-none');
                $('.no_journey_wrapper').addClass('d-none');
                $('.no_journey_wrapper').removeClass('from-left');
            });
									
			$('#no_journey_btn').on('click', function() {
      event.preventDefault();
            });
			
			$('#rotate_cc_id').click(function() {
                $('.reserve_animation1').toggleClass('reserve_rotate');
            });	
			$('#rotate_magnus1_cc_id').click(function() {
                $('.magnus_animation1').toggleClass('reserve_rotate');
            });
		
			$('#rotate_cc_id2').click(function() {
                $('.reserve_animation2').toggleClass('reserve_rotate');
            });	
			$('#rotate_magnus2_cc_id').click(function() {
                $('.magnus_animation2').toggleClass('reserve_rotate');
            });

			$('#rotate_cc_id3').click(function() {
                $('.reserve_animation3').toggleClass('reserve_rotate');
            });	
			$('#rotate_magnus3_cc_id').click(function() {
                $('.magnus_animation3').toggleClass('reserve_rotate');
            });




            // Inline Page js start

            $('#nri-overlay').show();
            $('#nri-popup').show();
            $('#nri-closePopup').click(function() {
                $('#nri-overlay').hide();
                $('#nri-popup').hide();
            });

            /* click to Scroll */
            $('.bnrscroll').click(function() {
                $('html, body').animate({
                  scrollTop: $("#compare_section").offset().top
              }, 1000)
            });/* click to Scroll end*/


            // Inline Page js end


            // Forex card js start 
            $(".axisWrap ").hasClass("forexcard") && (forexAccordian(),
            forexCharm(),
            $(".js_mobilecardtab").length && windowWidth < 768 && mobilecardtab())
            // Forex card js end 



        });
	let index = 1;
let filters = {};

// Function to add event listeners
const git_dropdown_on = (listener, query, fn) => {
    document.querySelectorAll(query).forEach(item => {
        item.addEventListener(listener, el => {
            fn(el);
        });
    });
};

// Event listener for clicking on the select button
git_dropdown_on('click', '.selectBtn', item => {
    const next = item.target.nextElementSibling;
    const isOpen = next.classList.contains('toggle');

    closeAllSelects();

    if (!isOpen) {
        next.classList.toggle('toggle');
        next.style.zIndex = index++;
    }
});

// Event listener for clicking on an option
git_dropdown_on('click', '.option', item => {
    const options = item.target.parentElement.querySelectorAll('.option');
    options.forEach(option => {
        option.classList.remove('dropdown_selected');
    });
    item.target.classList.add('dropdown_selected');
    item.target.parentElement.classList.remove('toggle');

    const parent = item.target.closest('.git_dropdown_select').querySelector('.selectBtn');
    const type = item.target.getAttribute('data-type');
    parent.setAttribute('data-type', type);
    parent.innerHTML = `<span>${item.target.innerText}</span>`;

    filters[type] = item.target.innerText;
    filterResults();
});

// Function to close all selects
function closeAllSelects() {
    document.querySelectorAll('.selectDropdown').forEach(dropdown => {
        dropdown.classList.remove('toggle');
    });
}

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.matches('.selectBtn') && !e.target.matches('.option')) {
        closeAllSelects();
    }
});



// Function to filter results and update the number of results found
function filterResults() {
    const results = document.querySelectorAll('.result_data_Wrapper');
    let visibleCount = 0;

    results.forEach(result => {
        let isVisible = true;
        for (let key in filters) {
            if (result.getAttribute(`data-${key}`) !== filters[key]) {
                isVisible = false;
                break;
            }
        }
        if (isVisible) {
            result.style.display = 'flex';
            visibleCount++;
        } else {
            result.style.display = 'none';
        }
    });

    document.querySelector('.no_of_results_head').innerText = `${visibleCount} Results Found`;
}
		
var swiper = new Swiper(".product-Related-slider", {
    spaceBetween: 10,
    grabCursor: true,
    slidesPerView: 3,


    breakpoints: {
        0: {
            slidesPerView: 1.2,
            spaceBetween: 10,
            slidesOffsetBefore: 20,
        },
        767: {
            slidesPerView: 2.2,
            spaceBetween: 20,
            slidesOffsetBefore: 30,
        },
        992: {
            slidesOffsetBefore: 0,
            slidesPerView: 3,
            spaceBetween: 20,
        },


    },

});

document.addEventListener('DOMContentLoaded', function () {
      var dropdown1 = document.getElementById('filter1');

      function applyFilter(dropdown) {
        var selectedItem = dropdown.querySelector('.selected-item');
        var options = dropdown.querySelector('.custom-options');
        var optionsList = options.querySelectorAll('li');
        var boxes = document.querySelectorAll('.box');

        selectedItem.addEventListener('click', function () {
          options.style.display = (options.style.display === 'block') ? 'none' : 'block';
        });

        optionsList.forEach(function (option) {
          option.addEventListener('click', function () {
            var filterValue = this.getAttribute('data-filter');

            boxes.forEach(function (box) {
              if (filterValue === 'all' || box.classList.contains(filterValue)) {
                box.style.display = 'block';
              } else {
                box.style.display = 'none';
              }
            });

            selectedItem.textContent = this.textContent;
            options.style.display = 'none';
          });
        });
      }

      applyFilter(dropdown1);
    });

    document.addEventListener('DOMContentLoaded', function () {
      var dropdown2 = document.getElementById('filter2');

      function applyFilter(dropdown) {
        var selectedItem = dropdown.querySelector('.selected-item1');
        var options = dropdown.querySelector('.custom-options1');
        var optionsList = options.querySelectorAll('li');
        var boxes = document.querySelectorAll('.box1');

        selectedItem.addEventListener('click', function () {
          options.style.display = (options.style.display === 'block') ? 'none' : 'block';
        });

        optionsList.forEach(function (option) {
          option.addEventListener('click', function () {
            var filterValue = this.getAttribute('data-filter');

            boxes.forEach(function (box1) {
              if (filterValue === 'all' || box1.classList.contains(filterValue)) {
                box1.style.display = 'block';
              } else {
                box1.style.display = 'none';
              }
            });

            selectedItem.textContent = this.textContent;
            options.style.display = 'none';
          });
        });
        optionsList[0].click();
      }

      applyFilter(dropdown2);
    });


    document.addEventListener('DOMContentLoaded', function () {
      var dropdown3 = document.getElementById('filter3');

      function applyFilter(dropdown) {
        var selectedItem = dropdown.querySelector('.selected-item2');
        var options = dropdown.querySelector('.custom-options2');
        var optionsList = options.querySelectorAll('li');
        var boxes = document.querySelectorAll('.box2');

        selectedItem.addEventListener('click', function () {
          options.style.display = (options.style.display === 'block') ? 'none' : 'block';
        });

        optionsList.forEach(function (option) {
          option.addEventListener('click', function () {
            var filterValue = this.getAttribute('data-filter');

            boxes.forEach(function (box2) {
              if (filterValue === 'all' || box2.classList.contains(filterValue)) {
                box2.style.display = 'block';
              } else {
                box2.style.display = 'none';
              }
            });

            selectedItem.textContent = this.textContent;
            options.style.display = 'none';
          });
        });
        optionsList[0].click();
      }

      applyFilter(dropdown3);
    });




var swiper = new Swiper(".forex_card_slider_Wrapper", {
    spaceBetween: 30,
    grabCursor: true,
    slidesPerView: 4,


    breakpoints: {
        0: {
            slidesPerView: 1.5,
            spaceBetween: 30,
            slidesOffsetBefore: 20,
            slidesOffsetAfter: 20,
        },
        767: {
            slidesPerView: 2.2,
            spaceBetween: 20,
            slidesOffsetBefore: 30,
        },
        992: {
            slidesOffsetBefore: 0,
            slidesPerView: 4,
            spaceBetween: 30,
        },


    },

});

document.querySelectorAll(".cal_custom_drop").forEach(dropdown => {
  let optionMenu = dropdown.querySelector(".select-menu"),
      selectBtn = optionMenu.querySelector(".select-btn"),
      options = optionMenu.querySelectorAll(".option"),
      sBtn_text = optionMenu.querySelector(".sBtn-text");

  selectBtn.addEventListener("click", () => {
      optionMenu.classList.toggle("active");
  });

  options.forEach(option => {
      option.addEventListener("click", () => {
          let t = option.querySelector(".option-text").innerText;
          sBtn_text.innerText = t;
          options.forEach(opt => {
              opt.classList.remove("selected_option");
          });
          option.classList.add("selected_option");
          optionMenu.classList.remove("active");
      });
  });
});

$('#accordionExample .card-header').click(function() {
  $('#accordionExample .card').removeClass('custom-class');
  $(this).closest('.card').addClass('custom-class');
});

    //   $('#datepicker').datepicker({
    //     format: 'mm/dd/yyyy',
    //     todayHighlight: true,
    //     autoclose: true
    // });
document.addEventListener('DOMContentLoaded', function() {
var dropdown = document.querySelector('.filterDropdownWrap .select-menu .select-btn');
var options = document.querySelectorAll('.filterDropdownWrap .select-menu .option');
var cards = document.querySelectorAll('.filterDropdownWrap .pd-tab-pane');

function filterCards(selectedYear) {
  cards.forEach(card => {
      if (card.getAttribute('data-type') === selectedYear) {
          // card.style.display = 'block';
          card.classList.add("showYearCard")
      } else {
          // card.style.display = 'none';
          card.classList.remove("showYearCard")
      }
  });

}

options.forEach(option => {
  option.addEventListener('click', function() {
      var selectedText = this.querySelector('.filterDropdownWrap .option-text').innerText;
      document.querySelector('.filterDropdownWrap .select-btn .sBtn-text').innerText = selectedText;
      filterCards(selectedText);
  });
});

var initialSelectedYear = document.querySelector('.filterDropdownWrap .select-btn .sBtn-text').innerText;
filterCards(initialSelectedYear);
});

document.getElementById("offering-tab1").addEventListener("click", moveToFirst);
document.getElementById("offering-tab2").addEventListener("click", moveToTwo);
function moveToFirst() {
document.getElementById("offering-slide").className = 'move-to-first';
updateTabSelection("offering-tab1");
}

function moveToTwo() {
document.getElementById("offering-slide").className = 'move-to-second';
updateTabSelection("offering-tab2");
}

// document.getElementById(selectedTabId).className = 'tab selected';









// Forex card js start
var windowWidth = $(window).width()
  , windowHeight = $(window).height();
function forexAccordian() {
    $(document).on("click", ".thsSholdHelpWrap .accord-head", function() {
        $(this).hasClass("active") ? $(this).removeClass("active").next(".accord-body").slideUp(300) : ($(".thsSholdHelpWrap .accord-head").removeClass("active"),
        $(".thsSholdHelpWrap .accord-body").slideUp(300),
        $(this).addClass("active").next(".accord-body").slideDown(300))
    })
}
function forexCharm() {
    $(document).on("mouseenter", ".forexCharmIcon", function() {
        $(this).parent(".forexCharm").stop(!0, !0).addClass("forexCharmActive")
    }),
    $(document).on("mouseleave", ".forexCharm", function() {
        $(this).removeClass("forexCharmActive").stop(!0, !0)
    }),
    $(document).on("click", ".forexCharmIcon", function() {
        $(this).parent(".forexCharm").toggleClass("forexCharmActive")
    })
}
function mobilecardtab() {
    $(document).on("click", ".js_mobilecardtab .resBox", function() {
        var card = $(this).attr("fortab");
        $(this).addClass("active").siblings().removeClass("active"),
        "Trave_withforex" == card && ($(".wrapOne").addClass("active"),
        $(".wrapTwo, .wrapThr").removeClass("active")),
        "Trave_withdebit" == card && ($(".wrapTwo").addClass("active"),
        $(".wrapOne, .wrapThr").removeClass("active")),
        "Trave_withimportant" == card && ($(".wrapThr").addClass("active"),
        $(".wrapTwo").removeClass("active"));
        var $this = $(this)
          , scrollContLeft = $($this).parents(".js_mobilecardtab").scrollLeft()
          , leftscroll = $($this).position().left + scrollContLeft;
        $($this).parents(".js_mobilecardtab").animate({
            scrollLeft: leftscroll
        }, 500)
    })
}


// if($(window).width() >= 992){
// $(".travelForex .owl-carousel").owlCarousel({
// items: 3,
// loop: false,
// autoplay: false,
// autoplayTimeout: 3000,
// autoplayHoverPause: true,
// nav: true,
// navText: ["",""]
// });
// }
// if($(window).width() < 991){
// $(".travelForex .owl-carousel").owlCarousel({
// items: 1,
// loop: false,
// autoplay: false,
// autoplayTimeout: 3000,
// autoplayHoverPause: true,
// nav: true,
// navText: ["",""]
// });
// }

// Forex card js end 




// Modal popup js
const modalPopup = document.getElementById("exampleModal");
const closeBtnPopup = document.getElementById("closeModal");
const openBtnsPopup = document.querySelectorAll(".openModal");

// Open modal (Bootstrap style)
openBtnsPopup.forEach(btn => {
  btn.addEventListener("click", () => {
    modalPopup.style.display = "block"; // ensure visible for transition
    setTimeout(() => modalPopup.classList.add("show"), 10); // trigger animation
  });
});

// Close modalPopup
closeBtnPopup.addEventListener("click", () => {
  modalPopup.classList.remove("show");
  modalPopup.addEventListener("transitionend", function handler() {
    if (!modalPopup.classList.contains("show")) modalPopup.style.display = "none";
    modalPopup.removeEventListener("transitionend", handler);
  });
});

// Close on backdrop click
window.addEventListener("click", (e) => {
  if (e.target === modalPopup) {
    modalPopup.classList.remove("show");
    modalPopup.addEventListener("transitionend", function handler() {
      if (!modalPopup.classList.contains("show")) modalPopup.style.display = "none";
      modalPopup.removeEventListener("transitionend", handler);
    });
  }
});


// inline footer js
function targetPageParams() {
    return {
        "at_property": "ace7261c-7e01-482a-47b6-bb1a5ec30863"
    };
}