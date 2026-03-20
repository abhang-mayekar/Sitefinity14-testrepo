var CategoryData = {}

$(".btn.btn-secondary").on('click', function (e) {
    if ($(this).text().trim() == "View all") {
        e.preventDefault();
        let CategoryName = $(this).closest("section").data("category");
        localStorage.removeItem("quiz");
        CategoryData = {
            CategoryName: $.trim(CategoryName || "")
        };
        postRedirect('/know-your-money', CategoryData);

    }
});

$(".btn.btn-primary.next-btn").on('click', function (e) {
    if ($(this).text().trim() == "Explore more") {
        e.preventDefault();
        let CategoryName = $(this).closest("section").data("category");
        localStorage.setItem("quiz", "quiz");
        CategoryData = {
            CategoryName: $.trim(CategoryName || "")
        };
        postRedirect('/know-your-money', CategoryData);
    }
});
function postRedirect(url, data) {
    var form = $('<form>', {
        action: url,
        method: 'GET',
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

//LoadMore Func
var initialShowCardCountDesktop = 4;
var initialShowCardCountMobile = 4;
var incrementAmount = 5;
function getInitialCardCount() {

    if (window.innerWidth <= 768) {
        return initialShowCardCountMobile;
    } else {
        return initialShowCardCountDesktop;
    }
}
var initialShowCount = getInitialCardCount();

$('#faq .accord-list .accord-item').hide();
$('#faq .accord-list .accord-item').slice(0, initialShowCount).show();

if ($('#faq .accord-list .accord-item').length <= initialShowCount) {
    $('#viewmore').hide();
}

function LoadMoreFunc() {


    var $viewMoreButton = $('#viewmore');
    var totalItems = $('#faq .accord-list .accord-item').length;
    var currentlyVisibleCount = $('#faq .accord-list .accord-item:visible').length;

    if ($viewMoreButton.text().trim() === "See Less") {
        var initialShowCount = getInitialCardCount();
        $('#faq .accord-list .accord-item').hide();
        $('#faq .accord-list .accord-item').slice(0, initialShowCount).show();
        $viewMoreButton.text('See more');
        const element = document.querySelector('.still-have-question');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        var newShowCount = currentlyVisibleCount + incrementAmount;

        if (newShowCount >= totalItems) {
            newShowCount = totalItems;
            $viewMoreButton.text('See Less');
        } else {
            $viewMoreButton.text('See more');
        }

        $('#faq .accord-list .accord-item').slice(0, newShowCount).show();
    }
};