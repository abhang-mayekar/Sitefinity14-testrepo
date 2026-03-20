$(document).ready(function () {
    quizdetail();
    $(".quiz_summary_detail").hide();
});
let selectedAns = [];
let correctCount = 0;
function quizdetail() {
    const $containers = $('.question-container');
    const $submitBtn = $('#submitbtn');
    const $nextBtn = $('#nextbtn');
    const $backBtn = $('#backbtn');
    const $quizCount = $('.quiz-no-wrap');

    $containers.hide().first().show();
    $('.finalcount').text($containers.length);
    $containers.length > 1 ? $quizCount.show() : $quizCount.hide();
    $backBtn.hide();
    $submitBtn.prop('disabled', true);

    const toggleBackButton = (index) => {
        if (index > 0) {
            $backBtn.fadeIn(200);
        } else {
            $backBtn.hide();
        }
    };

    $(document).on('change', 'input[type="radio"]', function () {
        const $container = $(this).closest('.question-container');
        $container.find('.option-label').removeClass('selected');
        $(`label[for="${this.id}"]`).addClass('selected');
        $submitBtn.prop('disabled', false);
    });

    $submitBtn.on('click', function () {
        const $visibleContainer = $containers.filter(':visible');
        const $selectedLabel = $visibleContainer.find('.option-label.selected');


        const questionText = $visibleContainer.find('.question').text().trim();
        const selectedAnswerText = $selectedLabel.find('.option-text').text().trim();
        const correctLabel = $visibleContainer.find('.option-label[data-answer="True"], .option-label[data-answer="true"]');
        const correctAnswerText = correctLabel.find('.option-text').text().trim();
        let RightChoice = true;
        if (selectedAnswerText != correctAnswerText) {
            RightChoice = false;
        }
        selectedAns.push({ questionText, selectedAnswerText, RightChoice });

        console.log(correctAnswerText);


        const $icon = $selectedLabel.find('.icon');
        const currentIndex = $containers.index($visibleContainer);
        const isLast = currentIndex === $containers.length - 1;

        $visibleContainer.find('input[type="radio"]').prop('disabled', true);
        $visibleContainer.find('.option-label').addClass('disabled');
        $submitBtn.prop('disabled', true);

        const isCorrect = $selectedLabel.data('answer') === 'True' || $selectedLabel.data('answer') === 'true';

        if (isCorrect) {
            correctCount++;
            $icon.addClass('icon-correct-answer');
            $selectedLabel.addClass('right');
        } else {
            $icon.addClass('icon-wrong-answer');
            $selectedLabel.addClass('wrong');

            const $correctLabel = $visibleContainer.find('.option-label[data-answer="True"], .option-label[data-answer="true"]');
            const correctText = $correctLabel.find('.option-text').text().trim();
            $visibleContainer.find('.correct-ans-wrap .text').html(`Correct Answer - <span class="right-ans">${correctText}</span>`);
        }

        $visibleContainer.find('.correct-ans-wrap').fadeIn(400);
        $submitBtn.fadeOut(200, function () {
            if (isLast) {
                $backBtn.hide();
                $nextBtn.hide();
                $('#finishBtn').remove(); // Remove any existing Finish button

                const $finishBtn = $('<button/>', {
                    id: 'finishBtn',
                    class: 'btn btn-primary',
                    text: 'Finish'
                }).hide();

                $submitBtn.parent().append($finishBtn);
                $finishBtn.fadeIn(200);
                $finishBtn.on('click', function () {
                    const total = $containers.length;
                    const score = Math.round((correctCount * 100) / total);
                    $('#totalQue').text(" " + total + " " + "questions ");
                    $('#correctAns').text(" " + correctCount + " ");
                    $(".fraud-quiz").hide();
                    $(".congratulations_detail").show();
                    $(".disclaimer.section-padding").show();
		    $(".Quiz_disclamer").hide();
                    $('#totalScore').text(score + "%");
                    window.scrollTo(0, 0);
                });
            } else {
                $nextBtn
                    .text('Next')
                    .fadeIn(200)
                    .removeClass('modal-toggle')
                    .removeAttr('data-target');
                toggleBackButton(currentIndex);
            }
        });
        $(".pageWrapper")[0].clientHeight < 890 && winWidth > 1600 ? $("footer").addClass("fixed-bottom") : $("footer").removeClass("fixed-bottom");
    });

    $nextBtn.on('click', function () {
        $('#finishBtn').remove(); // Cleanup Finish button if navigating
        window.scrollTo(0, 0);
        const $current = $containers.filter(':visible');
        const currentIndex = $containers.index($current);
        const isLast = currentIndex === $containers.length - 1;
        const isSubmitted = $current.find('input[type="radio"]').is(':disabled');

        if (isLast) {
            if (isSubmitted) {
                $submitBtn.hide();
                $nextBtn.hide();
                $backBtn.hide();
                return;
            } else {
                $submitBtn.fadeIn(200).prop('disabled', true);
                $nextBtn.hide();
                $backBtn.hide();
            }
           
            return;
        }

        if (isSubmitted) {
            const $next = $containers.eq(currentIndex + 1);
            $current.fadeOut(200, function () {
                $next.fadeIn(300);
                const allSubmitted = $containers.toArray().every(container => $(container).find('input[type="radio"]').is(':disabled'));
                const isNextSubmitted = $next.find('input[type="radio"]').is(':disabled');

                if (!isNextSubmitted && !allSubmitted) {
                    $next.find('input[type="radio"]').prop('disabled', false).prop('checked', false);
                    $next.find('.option-label').removeClass('disabled selected right wrong');
                    $next.find('.icon').removeClass('icon-correct-answer icon-wrong-answer');
                    $next.find('.correct-ans-wrap').hide();
                    $submitBtn.fadeIn(200).prop('disabled', true);
                    $nextBtn.hide().removeClass('modal-toggle').removeAttr('data-target');
                    toggleBackButton(currentIndex + 1);
                    $(".pageWrapper")[0].clientHeight < 890 && winWidth > 1600 ? $("footer").addClass("fixed-bottom") : $("footer").removeClass("fixed-bottom");
                } else {
                    $submitBtn.hide();
                    $nextBtn.fadeIn(200);
                    toggleBackButton(currentIndex + 1);
                }
            });
        }
    });

    $backBtn.on('click', function () {
        $('#finishBtn').remove(); // Cleanup Finish button if navigating back

        const $current = $containers.filter(':visible');
        const currentIndex = $containers.index($current);

        if (currentIndex > 0) {
            const $prev = $containers.eq(currentIndex - 1);
            $current.fadeOut(200, function () {
                $prev.fadeIn(300);

                const isSubmitted = $prev.find('input[type="radio"]').is(':disabled');
                const isLast = currentIndex - 1 === $containers.length - 1;

                if (!isSubmitted) {
                    $prev.find('input[type="radio"]').prop('disabled', false).prop('checked', false);
                    $prev.find('.option-label').removeClass('disabled selected right wrong');
                    $prev.find('.icon').removeClass('icon-correct-answer icon-wrong-answer');
                    $prev.find('.correct-ans-wrap').hide();
                    $submitBtn.fadeIn(200).prop('disabled', true);
                    $nextBtn.hide();
                } else {
                    $submitBtn.hide();
                    $nextBtn.fadeIn(200);
                    $(".pageWrapper")[0].clientHeight < 890 && winWidth > 1600 ? $("footer").addClass("fixed-bottom") : $("footer").removeClass("fixed-bottom");
                }

                if (isLast) {
                    $nextBtn.text('Finish');
                } else {
                    $nextBtn.text('Next').removeClass('modal-toggle').removeAttr('data-target');
                }
                toggleBackButton(currentIndex - 1);
            });
        }
    });

    $("#quizsummaryResult").on("click", function () {
        const t = $(".quiz_summary_detail")
            , n = $(this)
            , i = selectedAns;
        (document.getElementById("quizsummeryResult").innerHTML = ` \n            
        ${i.map(function (item) {
            return `
            <li>
            <p class="question">${item.questionText}</p>            
            <p class="answer">   
            <span class="${item.RightChoice ? "correct" : ""}">Answer</span> :                       
            ${item.selectedAnswerText}                   
            </p>            
            </li>`;
        }).join("")}`),
            t.fadeToggle(300, function () {
                t.is(":visible") ? n.text("Hide Summary") : n.text("Show Summary");
            });
    });

    $('.congratulations_sec .content_wrap .btn.btn-primary').click(function () {
        window.location.reload();
        window.scrollTo(0, 0);
    });

    $("#take_new_quiz").on("click", function (e) {

        e.preventDefault();
        let CategoryName = $(".fraud-quiz").data("category");
        localStorage.setItem("quiz", "quiz");
        CategoryData = {
            CategoryName: $.trim(CategoryName || "")
        };
        postRedirect('/know-your-money', CategoryData);

    });

    function postRedirect(url, data) {
        var form = $('<form>', {
            action: url,
            method: 'POST',
            style: 'display:none;'
        });

        $.each(data, function (key, value) {
            $('<input>').attr({
                type: 'hidden',
                name: key,
                value: value
            }).appendTo(form);

        });
        form.appendTo('body').submit();
    }
}