var swiper,
    init = !1;
function fdblogSlider() {
    window.innerWidth <= 1024
        ? init ||
        ((init = !0),
            (swiper = new Swiper(".fd-blog_slider", {
                slidesPerView: 3,
                loop: !1,
                pagination: { el: ".swiper-pagination", clickable: !0 },
                breakpoints: { 320: { spaceBetween: 20, slidesPerView: 1.4 }, 768: { spaceBetween: 20, slidesPerView: 2 }, 991: { slidesPerView: 2, spaceBetween: 20 }, 1024: { slidesPerView: 2, spaceBetween: 20 } },
            })))
        : init && (init = !1);
}
function rangeSlideSelect() {
    function e(e, t) {
        e.empty(),
            t.forEach(function (t, n) {
                e.append($("<option>", { value: t.value, text: t.text }).attr("data-index", n));
            });
    }
    function t(e, t) {
        let n = null,
            l = 1 / 0;
        return (
            e.find("option").each(function () {
                let e = parseInt($(this).val(), 10),
                    i = Math.abs(e - t);
                i < l && ((l = i), (n = e));
            }),
            n
        );
    }
    e($("#yearSelect"), [
        { value: 0, text: "0 Yr" },
        { value: 1, text: "1 Yr" },
        { value: 2, text: "2 Yrs" },
        { value: 3, text: "3 Yrs" },
        { value: 4, text: "4 Yrs" },
        { value: 5, text: "5 Yrs" },
        { value: 6, text: "6 Yr" },
        { value: 7, text: "7 Yrs" },
        { value: 8, text: "8 Yrs" },
        { value: 9, text: "9 Yrs" },
        { value: 10, text: "10 Yrs" },
    ]),
        e($("#monthSelect"), [
            { value: 0, text: "0 Mos" },
            { value: 1, text: "1 Mos" },
            { value: 2, text: "2 Mos" },
            { value: 3, text: "3 Mos" },
            { value: 4, text: "4 Mos" },
            { value: 5, text: "5 Mos" },
            { value: 6, text: "6 Mos" },
            { value: 7, text: "7 Mos" },
            { value: 8, text: "8 Mos" },
            { value: 9, text: "9 Mos" },
            { value: 10, text: "10 Mos" },
            { value: 11, text: "11 Mos" },
            { value: 12, text: "12 Mos" },
        ]),
        $("#sliderRange").slider({
            range: !0,
            min: 1,
            max: 3650,
            values: [46, 60],
            slide: function (e, n) {
                $("#minSelect")
                    .val(t($("#minSelect"), n.values[0]))
                    .prop("selected", !0),
                    $("#maxSelect")
                        .val(t($("#maxSelect"), n.values[1]))
                        .prop("selected", !0);
            },
        }),
        $("#minSelect").val(7).prop("selected", !0),
        $("#maxSelect").val(14).prop("selected", !0),
        $("#minSelect").on("change", function () {
            let e = $("#minSelect").find(":selected").data("index"),
                t = parseInt($("#minSelect").val(), 10);
            $("#sliderRange").slider("values", 0, t),
                $("#maxSelect option").each(function () {
                    $(this).data("index") < e ? $(this).prop("disabled", !0) : $(this).prop("disabled", !1);
                });
            let n = $('#maxSelect option[data-index="' + e + '"]');
            n.length > 0 && $("#maxSelect").val(n.val()).change();
        }),
        $("#maxSelect").on("change", function () {
            let e = parseInt($("#maxSelect").val(), 10);
            $("#sliderRange").slider("values", 1, e);
        });
}
function tooglebtn() {
    $('[name="switch-toggle"]').change(function () {
        $('[name="switch-toggle"]:checked').is(":checked")
            ? ($(".domestic-tab, .domestic-citizen").hide(), $(".nri-tabs, .nri-citizen").show(), $(".rupee").text("$"))
            : ($(".domestic-tab, .domestic-citizen").show(), $(".nri-tabs, .nri-citizen").hide(), $(".rupee").text("₹"));
    });
}
function toogleTextChanger() {
    document.addEventListener("DOMContentLoaded", function () {
        var e = document.querySelectorAll('.fd-toggle input[type="checkbox"]'),
            t = document.querySelectorAll(".tenure_format"),
            n = document.querySelector("#yearSelect"),
            l = document.querySelector("#monthSelect"),
            i = document.querySelector("#daySelect"),
            o = document.querySelector(".fd-tenure_wrap");
        function a(e) {
            var t = e.closest(".fd-toggle"),
                n = t.querySelector(".toggle-text.indian"),
                l = t.querySelector(".toggle-text.nri");
            e.checked
                ? ((l.style.color = "#282828"), (l.style.fontWeight = "700"), (n.style.color = ""), (n.style.fontWeight = ""))
                : ((n.style.color = "#282828"), (n.style.fontWeight = "700"), (l.style.color = ""), (l.style.fontWeight = ""));
        }
        function c(e, t, n) {
            e.target.value < t && (e.target.value = t), e.target.value > n && (e.target.value = n);
        }
        e.forEach(function (e) {
            e.addEventListener("change", function () {
                a(e);
            }),
                a(e);
        }),
            t.forEach((e) => {
                e.addEventListener("change", (e) => {
                    "days" === e.target.value
                        ? ((n.style.display = "none"), (l.style.display = "none"), (o.style.justifyContent = "flex-end"), 365)
                        : ((n.style.display = "block"), (l.style.display = "block"), (o.style.justifyContent = "space-between"), 31);
                });
            }),
            n.addEventListener("input", (e) => c(e, 0, 10)),
            l.addEventListener("input", (e) => c(e, 0, 12)),
            i.addEventListener("input", (e) => c(e, 0, 3650));
    });
}
function toggledekstopMB() {
    document.addEventListener("DOMContentLoaded", function () {
        var e = document.getElementById("switch-toggle-mb"),
            t = document.getElementById("switch-toggle-desktop");
        e.addEventListener("change", function () {
            this.checked;
        }),
            t.addEventListener("change", function () {
                this.checked;
            });
    });
}
$(document).ready(function () {
    tooglebtn();
    // rangeSlideSelect();
}),
    toggledekstopMB(),
    toogleTextChanger();
    // fdblogSlider(),
    // window.addEventListener("resize", fdblogSlider);
