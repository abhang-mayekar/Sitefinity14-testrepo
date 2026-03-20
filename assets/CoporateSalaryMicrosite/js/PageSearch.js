
    $(".searchPage").on("keyup", function () {
        var keyword = $(this).val();
        if (keyword.length >= 2) {
            $.ajax({
                url: "/PageSearch/GetPagesByKeyword",
                type: "POST",
                data: { keyword: keyword },
                success: function (data) {
                    var resultHtml = "";
                    resultHtml += "<ul class='search-dropdown'>";
                    if (data.length == 0) {
                        resultHtml += "<li class='dropdown-item no-result'><span class='time-icon time-icon icon-time-line'></span>No Result Found</li>";

                    }
                    else
                        data.forEach(function (item) {
                            resultHtml += "<li class='dropdown-item'><span class='time-icon icon-time-line'></span><a href=/" + item.Url.replace('~/', '') + ">" + item.Title + "</a></li> ";
                        });
                    resultHtml += "</ul>";
                    $(".searchdropdown-wrapper").html(resultHtml);
                }
            });
        } else {
            $(".searchdropdown-wrapper").empty();
        }
    });


//$(".search-dropdown").on("click", ".no-result", function () {
//    $(".no-results-container").show();
//});

$(".searchdropdown-wrapper").on("click", ".no-result", function () {
    showNoSearchResults();
});


$("#close-btn").on("click", function () {
    hideNoSearchResults();
});

$(".suggestion-item").on("click", function (e) {
    e.preventDefault(); // prevent default anchor behavior
    let CategoryName = $(this).data("category");
    localStorage.removeItem("quiz");
    CategoryData = {
        CategoryName: $.trim(CategoryName || "")
    };
    postRedirectCat('/know-your-money', CategoryData);
}
);

function postRedirectCat(url, data) {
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