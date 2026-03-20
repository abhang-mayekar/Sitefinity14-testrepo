$(document).ready(function () {
    let windowWidth = $(window).width();
    let device = "";

    if (windowWidth >= "767") {
        device = $(".onlydesktop .filter-wrapper .filter-item");
    }
    else {
        device = $(".onlymobile .filter-wrapper .filter-item");
    }
    let getCurrentCategory = $("section.income-salary").attr("id");

    device.each(function () {

        if ($(this).find("p").text() == getCurrentCategory) {

            $('.filter-wrapper .filter-item').removeClass("active");
            $(this).addClass("active");
            $('.filter-item.active').trigger('click');
        }
    });


    //QuizActivation();
    HideDropDown();

});

function decimaltobinary(e) {
    return parseInt(e, 10).toString(2);
}

$(".filter-wrapper .filter-item").on('click', function (e) {
    e.preventDefault();
    $(".blog-dropdown-list .blog-dropdown-link").removeClass("active");
    $(".blog-dropdown .blog-dropdown-toggle").text("All");
    $(".blog-dropdown-list:first .blog-dropdown-link").addClass("active");
    let CategoryName = $(this).find("p").text();
    $.ajax({
        type: "POST",
        url: window.location.pathname.replace(/\/+$/, '') + '/GetCategoryCards',
        data: { CategoryName },
        success: function (response) {

            FilterResult = response.value;
            var filter = ["Blog", "Infographic", "Video"];
            var lstfiltercat = [];
            var lstfilter = [];
            var lstfiltercount = [];
            for (i = 0; i < FilterResult.length; i++) {
                if (FilterResult[i].ContentHubType != 'Quiz') {
                    var t = decimaltobinary(FilterResult[i].ContentHubType).split("");
                    for (catlength = 0; catlength < filter.length && t.length != filter.length; catlength++) t.splice(0, 0, "0");
                    t = t.reverse();
                    var a = [];
                    for (x = 0; x < t.length; x++) 1 == t[x] && (a.push(filter[x]), -1 == jQuery.inArray(filter[x], lstfiltercat) && lstfiltercat.push(filter[x]), lstfiltercount.push(filter[x]));
                    FilterResult[i].ContentHubType = a.join(", ");
                }
            }
            for (var r = 0; r < lstfiltercount.length; r++) lstfilter[lstfiltercount[r]] ? lstfilter[lstfiltercount[r]]++ : (lstfilter[lstfiltercount[r]] = 1);
            let html = '';
            html += '<div class="grid-sizer"></div>'
            FilterResult.sort(function (a, b) {
                return new Date(b.PublishedDate) - new Date(a.PublishedDate);
            });
            FilterResult.sort(function (a, b) {
                return (b.TrendingArticles === true) - (a.TrendingArticles === true);
            });

            $.each(FilterResult, function (i, item) {
                let trendingClass = item.TrendingArticles ? 'trending' : '';
                let type = item.ContentHubType.toString();
                let imageUrl = item.CategoryPageCardImage?.[0]?.Url || "";
                let url = '/' + item.UrlName;
                let title = item.Title;
                let readTime = item.DetailPageReadTime;
                let viewCount = item.DetailPageViewCount;
                let isoDate = item.PublishedDate;
                let date = new Date(isoDate);

                let formatted = date.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                });


                if (type === "Infographic") {
                    html += `
<a href="/financial-firsts${url}" class="bento-item infographics ${trendingClass}">
    <div class="bento-item-inner">
        <div class="trending-card"><span class="icon icon-trending"></span></div>
        <div class="card-arrow"><span class="icon icon-upper-arrow"></span></div>
        <div class="card-img">
            <picture>
                <source data-srcset="${imageUrl}" type="image/webp">
                <img src="${imageUrl}" alt="infographics-1" width="374" height="378">
            </picture>
        </div>
        <div class="card">
            <div class="card__type">
                <span class="icon icon-infographic"></span>
                <p>Infographics</p>
            </div>
            <h3 class="card__title truncate-content">${title}</h3>
            
        </div>
    </div>
</a>`;
                } else if (type === "Blog") {
                    html += `
<a href="/financial-firsts${url}" class="bento-item blogs ${trendingClass}">
    <div class="bento-item-inner">
        <div class="trending-card"><span class="icon icon-trending"></span></div>
        <div class="card-arrow"><span class="icon icon-upper-arrow"></span></div>
        <div class="card-img">
            <picture>
                <source data-srcset="${imageUrl}" type="image/webp">
                <img src="${imageUrl}" alt="blog-2" width="374" height="468">
            </picture>
        </div>
        <div class="card">
            <div class="card__type">
                <span class="icon icon-blog"></span>
                <p>Blog</p>
            </div>
            <h3 class="card__title truncate-content">${title}</h3>
            
        </div>
    </div>
</a>`;
                } else if (type === "Video") {
                    html += `
<a href="/financial-firsts${url}" class="bento-item video ${trendingClass}">
    <div class="bento-item-inner">
        <div class="trending-card"><span class="icon icon-trending"></span></div>
        <div class="card-img">
            <picture>
                <source data-srcset="${imageUrl}" type="image/webp">
                <img src="${imageUrl}" alt="video-1" width="1950" height="1300">
            </picture>
            <div class="card-play"> <span class="icon icon-play-icon"></span></div>
        </div>
        <div class="card">
            <div class="card__type">
                <span class="icon icon-video"></span>
                <p>Video</p>
            </div>
            <h3 class="card__title truncate-content">${title}</h3>
           
        </div>
    </div>
</a>`;
                }
                else if (type === "Quiz") {
                    html += `
<a href="/financial-firsts${url}" class="bento-item quiz ${trendingClass}">
    <div class="bento-item-inner">
        <div class="trending-card"><span class="icon icon-trending"></span></div>
        <div class="card-arrow"><span class="icon icon-upper-arrow"></span></div>
        <div class="card-img">
            <picture>
                <source data-srcset="${imageUrl}" type="image/webp">
                <img src="${imageUrl}" alt="infographics-1" width="374" height="378">
            </picture>
        </div>
        <div class="card">
            <div class="card__type">
                <span class="icon icon-infographic"></span>
                <p>Quiz</p>
            </div>
            <h3 class="card__title truncate-content">${title}</h3>
            
        </div>
    </div>
</a>`;
                }
            });

            $('.bento-grid').empty().append(html);
           
            dropdownListing();
            QuizActivation();
            HideDropDown();

          

        }
    });
    //QuizbyCategory(CategoryName);
});

function QuizbyCategory(CategoryName) {
    $.ajax({
        type: "POST",
        url: window.location.pathname.replace(/\/+$/, '') + '/GetQuizByCategory',
        data: { CategoryName },
        success: function (response) {

            FilterResult = response.value;

            $('#quiz-container').html('');
            if (FilterResult.length > 0) {

                var questionHtml = '';
                $.each(FilterResult, function (index, question) {
                    questionHtml += `<div class="question-container" >
                    <div class="question-wrap">
                        <h3 class="question">`+ question.Question + `</h3>
                        <div class="quiz-no-wrap"> <span class="intialcount quizcount">`+ (index + 1) + `</span><span>/</span><span class="finalcount quizcount">` + FilterResult.length + `</span></div>
                    </div>
                    <ul class="options-wrap">
                        <li class="option">
                            <input id="que`+ index + 1 + `Options1" type="radio" name="que1-ans">
                            <label for="que`+ index + 1 + `Options1" data-answer=` + (question.Option1 == question.Answer ? "true" : "false") + ` class="option-label">
                                <div class="option-wrap"><span class="option-no">A</span><span id="lavelOption1" class="option-text">`+ question.Option1 + `</span></div><span class="icon"> </span>
                            </label>
                        </li>
                        <li class="option">
                            <input id="que`+ index + 1 + `Options2" type="radio" name="que1-ans">
                            <label for="que`+ index + 1 + `Options2" data-answer=` + (question.Option2 == question.Answer ? "true" : "false") + ` class="option-label">
                                <div class="option-wrap"><span class="option-no">B</span><span id="lavelOption2" class="option-text">`+ question.Option2 + `</span></div><span class="icon"> </span>
                            </label>
                        </li>`
                    if (question.Option3) {
                        questionHtml += `<li class="option">
                            <input id="que`+ index + 1 + `Options3" type="radio" name="que1-ans">
                            <label for="que`+ index + 1 + `Options3" data-answer=` + (question.Option3 == question.Answer ? "true" : "false") + ` class="option-label">
                                <div class="option-wrap"><span class="option-no">C</span><span id="lavelOption3" class="option-text">`+ question.Option3 + `</span></div><span class="icon"> </span>
                            </label>
                        </li>`
                    }
                    if (question.Option4) {
                    questionHtml += `< li class="option" >
                            <input id="que`+ index + 1 + `Options4" type="radio" name="que1-ans">
                            <label for="que`+ index + 1 + `Options4" data-answer=` + (question.Option4 == question.Answer ? "true" : "false") + ` class="option-label">
                                <div class="option-wrap"><span class="option-no">C</span><span id="lavelOption3" class="option-text">`+ question.Option4 + `</span></div><span class="icon"> </span>
                            </label>
                        </li>`
                        }
                    questionHtml += `</ul>
                    <div class="correct-ans-wrap">
                        <p class="text">
                            Correct Answer
                            <ul class="ans-list">
                                <li class="ans-item">Simple to follow: No complex spreadsheets needed.</li>
                                <li class="ans-item">Balanced lifestyle: You're not cutting out fun, but also not ignoring the future.</li>
                            </ul>
                        </p>
                    </div>
                </div>`;

                });

                questionHtml += `<div class="btn-wrap">
                <button id="backbtn" type="button" title="" class="btn btn-secondary back-btn">Back</button>
                <button id="nextbtn" type="button" title="" class="btn btn-primary next-btn">Next</button>
                <button id="submitbtn" type="button" title="" disabled class="btn btn-primary submit-btn">Submit</button>
            </div>`;
                $('#quiz-container').append(questionHtml);
                $(".question-container:first").show();
                quiz();
            }
        }
    });
}

function setupScrollLazyLoad(iso, itemsPerPage = 9, itemsPerScroll = 3) {
    let $items = "";
    let activeDropdown = $(".blog-dropdown .blog-dropdown-toggle.selected").last().text().replace("All", "").trim().toLowerCase();
    if (activeDropdown != "") {
        let appendToClass = "." + activeDropdown;
        $items = $(".bento-item" + appendToClass);
    }
    else {

        $items = $(".bento-item");
    }
    let currentCount = itemsPerPage;

    // Hide all items initially, show only the first batch
    $items.hide().slice(0, currentCount).show();
    iso.isotope("layout");

    function loadMoreItems() {
        const nextCount = currentCount + itemsPerScroll;
        $items.slice(currentCount, nextCount).show();
        currentCount = nextCount;
        iso.isotope("layout");
    }

    // Scroll trigger logic
    $(window).off("scroll.lazyload").on("scroll.lazyload", function () {
        const gridBottom = $(".bento-grid").offset().top + $(".bento-grid").outerHeight();
        const scrollBottom = $(window).scrollTop() + $(window).height();

        // Trigger when user is near the bottom of the grid
        if (scrollBottom + 100 >= gridBottom) {
            if (currentCount < $items.length) {
                loadMoreItems();
            }
        }
    });
}

// Hide the value in dropdown if there is 0 data
function HideDropDown(){
      //Hide dropdown func
            const types = [
                { class: "infographics", label: "Infographics" },
                { class: "video", label: "Video" },
                { class: "blogs", label: "Blogs" },
                { class: "quiz", label: "Quiz" }
            ];

            types.forEach(type => {
                const isPresent = $(".bento-grid .bento-item").hasClass(type.class);

                $(".blog-dropdown-list .blog-dropdown-item").each(function () {
                    const linkText = $(this).find(".blog-dropdown-link").text().trim();
                    if (linkText === type.label) {
                        $(this).toggle(isPresent); // show if present, hide if not
                    }
                });
            });
}

function QuizActivation() {
    //Active Quiz if user is coming from Home Page Quiz Section
    let quiz = localStorage.getItem("quiz");
    if (quiz && quiz.trim() !== "") {
        $(".blog-dropdown-toggle").text("Quiz").addClass("selected");
        $(".blog-dropdown-link").removeClass("active");
        $(".blog-dropdown-item a").removeAttr("data-selected");
        $('.blog-dropdown-link[data-target="quiz"]')
            .addClass("active")
            .attr("data-selected", "true")
            .trigger("click");
        localStorage.removeItem("quiz");
    }
}
