$(function () {
    (AByear = new Date().getFullYear()), $(".ABcurrentYear").text(AByear);
});

$(document).ready(function () {
  footerMainAccord();
});
function footerMainAccord() {
    $(document).on("click", ".js-accordMob", function () {
        $(this).hasClass("openTab")
            ? $(this).removeClass("openTab").addClass("closeTab")
            : ($(".js-accordMob").removeClass("openTab").addClass("closeTab"), $(this).removeClass("closeTab").addClass("openTab"), $("html,body").animate({ scrollTop: $(this).offset().top }, "slow")),
            $(".openTab").next().slideDown(),
            $(".closeTab").next().slideUp();
    });
}
