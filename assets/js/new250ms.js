var winWidth = $(window).width();
var winHeight = $(window).height();
$(document).ready(function () {
  scrollToTop();
  bannerslider();
  ultimatesalaryaccount();
  offerbannerslider();
  ourproductslider();
  ultimatesalaryaccountSlider();
  formValidation();
  tabSwitch();
  // IOCLcustomScrollbar();
  quiz();
  stickymenu();
  scrolltodiv();
  faq();
  modal();
  discountslider();
  speedbankingtabs();


  if (winWidth <= 991) {
    mobileStickyMenu();
  }
});
function scrollToTop() {
  window.scrollTo(0, 0);
}

function modal() {
  $(".modal-toggle").on("click", function (e) {
    e.preventDefault();
    $(".modal").toggleClass("is-visible");
    $("body").toggleClass("overflow-remove");
  });
}

function lazyLoadImgs() {
  var lazy = [];
  registerListener("load", setLazy);
  registerListener("load", lazyLoad);
  registerListener("scroll", lazyLoad);
  registerListener("resize", lazyLoad);
  registerListener("click", lazyLoad);

  function setLazy() {
    lazy = document.getElementsByClassName("lazy");
  }

  function lazyLoad() {
    for (var i = 0; i < lazy.length; i++) {
      if (isInViewport(lazy[i])) {
        if (lazy[i].getAttribute("data-src")) {
          lazy[i].src = lazy[i].getAttribute("data-src");
          lazy[i].removeAttribute("data-src");
        }
      }
    }
    cleanLazy();
  }

  function cleanLazy() {
    lazy = Array.prototype.filter.call(lazy, function (l) {
      return l.getAttribute("data-src");
    });
  }

  function isInViewport(el) {
    var rect = el.getBoundingClientRect();

    return (
      rect.bottom >= 0 &&
      rect.right >= 0 &&
      rect.top <=
        (window.innerHeight || document.documentElement.clientHeight) &&
      rect.left <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  function registerListener(event, func) {
    if (window.addEventListener) {
      window.addEventListener(event, func);
    } else {
      window.attachEvent("on" + event, func);
    }
  }
}

function bannerslider() {
  $(".bannerslider").owlCarousel({
    items: 1,
    autoplaySpeed: 2000,
    autoplay: true,
    loop: true,
    dots: true,
    navigation: false,
  });
}

function scrolltodiv() {
  const sections = document.querySelectorAll("section");

  const navLi = document.querySelectorAll(".stickymenuwrap ul li");
  window.onscroll = () => {
    var current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 60) {
        current = section.getAttribute("id");
      }
    });

    navLi.forEach((li) => {
      li.classList.remove("active");
      if (li.classList.contains(current)) {
        li.classList.add("active");
        var selectedLi = document.querySelector("ul li.active").innerHTML;
        document.querySelector(".mobileDropdown").innerHTML = selectedLi;
      }
    });
  };
}

function offerbannerslider() {
  $(".offerbannerslider ").owlCarousel({
    loop: true,
    margin: 10,
    items: 1,
    dots: true,
    navigation: false,
    autoplaySpeed: 2000,
    autoplay: true,
  });
}

function ourproductslider() {
  if (winWidth > 768) {
    $("#ourproductslider").owlCarousel({
      loop: true,
      margin: 10,
      dots: false,
      items: 3,
      responsiveClass: true,
      responsive: {
        768: {
          items: 2,
          nav: false,
        },
        1000: {
          items: 3,
          nav: true,
          loop: false,
        },
      },
    });
  }
}

function preoffertabsSwiper() {
  var swiper;
  if (winWidth < 768) {
    swiper = new Swiper(".preapprovedoffers .swiper-tabs", {
      slidesPerView: 3.5,
      spaceBetween: 12,
      speed: 1000,
      navigation: {
        nextEl: ".swiper-button-next-1",
        prevEl: ".swiper-button-prev-1",
      },
      breakpoints: {
        320: {
          slidesPerView: 1.8,
        },
        414: {
          slidesPerView: 2.3,
        },
      },
    });
  }
}

function speedbankingtabsSwiper() {
  var swiper;
  if (winWidth < 768) {
    swiper = new Swiper(".speedbanking .swiper-tabs", {
      slidesPerView: 3.5,
      spaceBetween: 12,
      speed: 1000,
      navigation: {
        nextEl: ".swiper-button-next-2",
        prevEl: ".swiper-button-prev-2",
      },
      breakpoints: {
        320: {
          slidesPerView: 1.1,
        },
        414: {
          slidesPerView: 1.3,
        },
        576: {
          slidesPerView: 1.8,
        },
      },
    });
  }
}

function speedbankingtabs() {
  if (winWidth < 768) {
    $("#speedbanking-tabs").owlCarousel({
      margin: 0,
      dots: false,
      nav: true,
      items: 1,
    });
  }
}

function ultimatesalaryaccountSlider() {
  if (winWidth < 768) {
    $("#ultimasalaryaccount-tabs-swiper").owlCarousel({
      loop: false,
      margin: 8,
      dots: false,
      nav: true,
      items: 2,
      responsiveClass: true,
      stagePadding: 6,
      responsive: {
        0: {
          items: 2,
          nav: true,
        },
        575: {
          items: 2,
          nav: true,
        },
      },
    });
  }
}

function faq() {
  $(document).on("click", ".accordLinks", function (e) {
    e.stopPropagation();

    if ($(this).hasClass("active")) {
      $(this).removeClass("active");
      $(this).next(".accordDesc").slideUp(300);
    } else {
      $(".accordLinks").removeClass("active");
      $(".accordDesc").slideUp(300);
      $(this).addClass("active");
      $(this).next(".accordDesc").slideDown(300);
    }
  });

  $(".faq1 .accordItem").slice(0, 5).show();

  $("#loadMore1").on("click", function (e) {
    e.preventDefault();
    $(".faq1 .accordItem:hidden").slice(0, 3).slideDown();
    if ($(".faq1 .accordItem:hidden").length == 0) {
      $(".btn-wrapper").css("display", "none");
    }
  });
}

var emailRegExp = "^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$";

function formValidation() {
  $(".submitbtn").on("click", function (e) {
    e.preventDefault();
    if ($(".email").val() == "") {
      $(".error").show().text("This field required");
    } else if (!$(".email").val().match(emailRegExp)) {
      $(".error").show().text("Valid email required");
    } else {
      $(".error").hide();
    }
  });
}

function tabSwitch() {
  $(document).on("click", ".tabWrap .tab-link", function () {
    var tabs = $(this).attr("data-target");
    $(this).parents(".swiper").find(".tab-link").removeClass("active");
    $(this).addClass("active");
    $(this)
      .parents(".swiper")
      .siblings("div#" + tabs + "")
      .addClass("active");
    $(this)
      .parents(".swiper")
      .siblings("div:not(#" + tabs + ")")
      .removeClass("active");
  });
}


function IOCLcustomScrollbar() {
  // $(window).on("load", function () {
    $(".Exclusive-Rates-wrap").mCustomScrollbar();
    $(".importUpdate").mCustomScrollbar();
    $(".quiz-answer-wrap").mCustomScrollbar();
    $('.no-scroller').mCustomScrollbar("destroy");
  // });
}

function ultimatesalaryaccount() {
  $(".accordDesc ul.expandible").each(function () {
    var $ul = $(this),
      $lis = $ul.find("li:gt(4)"),
      isExpanded = $ul.hasClass("expanded");
    $lis[isExpanded ? "show" : "hide"]();
    if ($lis.length > 0) {
      $ul.append(
        $(
          '<li class="expand"><span>' +
            (isExpanded ? "Show Less" : "Show More") +
            "</span></li>"
        ).click(function (event) {
          var isExpanded = $ul.hasClass("expanded");
          event.preventDefault();
          $(this).text(isExpanded ? "Show More" : "Show Less");
          $ul.toggleClass("expanded");
          $lis.toggle();
        })
      );
    }
  });

  $(".ultimasalaryaccount .faqs-tabs-container").each(function () {
    var $tabscontainer = $(this),
      $accordItem = $tabscontainer.find(".accordItem:gt(2)"),
      isExpanded = $tabscontainer.hasClass("expanded");
    $accordItem[isExpanded ? "show" : "hide"]();
    if ($accordItem.length > 0) {
      $tabscontainer.append(
        $(
          '<div class="btn-wrapper"><a class="btn-default btn-primary loadmorelink expand"><span>' +
            (isExpanded ? "Show Less" : "Show More") +
            "</span></a></div>"
        ).click(function (event) {
          var isExpanded = $tabscontainer.hasClass("expanded");
          event.preventDefault();
          $(this).html(
            '<a class="btn-default btn-primary loadmorelink expand"><span>' +
              (isExpanded ? "Show More" : "Show Less") +
              "</span></a>"
          );
          $tabscontainer.toggleClass("expanded");
          $accordItem.toggle();
        })
      );
    }
  });
}

function slider_marquee() {
  let offerSwiper = new Swiper(".offer--swiper", {
    spaceBetween: 0,
    centeredSlides: true,
    speed: 10000,
    autoplay: {
      delay: 1,
    },
    loop: true,
    slidesPerView: "auto",
    allowTouchMove: false,
    disableOnInteraction: true,
    freeMode: true,
  });

  $(".offer--swiper").mouseenter(function () {
    offerSwiper.autoplay.stop();
    console.log("slider stopped");
  });

  $(".offer--swiper").mouseleave(function () {
    offerSwiper.autoplay.start();
    console.log("slider started again");
  });
}

function discountslider() {
  $(".discount-wrap").owlCarousel({
    loop: true,
    margin: 10,
    items: 1,
    dots: false,
    navigation: false,
    autoplay: true,
    smartSpeed: 5000,
  });
}

function quiz() {
  var finalcount = $(".finalcount").text();
  var initialcount = $(".intialcount").text();

  $(".nextbtn").click(function () {
    if (initialcount < finalcount) {
      $(this).parents(".questionwrap").hide().next().show().removeClass("hide");
      initialcount++;
      console.log(initialcount + "" + finalcount);
      $("span.intialcount").text(initialcount);
    }
    if (initialcount == finalcount) {
      $(".nextbtn").html("Submit");
    } else {
      $(".nextbtn").html("Next");
    }
  });
}

$(".questionwrap").hide();

$(".questionwrap").first().show();

$(".quizwrap").find(".nextbtn").prop("disabled", true);
$(".questionwrap").each(function (index) {
  $(".radiobtnwrap input").on("click", function () {
    if ($(this).hasClass("correct")) {
      $(this).parents(".radiobtnwrap").addClass("ansTrue");
      $(this)
        .parents(".radiobtnwrap")
        .siblings()
        .find("input")
        .prop("disabled", true);
      $(this)
        .parents(".questionwrap")
        .find(".btnwrap")
        .find(".nextbtn")
        .prop("disabled", false);
    } else {
      $(this).parents(".radiobtnwrap").addClass("ansFalse");
      $(this)
        .parents(".radiobtnwrap")
        .siblings()
        .find("input")
        .prop("disabled", true);
      $(this)
        .parents(".questionwrap")
        .find(".btnwrap")
        .find(".nextbtn")
        .prop("disabled", false);
    }
  });
});

function stickymenu() {
  var stickyOffset = $(".stickymenuwrap").offset().top;

  $(window).scroll(function () {
    var sticky = $(".stickymenuwrap"),
      scroll = $(window).scrollTop();

    if (scroll >= stickyOffset) {
      sticky.addClass("fixed");
    } else {
      sticky.removeClass("fixed");
    }
  });
}

function mobileStickyMenu() {
  $(document).on("click", ".mobileDropdown", function () {
    $(this).toggleClass("open");
    $(this).siblings(".menu-list").toggleClass("open");
  });
  $(document).on("click", ".menu-list.open li a", function () {
    var selectedData = $(this).parent("li").html();
    $(".mobileDropdown").html(selectedData);
    $(".mobileDropdown").removeClass("open");
    $(".menu-list.open").removeClass("open");
  });
}

window.dataLayer = window.dataLayer || [];

function gotoLink(ctrl) {

  var eventCategory = $(ctrl).data("eventcategory");

  var eventAction = $(ctrl).data("eventaction");

  var eventLabel = $(ctrl).data("eventlabel");

  var event = $(ctrl).data("event");

  //Check whether eventLabel value contains simple value or URL.

  //If URL, then append full URL if not

  if (eventLabel.startsWith("/") || eventLabel.startsWith("http")) {

      if (eventLabel.indexOf(window.location.host) > -1 || eventLabel.indexOf("www.axisbank.com") > -1 || eventLabel.indexOf("http") > -1)

      { }

      else {

          eventLabel = window.location.protocol + "//" + window.location.host + eventLabel;

      }
  }

  window.dataLayer.push({

      'eventCategory': eventCategory,

      'eventAction': eventAction,

      'eventLabel': eventLabel,

      'event': event

  });

}
