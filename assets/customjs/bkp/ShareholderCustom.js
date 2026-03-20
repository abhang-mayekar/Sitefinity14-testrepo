function CommonFiltered() {
    //$('.scroll-slider').empty();
    Years = $("select[name='selectYear']").val();
    Months = $("select[name='selectMonth']").val();
    Category = $(".vertical-tab-link.active").text().trim();
    var htmlAppend = "";
    if (Years != "Select Year" && Months != "Select Month") {
        $.ajax({
            url: window.location.pathname.replace(/\/+$/, '') + '/GetFilteredData',
            type: "POST",
            async: false,
            data: {
                Frequency: null,
                Years: Years,
                Months: null,
                Category: Category
            }, // Data to send (for POST requests)
            success: function (response) {
                var FilterData = response.data;
                var appendHTML = '';
                var activeId = $(".vertical-tab-link.active").attr("id");

                if (FilterData && FilterData.length > 0) {
                    if (activeId == "Filter View Port with Title" || activeId == "Filter View Port") {

                        //appendHTML += '<ul class="download-list">'; // Open ul once
                        //if (activeId == "Filter View Port with Title") {
                        //    appendHTML += item.ShareHolderDescription;
                        //}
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
                                    } if (a.Url.toLowerCase().includes(".html")) {
                                        $.get(a.Url, function (data) {
                                            var htmlContent = $("<div>").html(data); // Wrap data in a temporary div
                                            console.log(data);
                                            // var a = data;
                                            var extractedUrl = htmlContent.find("a").attr("href") || "#";

                                            var appendHTML = '<li class="download-item">'; // Fixed class name formatting
                                            // appendHTML += '<div>';
                                            appendHTML += '<span class="icon icon-link-circle"></span>';
                                            appendHTML += '<div class="filename-wrap flex justify-between">';
                                            appendHTML += '<a href="' + extractedUrl + '" class="filename" target="_blank">' + a.Title + '</a>';
                                            //appendHTML += '</div>';
                                            appendHTML += '</div></li>';

                                            //  $(".list-cont").find(item.ShareHolderDescription).text().append(appendHTML);

                                            var text = item.ShareHolderDescription;
                                            var extractedText = text.split('>')[1].split('<')[0];
                                            // $(".list-cont:contains(" + extractedText +") ul").append(appendHTML);
                                            //$(".list-cont:contains(" + extractedText + ")").parent("scroll-slider").find(".download-list").append(appendHTML);
                                            $(".list-cont:contains(" + extractedText + ")").next("ul").append(appendHTML);

                                            //$("#yourTargetElement").append(appendHTML); // Append to a specific element
                                        });

                                        //$.ajax({
                                        //    url: a.Url,
                                        //    type: "GET",
                                        //    success: function (data) {
                                        //        var htmlContent = $("<div>").html(data);
                                        //        var extractedUrl = htmlContent.find("a").attr("href") || "#";
                                        //        appendHTML += '<li class="download-item">';
                                        //        appendHTML += '<span class="icon icon-link-circle"></span>';
                                        //        appendHTML += '<div class="filename-wrap flex justify-between">';
                                        //        appendHTML += '<a href="' + extractedUrl + '" class="filename" target="_blank">' + a.Title + '</a>';
                                        //        appendHTML += '</div></li>';
                                        //    }
                                        //});
                                        //$(".download-list").append(appendHTML);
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

               // $(".scroll-slider").append(appendHTML);
                 $(".youfundway-list.active .scroll-slider").empty().append(appendHTML);
            },
            error: function (xhr, status, error) {
                console.log("Error:", error);
            }
        });
    }
}

function CommonTableData() {
    Years = $("select[name='selectYear']").val();
    //var htmlAppend = "";
    $.ajax({
        url: window.location.pathname.replace(/\/+$/, '') + '/GetFilteredTData',
        type: "POST",
        data: {
            Years: Years
        },
        success: function (response) {
            var FilterData = response.data;
            var CatData = response.category;
            //CatData.sort((a, b) => a.sequence - b.sequence);
            var appendHtml = "";
            $(".your-table-class").empty();

            //var appendHtml = "";
            //$(".your-table-class").empty();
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
                                    appendHtml += '<td class="valign-center"><a href="' + a.Url + '"><span class="icon icon-pdf"></span></a></td>';
                                }
                                if (a.Url.toLowerCase().includes(".html")) {
                                    // var extractedUrl = "";
                                    var urlObject = new URL(a.Url);
                                    var domain = urlObject.origin; // "https://drnewuatsite.axisbank.com"
                                    var remainingPath = a.Url.replace(domain, ""); // Remove domain from URL

                                    // Use current domain from window.location
                                    var newUrl = window.location.origin + remainingPath;
                                    var data = getDataSync(newUrl);
                                    var htmlContent = $("<div>").html(data);
                                    extractedUrl = htmlContent.find("a").attr("href") || "#";
                                    if (extractedUrl.includes(".html")) {
                                        appendHtml += '<td class="valign-center"><a href="' + extractedUrl + '"><span class="icon icon-web-fill"></span></a></td>';
                                    } else {
                                        appendHtml += '<td class="valign-center"><a href="' + extractedUrl + '"><span class="icon icon-youtube-fill"></span></a></td>';
                                    }





                                    //$(".your-table-class").append(appendHtml);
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

        }
    });

}
function getDataSync(newUrl) {
    var result = null;
    $.ajax({
        url: newUrl,
        type: "GET",
        async: false, // Synchronous request
        success: function (data) {
            result = data;
        },
        error: function (xhr, status, error) {
            console.error("Error:", error);
        }
    });
    return result;
}
$(".singleselect").change(function () {
    if ($(this).attr("id") === "YearDD") {
        CommonTableData();
    }
    else {
        CommonFiltered();
    }

});

$(".redirect").on("click", function (e) {
    e.preventDefault(); // Prevent default link behavior
    var url = $(this).attr("href"); // Get href value
    if (url) {
        window.location.href = url; // Redirect
    }
});
