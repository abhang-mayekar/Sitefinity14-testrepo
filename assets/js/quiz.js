$(document).ready(function () {
    initQuizFlow();
    handleQuizAccessibility();
    $('.congratulations_sec .btn.btn-primary').click(function() {
        window.location.reload();
        window.scrollTo(0, 0);
    });
});

function initQuizFlow() {
    $(".questionwrap").hide(),
        $(".correct_ans_wrap").hide(),
        $(".questionwrap").first().show(),
        $(".congratulations_detail").hide(),
        $(".disclaimer").hide(),
        $(".popularartical").hide(),
        $(".quiz_summary_detail").hide(),
        $(".questionwrap:last-child").find(".btnwrap").find("button").addClass("final-result");
    var t = document.getElementById("dataResult").getElementsByClassName("questionwrap").length;
    $(".finalcount").text(t), $("#totalQue").text(" " + t + " questions"), $(".questionwrap").find(".nextbtn").prop("disabled", !0), handleNextButton(), handleRadioClick(), handleFinalResult(t), handleSummaryDisplay();
}
function handleNextButton() {
    var t = $(".finalcount").text(),
        n = $(".intialcount").text();
    $(".nextbtn").click(function () {
        n < t && ($(this).parents(".questionwrap").hide().next().show().removeClass("hide"), n++, $("span.intialcount").text(n)), n == t ? $(".nextbtn").html("Finish") : $(".nextbtn").html("Next");
    });
}
function handleRadioClick() {
    let t = 0,
        n = [];
    $(".radiobtnwrap input").on("click", function () {
        let i = $(this).parents(".questionwrap").find("h3").text(),
            o = $(this).next("label").text(),
            e = $(this).hasClass("correct");
        e
            ? (t++, $(this).parents(".radiobtnwrap").addClass("ansTrue"))
            : ($(this).parents(".radiobtnwrap").addClass("ansFalse"), $(".ansFalse .icon").removeClass("icon-circle-tick").addClass("icon-close-circle1"), $(this).parents(".questionwrap").find(".correct_ans_wrap").show()),
            $(this).parents(".radiobtnwrap").siblings().find("input").prop("disabled", !0),
            $(this).parents(".radiobtnwrap").siblings().addClass("hide-click"),
            $(this).parents(".questionwrap").find(".btnwrap").find(".nextbtn").prop("disabled", !1).addClass("active"),
            n.push({ question: i, answer: o, correctAnswer: e }),
            (window.quizDataState = { correct: t, selected: n });
    });
}
function handleFinalResult(t) {
    $(document).on("click", ".final-result", function () {
        const n = window.quizDataState?.correct || 0;
        $("#correctAns").text(" " + n + " answers"),
            $(".congratulations_detail").show(),
            $(".disclaimer").show(),
            $(".popularartical").show(),
            $(".quizwrap").hide(),
            $(".questionwrap").hide(),
            $(".quizquestion").hide(),
            $("#totalScore").text(((100 * n) / t).toFixed(2) + "% Score");
    });
}
function handleSummaryDisplay() {
    $("#quizsummaryResult").on("click", function () {
        const t = $(".quiz_summary_detail"),
            n = $(this),
            i = window.quizDataState?.selected || [];
        (document.getElementById("quizsummeryResult").innerHTML = ` \n            ${i
            .map(function (t) {
                return `\n                <li>\n                    <p class="question">${
                    t.question
                }</p>\n                    <p class="answer">\n                        <span class="${t.correctAnswer ? "correct" : ""}">Answer</span> : \n                        ${t.answer.split(".")[1]}\n                    </p>\n                </li>`;
            })
            .join("")}\n        `),
            t.fadeToggle(300, function () {
                t.is(":visible") ? n.text("Hide Summary") : n.text("Show Summary");
            });
    });
}
function handleQuizAccessibility() {
    $(".questionwrap").each(function () {
        const t = $(this).find(".radiobtnwrap label");
        t.attr("tabindex", "0"),
            t.on("keydown", function (t) {
                const n = $(this),
                    i = n.closest(".answerwrap").find("label").filter(":not(.hide-click label)"),
                    e = n.prev("input:not(:disabled)");
                if ("ArrowDown" === t.key || "ArrowRight" === t.key) {
                    t.preventDefault();
                    let n = i.index(this) + 1;
                    n >= i.length && (n = 0), i.eq(n).focus();
                }
                if ("ArrowUp" === t.key || "ArrowLeft" === t.key) {
                    t.preventDefault();
                    let n = i.index(this) - 1;
                    n < 0 && (n = i.length - 1), i.eq(n).focus();
                }
                ("Enter" !== t.key && " " !== t.key) || (t.preventDefault(), e.prop("checked") || e.prop("checked", !0).trigger("click"));
            });
    });
}