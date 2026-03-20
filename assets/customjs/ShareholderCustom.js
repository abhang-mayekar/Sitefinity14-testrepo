$(document).ready(function () {

    if ($("title").text() === "\n\tOther Presentations\n") {
            $("title").text("Financial Results and Other Presentations");
        }

});

function CommonFiltered() {
    $('.loader-wrap').addClass('show');

    var ActiveView = $(".youfundway-list.active").attr("id");
    var Years = $('#' + ActiveView).find("select[name='selectYear']").val();
    var Months = $('#' + ActiveView).find("select[name='selectMonth']").val();
    var Category = $(".vertical-tab-link.active").text().trim();
    var widgetTitle = "";    
     $("section").each(function () {
        var section = $(this); // Current section
        widgetTitle= section.find("input").val(); // Get input value
        
        console.log("Input Value:", widgetTitle);

    });
    var htmlAppend = "";
    if (Years != "Select Year" && Months != "Select Month") {
        
        $.ajax({
            url: window.location.pathname.replace(/\/+$/, '') + '/GetFilteredData',
            type: "POST",
            async: true,
            data: {
                Frequency: "",
                Years: Years,
                Months: Months,
                Category: Category,
                widgetTitle:widgetTitle
            }, 
            success: function (response) {
                var FilterData = response.data;
                var appendHTML = '';
                var activeId = $(".vertical-tab-link.active").attr("id");

                if (FilterData && FilterData.length > 0) {
                    if (activeId == "Filter View Port with Title" || activeId == "Filter View Port") {


                        $.each(FilterData, function (i, item) {
                            if (activeId == "Filter View Port with Title") {
                                appendHTML += item.ShareHolderDescription;
                            }
                            appendHTML += '<ul class="download-list">';
                            if (item.PDF && Array.isArray(item.PDF) && item.PDF.length > 0) {
                                item.PDF.forEach(function (a) {
                                    if (a.Url.toLowerCase().includes(".pdf")) {
                                        appendHTML += '<li class="download-item">';
                                        appendHTML += '<span class="icon icon-pdf"></span>';
                                        appendHTML += '<div class="filename-wrap flex justify-between">';
                                        appendHTML += '<a href="' + a.Url + '" target="_blank" class="filename">' + a.Title + '</a>';
                                        appendHTML += '<a href="' + a.Url + '" target="_blank" rel="nofollow">';
                                        appendHTML += '<span class="download-icon icon-external-link-fill"></span></a>';
                                        appendHTML += '</div></li>';
                                    } else {
                                        appendHTML += '<li class="download-item">';
                                        appendHTML += '<span class="icon icon-link-circle"></span>';
                                        appendHTML += '<div class="filename-wrap flex justify-between">';
                                        appendHTML += '<a href="' + a.Url + '" target="_blank" class="filename">' + a.Title + '</a>';
                                        appendHTML += '<a href="' + a.Url + '" target="_blank" rel="nofollow">';
                                        appendHTML += '<span class="download-icon icon-external-link-fill"></span></a>';
                                        appendHTML += '</div></li>';
                                    }
                                });
                            } else {
                                appendHTML += '<li>NO DATA FOUND !!!!</li>';
                            }
                            appendHTML += '</ul>'; // Close ul once
                        });
                        // appendHTML += '</ul>'; // Close ul once
                    } else {
                        appendHTML += '<ul class="download-list">'; // Open ul once

                        $.each(FilterData, function (i, item) {
                            if (item.PDF && Array.isArray(item.PDF) && item.PDF.length > 0) {
                                item.PDF.forEach(function (a) {
                                    appendHTML += '<li class="download-item">';
                                    appendHTML += '<span class="icon icon-pdf"></span>';
                                    appendHTML += '<div class="filename-wrap flex justify-between">';
                                    appendHTML += '<a href="' + a.Url + '" target="_blank" class="filename">' + a.Title + '</a>';
                                    appendHTML += '<a href="' + a.Url + '" target="_blank" rel="nofollow">';
                                    appendHTML += '<span class="download-icon icon-external-link-fill"></span></a>';
                                    appendHTML += '</div></li>';
                                });
                            } else {
                                appendHTML += '<li>NO DATA FOUND !!!!</li>';
                            }
                        });
                        appendHTML += '</ul>'; // Close ul once
                    }
                } else {
                    appendHTML += '<ul class="download-list"><li>NO DATA FOUND !!!!</li></ul>';
                }

                $(".youfundway-list.active .scroll-slider").empty().append(appendHTML);
                $('.loader-wrap').removeClass('show');
            },
            error: function (xhr, status, error) {
                console.log("Error:", error);
                $('.loader-wrap').removeClass('show');
            }
        });
    }
}

function CommonTableData() {
    var Years = $("select[name='selectYear']").val();
    //var htmlAppend = "";
    $('.loader-wrap').addClass('show');
    $.ajax({
        url: window.location.pathname.replace(/\/+$/, '') + '/GetFilteredTData',
        type: "POST",
        data: {
            Years: Years
        },
        success: function (response) {
            var FilterData = response.data;
            var CatData = response.category;
            var appendHtml = "";
            $(".your-table-class").empty();

            $.each(CatData.sort((a, b) => a.Sequence - b.Sequence), function (index, item) {
                appendHtml += '<tr>';
                appendHtml += '<td class="valign-center">' + item.Title + '</td>';



                for (var i = 1; i <= 4; i++) {
                    var hasData = false;
                    var filteredItems = FilterData.filter(q => q.ItemDefaultUrl.includes("/" + item.Title.replace(/ /g, "-").toLowerCase() + "/") && q.Sequence === i);

                    if (filteredItems.length > 0) {
                        var item1 = filteredItems[0];
                        var count = item1.PDF.length;

                        if (count > 0) {
                            item1.PDF.forEach(function (a) {

                                if (a.Url.includes(".pdf")) {
                                    appendHtml += '<td class="valign-center"><a target="_blank" href="' + a.Url + '"><span class="icon icon-pdf"></span></a></td>';
                                }
                                else {
                                    if (a.Url.includes(".html")) {
                                        appendHtml += '<td class="valign-center"><a href="' + a.Url + '"><span class="icon icon-web-fill"></span></a></td>';
                                    } else {
                                        appendHtml += '<td class="valign-center"><a target="_blank" href="' + a.Url + '"><span class="icon icon-youtube-fill"></span></a></td>';
                                    }
                                }
                            });
                        }
                        hasData = true;
                    }

                    if (!hasData) {
                        appendHtml += '<td class="valign-center"></td>';
                    }
                }
                appendHtml += '</tr>';
            });

            $(".your-table-class").append(appendHtml);
            $('.loader-wrap').removeClass('show');
        }
    });

}



$(".singleselect").change(function () {
    if ($(this).attr("id") === "YearDD") {

        CommonTableData();
    }
    else {
        CommonFiltered();
        if(!($(".vertical-tab-link.active .scroll-slider").hasClass("list-cont"))){
            $(".download-list:not(:last-child)").css("margin-bottom", "1rem");
        }
    }

});



$(".redirect").on("click", function (e) {
    e.preventDefault(); // Prevent default link behavior
    var url = $(this).attr("href"); // Get href value
    if (url) {
        window.location.href = url; // Redirect
    }
});





//Reduce Spacing if title is not available
if(!($(".vertical-tab-link.active .scroll-slider").hasClass("list-cont"))){
    $(".download-list:not(:last-child)").css("margin-bottom", "1rem");
}