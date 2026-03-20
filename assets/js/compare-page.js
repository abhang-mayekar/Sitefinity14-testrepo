var winWidth = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth,
    winHeight = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
document.addEventListener("DOMContentLoaded", (() => {
    compareCardSlider(), compareCardSticky(), customAccordHandler(), multiSelect()
}));
const compareCardSlider = () => {
    if ($(".compare-card-slider").trigger("destroy.owl.carousel"), $(".compare-card-table-slider").trigger("destroy.owl.carousel"), winWidth < 1025) {
        function e(e) {
            var t = e.item.count,
                o = e.item.index - e.relatedTarget._clones.length / 2;
            o < 0 && (o = t + o);
            var c = o % t + 1,
                a = (o + 1) % t + 1;
            $("#activeSlide1").text(c + " "), $("#activeSlide2").text(a + " "), $(".cmp-dot").removeClass("active"), $(".cmp-dot").eq(o % t).addClass("active")
        }
        $(".compare-card-table-slider").addClass("owl-carousel"), $(".compare-card-table-slider").owlCarousel({
            loop: !0,
            nav: !1,
            dots: !1,
            items: 2,
            touchDrag: !1,
            mouseDrag: !1,
            pullDrag: !1,
            responsive: {
                0: {
                    margin: 8
                },
                768: {
                    margin: 18
                },
                992: {
                    margin: 36
                }
            },
            onInitialized: debounce(e, 50),
            onTranslated: debounce(e, 50)
        }), $(".compare-card-slider").addClass("owl-carousel"), $(".compare-card-slider").owlCarousel({
            loop: !0,
            nav: !0,
            dots: !0,
            dotsEach: 1,
            items: 2,
            touchDrag: !1,
            responsive: {
                0: {
                    margin: 18
                },
                992: {
                    margin: 36
                }
            },
            onInitialized: debounce(e, 50),
            onTranslated: debounce(e, 50)
        }), $(".compare-card-slider").on("click", ".owl-prev", (function () {
            $(".compare-card-table-slider").trigger("prev.owl.carousel")
        })), $(".compare-card-slider").on("click", ".owl-next", (function () {
            $(".compare-card-table-slider").trigger("next.owl.carousel")
        }))
    }
};

function debounce(e, t) {
    let o;
    return function (...c) {
        clearTimeout(o), o = setTimeout((() => e.apply(this, c)), t)
    }
}

//function compareCardSticky() {
//    var e = $(".sticky-card-cmp"),
//        t = ($(".cmp-table"), $(".cmp-card-wrapper")),
//        o = $("#faq-question");
//    let c;
//    const a = $(window).height();
//    c = winWidth > 1366 ? .55 * a + 100 : winWidth > 992 ? .55 * a - 50 : .55 * a + 170, $(window).on("scroll", (function () {
//        var a = $(window).scrollTop(),
//            i = t.offset().top,
//            r = o.offset().top;
//        a >= i ? (e.addClass("fixed"), t.css({
//            height: `${e.outerHeight(!0)}px`
//        })) : (e.removeClass("fixed"), t.css({
//            height: "100%"
//        })), a + $(window).height() >= r + c && e.removeClass("fixed")
//    }))
//}
function compareCardSticky() {
}

function customAccordHandler() {
    $(".new-accord-wrap .accord-item button").off("click").on("click", (function () {
        var e = $(this).closest(".accord-item"),
            t = e.find(".faq-content");
        t.hasClass("active") ? (e.removeClass("activeaccord"), t.removeClass("active")) : (e.addClass("activeaccord"), t.addClass("active")), compareCardSlider()
    }))
}

function multiSelect() {
    $(".singleselect").SumoSelect({
        forceCustomRendering: !0
    }), $(".multiselect").SumoSelect({
        forceCustomRendering: !0
    }), $(".multiselect, .singleselect").on("change", (function () {
        const e = $(this).find(":selected").text();
        $(this).attr("placeholder");
        "" == e ? $(this).siblings(".CaptionCont").find("span").removeClass("selectedText") : $(this).siblings(".CaptionCont").find("span").addClass("selectedText")
    }))
}
const card4PopupShow = () => {
    let e;
    $('[name="compareCardsCheckbox"]').on("click", (() => {
        e = $('[name="compareCardsCheckbox"]:checked'), e && $("#modal_compare4thCard").css({
            display: "block"
        })
    }));
    document.querySelector(".modal-ok-btn").addEventListener("click", (() => {
        $("#modal_compare4thCard").css({
            display: "none"
        })
    }))
};