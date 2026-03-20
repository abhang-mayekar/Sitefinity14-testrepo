$(document).ready(function () {

   $(".question-container").hide();
   $(".correct-ans-wrap").hide();
   $(".question-container").first().show();

  
   $('.quiz_summary_detail').hide();
    
   otherEvents();
   quizdetail();
   
   $('.retakequiz').click(function () {
       window.location.reload();
       window.scrollTo(0, 0);
   });

});


function quizdetail() {
    var finalcount = $('.finalcount').text();
    var initialcount = $('.intialcount').text();
    $(".readmorebutton").hide();
    $('#nextbtn').click(function () {
        $('.correct-ans-wrap').hide()
        $(".readmorebutton").hide();
        $('.option input').prop('disabled', false);
        $('.options-wrap .option label').css({ 'cursor': 'pointer' });
        $('html, body').animate({ scrollTop: 75 }, 'fast');
        if (initialcount < finalcount) {
            $(this).parents('.question-container').hide().next().show().removeClass('hide'); //hide parent and show next
            initialcount++;
            $('span.intialcount').text(initialcount);

        }
        if (initialcount == finalcount) {
            $('#nextbtn').html('Finish');
        } else {
            $('#nextbtn').html('Next');
        }

    });

}

var readmore = '';
function otherEvents() {
    $(".question-container:last-child").find('.btnwrap').find('button').addClass("final-result");
    var correct = 0;

    $('.question-container').find('#nextbtn').prop('disabled', true);

    let selected = []


    $('.option input').on('click', function () {
        let question = "";
        let answer = "";
        let correctAnswer = ""
        if ($(this).hasClass('correct')) {
            correct++;
            $(this).parents('.option').addClass("ansTrue");
            $('.option input').prop('disabled', true);
            $('.options-wrap .option label').css({ 'cursor': 'not-allowed' });
            $(this).parents('.option').addClass("hide-click");
            $(this).parents('.question-container').find('.btnwrap').find('#nextbtn').prop('disabled', false);
            $(this).parents('.question-container').find('.correct-ans-wrap').show();
        } else {
            $(this).parents('.option').addClass("ansFalse");
            $('.option input').prop('disabled', true);
            $('.options-wrap .option label').css({ 'cursor': 'not-allowed' });
            $(this).parents('.option').addClass("hide-click")
            $(this).parents('.question-container').find('.btnwrap').find('#nextbtn').prop('disabled', false);
            $(this).parents('.question-container').find('.correct-ans-wrap').show();
        }

        question = $(this).parents('.question-container').find('h3').text()
        answer = $(this).next('label').text()
        correctAnswer = $(this).hasClass('correct')
        selected.push({ question, answer, correctAnswer });
        $(".readmorebutton").show();

    });


    $('.readmorebutton').on('click', function () {
        $('.correct-ans-wrap').show().css({ height: "auto", overflow: "hidden" })
        $(this).hide();
    });

    var quizList = document.getElementById("quiz-container").getElementsByClassName("question-container").length;
    $('.finalcount').text(quizList);
    $('#totalQue').text(" " + quizList + " " + "questions ");


    $('.final-result').on('click', function () {
        $('#correctAns').text(" " + correct + " " + "answers ");
        $('.congratulations_detail').css({ 'display': 'block' });
     

       
       $('.popularartical').show();

        $('.quizwrap').hide();
        $('.question-container').hide();
        $('.quizquestion').hide();

        $('#totalScore').text(Math.round(correct * 100 / quizList) + "%")

    });
    $('#quizsummaryResult').on('click', function () {
        $('.quiz_summary_detail').show();
        document.getElementById("quizsummeryResult").innerHTML = ` 
  ${selected.map(function (quizsummery) {
            return `
    <li>
        <p class="question">${quizsummery.question}</p>
        <p class="answer"> <span class="${quizsummery.correctAnswer ? "correct" : ""}">Answer</span>  : ${quizsummery.answer.split(".")[1]} </p>
    </li>
    `
        }).join('')}
  `

    });




}

$(document).ready(function ($) {
    var owl = $('.card-slider');
    owl.owlCarousel({
        loop: false,

        margin: 16,
        dots: false,
        nav: true,
        navText: ['<img src="/assets/UnLearn/Images/arrow-next.svg" alt=" Previous" title=" Previous " width="12" height="12" class="arrow-previous">  Previous', 'Next<img src="/assets/UnLearn/Images/arrow-next.svg" alt="Next" title="Next " width="12" height="12" class="arrow-next">'],
        responsiveClass: true,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 2,
            },
            1000: {
                items: 4
            }
        }
    });
    var owl = $(".owl-carousel");
    owl.owlCarousel();
    $(".next-btn").click(function () {
        owl.trigger("next.owl.carousel");
    });
    $(".prev-btn").click(function () {
        owl.trigger("prev.owl.carousel");
    });
    $(".prev-btn").addClass("disabled");
    $(owl).on("translated.owl.carousel", function (event) {
        if ($(".owl-prev").hasClass("disabled")) {
            $(".prev-btn").addClass("disabled");
        } else {
            $(".prev-btn").removeClass("disabled");
        }
        if ($(".owl-next").hasClass("disabled")) {
            $(".next-btn").addClass("disabled");
        } else {
            $(".next-btn").removeClass("disabled");
        }
    });
});

