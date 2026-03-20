let userQuizAnswers = {};
let financialLiteracy = ""
$("#nextBtn").on("click", function () {
    if ($(this).text() == "Create my Pathway") {

        let lifeStage = $('input[name="lifeStage"]:checked').val();
        let financialGoal = $('input[name="financialGoal"]:checked').val();
        let financialLiteracy = $('input[name="financialLiteracy"]:checked').val();

        userQuizAnswers = {
            lifeStage: $.trim(lifeStage || ""),
            financialGoal: $.trim(financialGoal || ""),
            financialLiteracy: $.trim(financialLiteracy || "")
        };
        postRedirect('/learning-hub/your-learning-pathway', userQuizAnswers);

    }
});
if ($("section.financial-concept-tabs").hasClass("Familiar")) {
    const e = $(".tab-content-wrapper .tabs-wrap .tab"),
          t = $(".tab-content-wrapper .content-wrap .content-tab");

    e.removeClass("active");
    e.eq(1).addClass("active"); // "Familiar" tab
    t.removeClass("active");
    t.eq(0).addClass("active");
}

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


var initialShowCardCount;
var incrementAmount = 6;

function getInitialCard() {

    if (window.innerWidth <= 768) {
        initialShowCardCount = 3;
        return initialShowCardCount;
    } else {
        initialShowCardCount = 9;
        return initialShowCardCount;
    }
}
$(document).ready(function () {
    
    binding_learning_data();
    const tabMappings = [
        { container: ".cardDataBlogNonFamiliar", tabIndex: 0 },
        { container: ".cardDataVideoNonFamiliar", tabIndex: 1 },
        { container: ".cardDataQuizNonFamiliar", tabIndex: 2 },
        { container: ".cardDataBlogFamiliar", tabIndex: 0 },
        { container: ".cardDataVideoFamiliar", tabIndex: 1 },
        { container: ".cardDataQuizFamiliar", tabIndex: 2 },
    ];

    tabMappings.forEach(({ container, tabIndex }) => {
        const $container = $(container);
        if ($container.children().length === 0) {
            $container
                .closest(".financial-basics")
                .find(`.unique-tab-list li.unique-tab-item:eq(${tabIndex})`)
                .hide();
        }
    });    
});
function binding_learning_data() {
    var initialShowCount = getInitialCard();

    // Non-Familiar Blog
    $('.cardDataBlogNonFamiliar .blogitemNonFamiliar').hide();
    $('.cardDataBlogNonFamiliar .blogitemNonFamiliar').slice(0, initialShowCount).show();
    if ($('.cardDataBlogNonFamiliar .blogitemNonFamiliar').length <= initialShowCount) {
        $('#viewmoreblogNonFamiliar').hide();
    }

    // Non-Familiar Video
    $('.cardDataVideoNonFamiliar .VideoitemNonFamiliar').hide();
    $('.cardDataVideoNonFamiliar .VideoitemNonFamiliar').slice(0, initialShowCount).show();
    if ($('.cardDataVideoNonFamiliar .VideoitemNonFamiliar').length <= initialShowCount) {
        $('#viewmoreVideoNonFamiliar').hide();
    }

    // Non-Familiar Quiz
    $('.cardDataQuizNonFamiliar .QuizitemNonFamiliar').hide();
    $('.cardDataQuizNonFamiliar .QuizitemNonFamiliar').slice(0, initialShowCount).show();
    if ($('.cardDataQuizNonFamiliar .QuizitemNonFamiliar').length <= initialShowCount) {
        $('#viewmoreQuizNonFamiliar').hide();
    }

    // Familiar Blog
    $('.cardDataBlogFamiliar .blogitemFamiliar').hide();
    $('.cardDataBlogFamiliar .blogitemFamiliar').slice(0, initialShowCount).show();
    if ($('.cardDataBlogFamiliar .blogitemFamiliar').length <= initialShowCount) {
        $('#viewmoreblogFamiliar').hide();
    }

    // Familiar Video
    $('.cardDataVideoFamiliar .VideoitemFamiliar').hide();
    $('.cardDataVideoFamiliar .VideoitemFamiliar').slice(0, initialShowCount).show();
    if ($('.cardDataVideoFamiliar .VideoitemFamiliar').length <= initialShowCount) {
        $('#viewmoreVideoFamiliar').hide();
    }

    // Familiar Quiz
    $('.cardDataQuizFamiliar .QuizitemFamiliar').hide();
    $('.cardDataQuizFamiliar .QuizitemFamiliar').slice(0, initialShowCount).show();
    if ($('.cardDataQuizFamiliar .QuizitemFamiliar').length <= initialShowCount) {
        $('#viewmoreQuizFamiliar').hide();
    }
}

function BlogLoadmoreNonFamiliar() {
    var initialShowCount = getInitialCard();
    var $viewMoreButton = $('#viewmoreblogNonFamiliar');
    var totalItems = $('.cardDataBlogNonFamiliar .blogitemNonFamiliar').length;
    var currentlyVisibleCount = $('.cardDataBlogNonFamiliar .blogitemNonFamiliar:visible').length;

    if ($viewMoreButton.text().trim() === "Load Less") {
        $('.cardDataBlogNonFamiliar .blogitemNonFamiliar').hide();
        $('.cardDataBlogNonFamiliar .blogitemNonFamiliar').slice(0, initialShowCount).show();
        $viewMoreButton.text('Load More');
        const element = document.querySelector('.cards-for-you');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        var newShowCount = currentlyVisibleCount + incrementAmount;

        if (newShowCount >= totalItems) {
            newShowCount = totalItems;
            $viewMoreButton.text('Load Less');
        } else {
            $viewMoreButton.text('Load More');
        }

        $('.cardDataBlogNonFamiliar .blogitemNonFamiliar').slice(0, newShowCount).show();
    }
}   
function VideoLoadmoreNonFamiliar() {
    var $viewMoreButton = $('#viewmoreVideoNonFamiliar');
    var totalItems = $('.cardDataVideoNonFamiliar .VideoitemNonFamiliar').length;
    var currentlyVisibleCount = $('.cardDataVideoNonFamiliar .VideoitemNonFamiliar:visible').length;

    if ($viewMoreButton.text().trim() === "Load Less") {
        $('.cardDataVideoNonFamiliar .VideoitemNonFamiliar').hide();
        $('.cardDataVideoNonFamiliar .VideoitemNonFamiliar').slice(0, initialShowCardCount).show();
        $viewMoreButton.text('Load More');
        const element = document.querySelector('.cards-for-you');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        var newShowCount = currentlyVisibleCount + incrementAmount;

        if (newShowCount >= totalItems) {
            newShowCount = totalItems;
            $viewMoreButton.text('Load Less');
        } else {
            $viewMoreButton.text('Load More');
        }

        $('.cardDataVideoNonFamiliar .VideoitemNonFamiliar').slice(0, newShowCount).show();
    }
}
function quizLoadmoreNonFamiliar() {
    var $viewMoreButton = $('#viewmoreQuizNonFamiliar');
    var totalItems = $('.cardDataQuizNonFamiliar .QuizitemNonFamiliar').length;
    var currentlyVisibleCount = $('.cardDataQuizNonFamiliar .QuizitemNonFamiliar:visible').length;

    if ($viewMoreButton.text().trim() === "Load Less") {
        $('.cardDataQuizNonFamiliar .QuizitemNonFamiliar').hide();
        $('.cardDataQuizNonFamiliar .QuizitemNonFamiliar').slice(0, initialShowCardCount).show();
        $viewMoreButton.text('Load More');
        const element = document.querySelector('.cards-for-you');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        var newShowCount = currentlyVisibleCount + incrementAmount;

        if (newShowCount >= totalItems) {
            newShowCount = totalItems;
            $viewMoreButton.text('Load Less');
        } else {
            $viewMoreButton.text('Load More');
        }

        $('.cardDataQuizNonFamiliar .QuizitemNonFamiliar').slice(0, newShowCount).show();
    }
}
function BlogLoadmoreFamiliar() {
    var initialShowCount = getInitialCard();
    var $viewMoreButton = $('#viewmoreblogFamiliar');
    var totalItems = $('.cardDataBlogFamiliar .blogitemFamiliar').length;
    var currentlyVisibleCount = $('.cardDataBlogFamiliar .blogitemFamiliar:visible').length;

    if ($viewMoreButton.text().trim() === "Load Less") {
        $('.cardDataBlogFamiliar .blogitemFamiliar').hide();
        $('.cardDataBlogFamiliar .blogitemFamiliar').slice(0, initialShowCount).show();
        $viewMoreButton.text('Load More');
        const element = document.querySelector('.cards-for-you');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        var newShowCount = currentlyVisibleCount + incrementAmount;

        if (newShowCount >= totalItems) {
            newShowCount = totalItems;
            $viewMoreButton.text('Load Less');
        } else {
            $viewMoreButton.text('Load More');
        }

        $('.cardDataBlogFamiliar .blogitemFamiliar').slice(0, newShowCount).show();
    }
}

function VideoLoadmoreFamiliar() {
    var $viewMoreButton = $('#viewmoreVideoFamiliar');
    var totalItems = $('.cardDataVideoFamiliar .VideoitemFamiliar').length;
    var currentlyVisibleCount = $('.cardDataVideoFamiliar .VideoitemFamiliar:visible').length;

    if ($viewMoreButton.text().trim() === "Load Less") {
        $('.cardDataVideoFamiliar .VideoitemFamiliar').hide();
        $('.cardDataVideoFamiliar .VideoitemFamiliar').slice(0, initialShowCardCount).show();
        $viewMoreButton.text('Load More');
        const element = document.querySelector('.cards-for-you');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        var newShowCount = currentlyVisibleCount + incrementAmount;

        if (newShowCount >= totalItems) {
            newShowCount = totalItems;
            $viewMoreButton.text('Load Less');
        } else {
            $viewMoreButton.text('Load More');
        }

        $('.cardDataVideoFamiliar .VideoitemFamiliar').slice(0, newShowCount).show();
    }
}
function quizLoadmoreFamiliar() {
    var $viewMoreButton = $('#viewmoreQuizFamiliar');
    var totalItems = $('.cardDataQuizFamiliar .QuizitemFamiliar').length;
    var currentlyVisibleCount = $('.cardDataQuizFamiliar .QuizitemFamiliar:visible').length;

    if ($viewMoreButton.text().trim() === "Load Less") {
        $('.cardDataQuizFamiliar .QuizitemFamiliar').hide();
        $('.cardDataQuizFamiliar .QuizitemFamiliar').slice(0, initialShowCardCount).show();
        $viewMoreButton.text('Load More');
        const element = document.querySelector('.cards-for-you');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        var newShowCount = currentlyVisibleCount + incrementAmount;

        if (newShowCount >= totalItems) {
            newShowCount = totalItems;
            $viewMoreButton.text('Load Less');
        } else {
            $viewMoreButton.text('Load More');
        }

        $('.cardDataQuizFamiliar .QuizitemFamiliar').slice(0, newShowCount).show();
    }
}


$('.unique-tabs').on('click', function(e) {
    
    e.preventDefault();

    // Remove active class from all tabs and contents
    $('.unique-tabs').removeClass('active');
    $('.tab-content').removeClass('active');

    // Add active class to the clicked tab and corresponding content
    const target = $(this).find('a').data('target');
    $(this).addClass('active');
    $(`#${target}-content`).addClass('active');
    binding_learning_data();
    $('#viewmoreblogNonFamiliar').empty().append('Load More');
    $('#viewmoreVideoNonFamiliar').empty().append('Load More');
    $('#viewmoreQuizNonFamiliar').empty().append('Load More');
    $('#viewmoreblogFamiliar').empty().append('Load More');
    $('#viewmoreVideoFamiliar').empty().append('Load More');
    $('#viewmoreQuizFamiliar').empty().append('Load More');
});