$(document).ready(function () {
    $(".infowrapper").length && (
        $(".infowrapper").find("h5").addClass("closeAcc"), // Add 'closeAcc' to all
        $(".infowrapper .panel-collapse").slideUp() // Make sure all panels are collapsed
    );
    faqAccordion();
    $('#benefit-slider').slick('unslick');
});
 
function faqAccordion() {
    $(document).on("click", ".panel-heading a", function(e) {
        e.preventDefault();
        var $parentH5 = $(this).parent("h5");
        if ($parentH5.hasClass("openAcc")) {
            $(this).attr({
                "aria-expanded": "false"
            });
            $parentH5.removeClass("openAcc").addClass("closeAcc");
        } else {
            $(".panel-heading a").attr({
                "aria-expanded": "false"
            });
            $(this).attr({
                "aria-expanded": "true"
            });
            $(".panel-heading").find("h5").removeClass("openAcc").addClass("closeAcc");
            $parentH5.addClass("openAcc").removeClass("closeAcc");
        }
        $(".openAcc").parent().next().slideDown();
        $(".closeAcc").parent().next().slideUp();
    });
}