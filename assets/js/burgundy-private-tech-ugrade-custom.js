Modernizr.Detectizr.detect({ detectScreen: true })

var tl, t2, mySplitText, mySplitText2, chars, chars2 = [];

$(document).ready(function () {
    // if ($('#myVideo').length) {
    //     var v = document.getElementById('myVideo');
    //     // var vv = document.getElementById('vOverlay');
    //     <!-- Auto play, Half volume -->
    //     v.play()
    //     v.volume = 0.5;
    //     v.firstChild.nodeValue = "Play";

    //     <!-- Play, Pause -->
    //     vv.addEventListener('click', function(e) {
    //         if (!v.paused) {
    //             console.log("pause playback");
    //             v.pause();
    //             v.firstChild.nodeValue = 'Pause';
    //         } else {
    //             console.log("start playback")
    //             v.play();
    //             v.firstChild.nodeValue = 'Play';
    //         }
    //     });
    // }


    if ($('.rhsSideBox').length) {
        customScrollF();
    }
    topArrow();
    if ($('.no-touch').length && $('.card').length) {
        mouseMoveCard()
    }

    $('.scrollBox').click(function (e) {
        e.preventDefault();
        $(".onePageSection").moveUp();

        scrollToElement('.nextDiv', 500, 0);
    });

    if ($(window).width() > 991) {
        if ($(".onePageSection").length) {
            $(document).on('click', '.goToTop', function (event) {
                $(".onePageSection").moveTo(1);
            });
        }

    }
    // $(document).on('click', '.ftr3', function(event) {
    //     $(".onePageSection").moveTo(4);
    // });
    // $(document).on('click', '.ftr4', function(event) {
    //     $(".onePageSection").moveTo(5);
    // });
    // $(document).on('click', '.ftr5', function(event) {
    //     $(".onePageSection").moveTo(6);
    // });
    cardBenefits()

    // $(document).on('click', '.sliders .explore', function(event) {
    //     event.preventDefault();
    //     var cuurSlider = $(this).parents('.sliders');
    //     var totSlide = $('.sliders').length;
    //     var thisIndex = $(this).parents('.sliders').index();
    //     var footerContent = $('footer').html();
    //     if ((thisIndex != 1)) {
    //         if($(window).width() < 992){
    //             $('.featuresWrap').hide();
    //         }
    //         else{
    //             $('.featuresWrap').show();

    //         }
    //         cuurSlider.css('top', 0);
    //         cuurSlider.siblings('.sliders').remove();
    //         $('.nextDiv').show();
    //         // if ($(window).scrollTop() > 10) {
    //         $('.insidePage').css('display', 'none');
    //         $('.insidePage:nth-child(' + (thisIndex - 1) + ')').css('display', 'block').addClass('animated slow fadeInUp');
    //         // }
    //         $('body, html').css('overflow-y', 'auto');
    //         $('body').addClass('redirectedPage');
    //         $('.onepage-wrapper').addClass('stopTransform');
    //         $('.onepage-pagination').hide();
    //         $('.contWrap').hide();
    //         cuurSlider.find('.insideWrap').show();
    //         if ((thisIndex) != totSlide) {
    //             if (!cuurSlider.find('.insideWrap').hasClass('shown')) {
    //                 $('.scrollBox').css('display', 'block');
    //                 innerTextAnimate(thisIndex);
    //             };
    //         }
    //         $('.cardWrapper footer').remove();
    //         $('.footer-cover footer').append(footerContent);
    //     }
    // });

    $('.nav-icon1').click(function () {
        $('.contWrap.firstCont').css('display', 'none!important');
        var thisMenu = $(this)
        $(this).toggleClass('open');

        if ($(this).hasClass('open')) {
            $('.featuresWrap').css('opacity', '0');
            $('.overlay').removeClass('slideOutRight');
            $('.overlay').show().addClass('slideInRight animated fast');
            // $('.menus').removeClass('fadeOutRight');
            // for (var i = 0; i < $('.menus').length - 1; i++) {
            //     setTimeout(function() {
            //         $('.menus').eq(i).css('display', 'block').addClass('fadeInRight animated fast');
            //     }, 500 + (i+1*100));
            // };

            $('.menus').each(function (index, el) {
                var thisMenu = $(this);
                var delay = 500 + ((index + 1) * 100);
                setTimeout(function () {
                    thisMenu.css('display', 'block').addClass('fadeInRight animated fast');
                }, delay);
            });
        } else {
            $('.overlay').removeClass('slideInRight');
            $('.overlay').addClass('slideOutRight');
            $('.menus').removeClass('fadeInRight');
            $('.menus').css('display', 'none');
            $('.featuresWrap').css('opacity', '1');
        }
    });

    $('.getAppmnt').click(function (event) {
        $('.popup').removeClass('fadeOutLeft');
        $('.popup').css('display', 'block').addClass('fadeInLeft animated fast');
    });

    $('.close-icon').click(function (event) {
        $('.popup').removeClass('fadeInLeft')
        $('.popup').addClass('fadeOutLeft');
    });
    responsivepopimage();
    navMenuClick();
    footerArrow();

    if ($('.innerPage').length) {
        $('.featuresWrap .ftrBlck').removeClass('animated');
    }

    // if ($('.iphone').length) {
    //     $(document).on('click touchstart', '#clickVideo', function(event) {
    //         event.preventDefault();
    //         // $('#myVideo').get(0).load();
    //         $('#myVideo').get(0).play();
    //     });
    // }
});


$(window).scroll(function (event) {
    var scrollTop = $(window).scrollTop();

    if ($(window).scrollTop() > 10) {
        $('.insidepage').css('display', 'block').addClass('animated slow fadeInUp');
    }
});


$(window).one("load", function () {
    innerTextAnimate();
});


$(window).on('load resize', function (event) {
    // innerTextAnimate();
    setInterval(function () { innerTextAnimate() }, 12000);
    
    // if($('.iphone')){
    //     $('#clickVideo').show();
    // }
    // else{
    //     $('#clickVideo').hide();
    // }

    // if (typeof(Storage) !== "undefined") {
    //     var UpdatedclickedLink = sessionStorage.getItem("sliderToMove");
    // }
    // if ($('video').length) {
    //     videoForResponsive();
    //     $('#clickVideo').trigger('click touchstart');


    // }
    $('.loader').hide();
    // if ($(window).width() > 991) {
    //     $('.featuresWrap').show();
    // } else {
    //     $('.featuresWrap').hide();
    // }
    if ($(".onePageSection").length) {
        $(".onePageSection").onepage_scroll({
            sectionContainer: ".sliders",
            animationTime: 700,
            easing: 'ease',
            loop: false,
            updateURL: false,
            responsiveFallback: 991,
            beforeMove: function (index) {
                $('.sliderTitle span').removeClass('active');
                if ($('.sliders.active').attr('data-index') == 1 && $(window).width() > 991) {
                    $('.featuresWrap').show();
                } else {
                    $('.featuresWrap').hide();
                }
            },
            afterMove: function (index) {
                $('.sliders.active').find('.sliderTitle span').addClass('active')
                // console.log(index);
                // this.el = el;
                // var txt = $('.sliderTitle').text();
                // console.log(this.txt);
                // var contWidth = $('.sliderCont').width();
                // var contHeight = $('.sliderCont').height();
                // var scalableWPercent = (contWidth - (contWidth * (80/100)))/2;
                // var scalableHPercent = (contHeight - (contHeight * (80/100)))/2;
                // $('.sliderCont').css({
                //  right: -scalableWPercent,
                //  bottom: -scalableHPercent
                // });
                // $('.sliderCont').addClass('active');

                // console.log($('.sliders.active').attr('data-index'));

                if ($('.sliders.active').attr('data-index') == 1) {

                    $('.goToTop').fadeOut();


                }
                if ($('.sliders.active').attr('data-index') == 2) {
                    // $('.sliders.active').find('.contWrap').css('display', 'block');
                    $('.goToTop').fadeIn();


                }

                if ($('.sliders.active').attr('data-index') == index) {
                    $('.sliders.active').find('.contWrap').css('display', 'block');
                }

            },
        });
    }



    $('.sliders .bgImg').addClass('animated slow kenburns')
    setTimeout(function () {

        $('.sliderTitle').css('visibility', 'visible').addClass('animated slow fadeInUpFast')
    }, 500);
    setTimeout(function () {
        $('.subTitle').css('visibility', 'visible').addClass('animated slow slideInUpFast')
    }, 1000);
    setTimeout(function () {
        $('.scrollBox').css('visibility', 'visible').addClass('animated fast slideInUpFast')
    }, 2000);

    if ($(window).width() < 992) {

        // $('body').removeAttr('class');
        // $('.sliders').removeAttr('style');
    }


});
function toggleFeaturesWrap() {
    var $wrap = $('.featuresWrap');
    if ($wrap.length) {
        if ($(window).width() > 991) {
            $wrap.show();
        } else {
            $wrap.hide();
        }
    }
}

// Run on load and resize with delay
$(window).on('load resize', function () {
    if ($('.featuresWrap').length > 0) {
        setTimeout(toggleFeaturesWrap, 1000); // 5-second delay
    }
});


$(window).on('resize orientationchange', function (event) {
    // if ($('video').length) {
    //     // if($('.ios').length){
    //     //     $('#myVideo').play();
    //     // }
    //     videoForResponsive()
    // }
    responsivepopimage();
    if ($(window).width() < 992) {
        // $('ul.footerlinks').hide();
        if ($('body').hasClass('disabled-onepage-scroll')) {
            $('.sliders').removeAttr('style');
        }
    }

    if ($('.sliders.active').attr('data-index') == 1 && $(window).width() > 991) {
        $('.featuresWrap').show();
    } else {
        $('.featuresWrap').hide();
    }
});


function videoForResponsive() {
    // if ($(window).width() < 991) {
    //     $('#myVideo').get(0).pause();
    //     // $('#myVideo source').attr('src', '/videos/default-source/default-video-library/supers_rev_mob.mp4');
    //     $('#myVideo source#mp4').attr('src', 'assets/videos/Supers_rev_mob.mp4');
    //     // $('#myVideo source#ogg').attr('src', 'assets/videos/Supers_rev_mob.ogg');
    //     $('#myVideo source#mov').attr('src', 'assets/videos/Supers_rev_mob.mov');
    //     $('#myVideo').get(0).load();
    //     $('#myVideo').get(0).play();
    // } else {
    //     $('#myVideo').get(0).pause();
    //     // $('#myVideo source').attr('src', '/videos/default-source/default-video-library/supers_rev.mp4');
    //     $('#myVideo source#mp4').attr('src', 'assets/videos/Supers_rev.mp4');
    //     // $('#myVideo source#ogg').attr('src', 'assets/videos/Supers_rev.ogg');
    //     $('#myVideo source#mov').attr('src', 'assets/videos/Supers_rev.mov');
    //     $('#myVideo').get(0).load();
    //     $('#myVideo').get(0).play();
    // }
}

function mouseMoveCard() {
    var request = null;
    var mouse = { x: 0, y: 0 };
    var cx = window.innerWidth / 2;
    var cy = window.innerHeight / 2;

    $('body').mousemove(function (event) {

        mouse.x = event.pageX;
        mouse.y = event.pageY;

        cancelAnimationFrame(request);
        request = requestAnimationFrame(update);
    });

    function update() {

        dx = mouse.x - cx;
        dy = mouse.y - cy;

        tiltx = (dy / cy);
        tilty = -(dx / cx);
        radius = Math.sqrt(Math.pow(tiltx, 2) + Math.pow(tilty, 2));
        degree = (radius * 50);
        TweenLite.to(".card", 1, { transform: 'rotate3d(' + tiltx + ', ' + tilty + ', 0, ' + degree + 'deg)', ease: Power2.easeOut });
    }

    $(window).resize(function () {
        cx = window.innerWidth / 2;
        cy = window.innerHeight / 2;
    });
}

// function mouseMoveCard() {
//     (function() {
//   "use strict";

//   var card = $('.card'),
//       // gloss = card.querySelector('.card__gloss'),
//       // content = card.querySelector('.card__content'),
//       width = window.innerWidth,
//       height = window.innerHeight;


//   function init() {
//     bindMouse();

//     // Initial tilt
//     // light(350, -125);
//     tilt(350, -125);    
//   }

//   function bindMouse() {
//     document.addEventListener('mousemove', (event) => {
//       let x = event.clientX - (width / 2),
//           y = event.clientY - (height / 2);

//       // light(x, y);
//       tilt(x, y);
//     });
//   }


//   // function light(x, y) {
//   //   let angle = (Math.atan2(y, x) * 180) / Math.PI - 90;

//   //   gloss.style.background = 'linear-gradient(' + angle + 'deg, rgba(255, 255, 255,' + y / height * .9 + ') 0%, rgba(255, 255, 255, 0) 80%)';    
//   // }

//   function tilt(x, y) {
//     let force = 80,
//         rx = (x / width) * force,
//         ry = (y / height) * -force;

//     card.css("transform" , 'rotateY(' + (rx) + 'deg) rotateX(' + (ry) + 'deg)');    
//     // content.style.transform = 'translateX(' + (rx * .75) + 'px) translateY(' + (ry * .75) + 'px)';
//   }




//   init();

// })();
// }


function cardBenefits() {
    $('.clickPts').eq(0).addClass('active')
    $('.clkPtContWrap').find('.clkPtCont').eq(0).fadeIn(600);
    $(document).on('click', '.clickPts', function (event) {
        event.preventDefault();
        var index = $(this).index();

        $('.clickPts').removeClass('active')
        $(this).addClass('active')

        var cklContWrap = $(this).parents('.ccCircle').find('.clkPtContWrap');
        $('.clkPtCont').hide()
        cklContWrap.find('.clkPtCont').eq(index).fadeIn(600);
        $('.card').css('visibility', 'visible').addClass('animated slow shakeUpDown');
        setTimeout(function () {
            $('.card').css('visibility', 'visible').removeClass('shakeUpDown');
        }, 700);
    });
}


function innerTextAnimate() {
    $('.quote2').fadeOut();
    $('.quote1').show();

    var charsArray;
    var currQuote = $('.sliders').find('.quote1')
    tl = new TimelineMax();
    mySplitText = currQuote.text();
    currQuote.text('');
    for (var i = 0; i < mySplitText.length; i++) {
        chars = mySplitText.charAt(i);
        currQuote.append('<span>' + chars + '</span>')
        charsArray = currQuote.find('span');
    };
    // chars = mySplitText.chars; //an array of all the divs that wrap each character

    TweenLite.set(currQuote, { perspective: 4000 });

    tl.staggerFrom(charsArray, 2, { opacity: 0, scale: 0, y: 0, rotationX: 0, transformOrigin: "0% 50% 0", ease: Back.easeInOut }, 0.05, "+=0", startSecond);

    tl.restart();

    // $('.insideWrap').addClass('shown');
}

function startSecond() {
    $('.quote1').fadeOut();
    $('.quote2').show();
    var charsArray2;
    var currQuote2 = $('.sliders').find('.quote2')
    t2 = new TimelineMax();
    mySplitText2 = currQuote2.text();
    currQuote2.text('');
    for (var i = 0; i < mySplitText2.length; i++) {
        chars2 = mySplitText2.charAt(i);
        currQuote2.append('<span>' + chars2 + '</span>')
        charsArray2 = currQuote2.find('span');
    };
    // chars = mySplitText.chars; //an array of all the divs that wrap each character

    TweenLite.set(currQuote2, { perspective: 4000 });

    t2.staggerFrom(charsArray2, 1, { opacity: 0, scale: 0, y: 0, rotationX: 0, transformOrigin: "0% 50% 0", ease: Back.easeInOut }, 0.05, "+=0");

    t2.restart();
}


function scrollToElement(selector, time, verticalOffset) {
    time = typeof (time) != 'undefined' ? time : 500;
    verticalOffset = typeof (verticalOffset) != 'undefined' ? verticalOffset : 0;
    element = $(selector);
    offset = element.offset();
    offsetTop = offset.top + verticalOffset;
    $('html, body').stop(true, false).animate({
        scrollTop: offsetTop
    }, time);
}



function responsivepopimage() {
    if ($(window).width() > 991) {
        $('.popwrap .popimghand').attr('src', 'assets/images/burgundyPrivate/pop-img.png');
    } else {
        $('.popwrap .popimghand').attr('src', 'assets/images/burgundyPrivate/Appointment.jpg');
    }
}

var clickedLink

function navMenuClick() {
    $(document).on('click', '.ftrBlck a', function (event) {
        if ($('body').hasClass('redirectedPage')) {

            if (typeof (Storage) !== "undefined") {
                if (sessionStorage) {
                    clickedLink = $(this).parent().index() + 1;
                    // sessionVal = 
                    sessionStorage.setItem("sliderToMove", Number(clickedLink + 1));
                }
                location.reload();
            }
        } else {
            var sliderIndex = $(this).parent().index() + 1;

            if (sliderIndex != 0) {
                $(".onePageSection").moveTo(sliderIndex + 1);
                $('.goToTop').fadeIn();
            }
        }
    });
}

function customScrollF() {
    $(".rhsSideBox").mCustomScrollbar({
        theme: "dark-3"
    });
}



function footerArrow() {
    $(document).on('click', '.footerArrow', function (e) {
        e.preventDefault();
        $('ul.footerlinks').slideToggle();
        var footerOff = $('ul.footerlinks').offset();
        if ($('ul.footerlinks').offset() != undefined) {
            $('html').animate({ 'scrollTop': footerOff.top }, 500);

        }
    });
}

function topArrow() {
    if ($(window).width() < 992) {
        $(window).scroll(function () {
            if ($(this).scrollTop() > 100) {
                $('.arrowUp.goToTop').fadeIn();
            } else {
                $('.arrowUp.goToTop').fadeOut();
            }
        });

        $(document).on('click', '.goToTop', function () {
            $('html, body').animate({ scrollTop: 0 }, 700);
        });
    }
}

$(document).ready(function () {
    if ($(window).width() < 768) {
        $('.burgundyPop').show();
        $('.close').click(function () {
            $('.burgundyPop').hide();
            return false;
        });
    }
});