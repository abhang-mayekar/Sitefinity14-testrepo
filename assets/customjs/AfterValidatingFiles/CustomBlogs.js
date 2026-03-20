$(document).ready(function () {


    //Active Category / Sub-Category


    var checkcategory;
    var checkSubcategory;
    var parentId;
    var ActiveCatSpace;
    var ActiveSubCatSpace;
    var getCategory = window.location.pathname.replace(/^\/|\/$/g, '').split('/').pop();
      
    var ActiveCat = toTitleCase(getCategory);

    ActiveCat = ActiveCat.replace(/\n/g, '').replace(/\t/g, '').toLowerCase();
    ActiveCategory();
    ActiveSubCategory();

     function toTitleCase(str) {
      return str.split(/-|\s+/)
                .map(function(word) {
                  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
                })
                .join(' ');
    }


    function ActiveCategory() {
        $('.tab_slider .item a').each(function () {

            let checkcategory = $(this).text().replace(/\s+/g, ' ').replace(/'/g, '').trim().toLowerCase();    


            if (ActiveCat == "Quiz" || ActiveCat == "Video" || ActiveCat == "Blogs") {
                if (checkcategory == "All") {
                    $(this).addClass("active");
                    return false;
                }
            }
            ActiveCatSpace = checkcategory + " ";
            if (ActiveCat.includes(checkcategory) || ActiveCat.includes(ActiveCatSpace)) {
                $(this).addClass("active");
                return false;

            }

        });

    }
    function ActiveSubCategory() {
        $('.sliderbadgewrap .badge_cont a').each(function () {

            checkSubcategory = $(this).text().replace(/\s+/g, ' ').replace(/'/g, '').trim().toLowerCase();    
            ActiveSubCatSpace = checkSubcategory + " ";


            if (ActiveCat.includes(checkSubcategory) || ActiveCat.includes(ActiveSubCatSpace)) {
                $(this).addClass("active");
                $(this).parent().addClass('active');
                parentId = $(this).parent().attr('id');
                return false;

            }

        });

        $('.tab_slider .item a').each(function () {

            let checkcategory = ($(this).text());

            if (checkcategory == parentId) {
                $(this).addClass("active");
                return false;

            }

        });

    }


    let paginationHtml = "";
    var perPage = 9;
    var totalCount = $('.bitstories .bitstoriesGallary .cards-wrapper').data('count');
    let totalPages = Math.ceil(totalCount / perPage);
    renderPagination(totalCount, 1, perPage);

    function renderPagination(totalCount, currentPage = 1, perPage = 9) {
        // Previous button
        paginationHtml += `<li><a href="#" class="prevBtn pagelink${currentPage === 1 ? ' disabled' : ''}" data-sf-ec-immutable="">Previous</a></li>`;

        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            paginationHtml += `<li><a href="#" class="number pagelink${i === currentPage ? ' active' : ''}" data-page="${i}" data-sf-ec-immutable="">${i}</a></li>`;
        }

        // Next button
        paginationHtml += `<li><a href="#" class="nextBtn pagelink${currentPage === totalPages ? ' disabled' : ''}" data-sf-ec-immutable="">Next</a></li>`;

        $("ul.pagination").empty().append(paginationHtml);
        YTvideopopup();

    }

    let totalCards = $('.pagination .pagelink.number').length;
    let currentPage = parseInt($(".pagination .pagelink.active").data("page")) || 1;

    // Initial visibility on page load
    updatePaginationVisibility(currentPage, totalCards);
    function updatePaginationVisibility(currentPage, totalPages) {
        let start = Math.max(1, currentPage - 2);
        let end = Math.min(totalCards, start + 4);
        if (end - start < 4) start = Math.max(1, end - 4);

        $('.pagination .pagelink.number').each(function () {
            let pageNum = parseInt($(this).data("page"));
            if (pageNum >= start && pageNum <= end) {
                $(this).closest("li").show();
            } else {
                $(this).closest("li").hide();
            }
        });
    }


    //Get Category Data
    var catdata;
    var BlogResult;
    function CategoryData() {
        $.ajax
            ({
                url: window.location.pathname.replace(/\/+$/, '') + '/GetAllCategory',
                type: 'POST',
                async: false,
                success: function (result) {
                    catdata = result.value;
                },
                error: function () {

                    alert("Whooaaa! Something went wrong..");
                },
            });
    }

    let activeFilter = $("#filters li a.is-checked").text();
if(activeFilter == "Short Reads"){

    CategoryData();
}


    function categoryarr() {
        for (var y in catdata) {
            for (var x in BlogResult) {
                if (BlogResult[x].Category[0] == catdata[y].Id) {
                    BlogResult[x].Category.push(catdata[y].Name, catdata[y].FullUrl);
                }

            }
        }
    }
    //end of Category Data


//View Count
$(document).on('click', '.blog-title', function () {
    var title = $(this).data('title');
    var id = $(this).data('id');
    $.ajax({
        url: window.location.pathname.replace(/\/+$/, '') + "/GetViewCount",
        data: { id: id },
        type: 'GET',
        success: function (data) {
            $('#blog-view-count').html('<p>Views: ' + data.blogViews + '</p>');
        },
        error: function () {
            alert('Error loading blog details.');
        }
    });
});


    $('.pagination .pagelink').on('click', function (e) {
        e.preventDefault();
        if ($(this).hasClass("disabled")) return;
        // $('#main_slider_wrap').animate({ scrollTop: 0 }, 500);

        const element = document.querySelector('.slider_wrap');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });


        let totalPages = $('.pagination .pagelink.number').length;
        let perPage = 9; // Adjust based on your data setup
        let currentPage = parseInt($(".pagination .pagelink.active").data("page")) || 1;
        let newPage = currentPage;

        let clickedPrev = $(this).hasClass("prevBtn");
        let clickedNext = $(this).hasClass("nextBtn");

        if (clickedPrev) {
            newPage = Math.max(1, currentPage - 1);
        } else if (clickedNext) {
            newPage = Math.min(totalPages, currentPage + 1);
        } else {
            newPage = parseInt($(this).data("page"));
        }

        // Update active page
        $(".pagination .pagelink").removeClass("active");
        $(`.pagination .pagelink[data-page="${newPage}"]`).addClass("active");

        // Enable/Disable Prev/Next
        $(".pagination .prevBtn").toggleClass("disabled", newPage === 1);
        $(".pagination .nextBtn").toggleClass("disabled", newPage === totalPages);

        // Only update visible page numbers on prev/next
        // if (clickedPrev || clickedNext) {
        //     let start = Math.max(1, newPage - 2);
        //     let end = Math.min(totalPages, start + 4);
        //     if (end - start < 4) start = Math.max(1, end - 4);

        //     $('.pagination .pagelink.number').each(function () {
        //         let pageNum = parseInt($(this).data("page"));
        //         if (pageNum >= start && pageNum <= end) {
        //             $(this).closest("li").show();
        //         } else {
        //             $(this).closest("li").hide();
        //         }
        //     });
        // }

        if (clickedPrev) {
            newPage = Math.max(1, currentPage - 1);
        } else if (clickedNext) {
            newPage = Math.min(totalPages, currentPage + 1);
        } else {
            // Numbered page clicked
            newPage = parseInt($(this).data("page"));

            // Shift page numbers if needed
           
        }

            let start = Math.max(1, newPage - 2);
            let end = Math.min(totalPages, start + 4);
            if (end - start < 4) start = Math.max(1, end - 4);

            $('.pagination .pagelink.number').each(function () {
                let pageNum = parseInt($(this).data("page"));
                if (pageNum >= start && pageNum <= end) {
                    $(this).closest("li").show();
                } else {
                    $(this).closest("li").hide();
                }
            });
        // Fetch your data logic
        let from = perPage * (newPage - 1);
        let CategoryName = $('.bitstories .bitstoriesGallary .cards-wrapper').data('name').trim().replace(/\s+/g, ' ');
        let CategoryID = $('.bitstories .bitstoriesGallary .cards-wrapper').data('id');
        let addhtml = "";


        let filters = $("#filters li a.is-checked").text();
        let controllerName = "";
        let data;
        if (filters == "Short Reads") {
            if (CategoryName == "All") {
                controllerName = "/GetAllBlogPosts";
                data = { from, perPage };
            }
            else {
                controllerName = "/GetCategoryBlogPosts";
                data = { CategoryID, from, perPage };
            }
        }
        else if (filters == "Videos") {
            if (CategoryName == "All") {
                controllerName = "/GetAllBlogVideos";
                data = { from, perPage };
            }
            else {
                controllerName = "/GetCategoryBlogVideos";
                data = { CategoryID, from, perPage };
            }
        }
        else if (filters == "Quiz") {
            if (CategoryName == "All") {
                controllerName = "/GetAllQuiz";
                data = { from, perPage };
            }
            else {
                controllerName = "/GetCategoryQuiz";
                data = { CategoryID, from, perPage };
            }
        }

        // AJAX For Videos
        if (filters == "Videos") {
            $.ajax({
                url: window.location.pathname.replace(/\/+$/, '') + controllerName,
                type: 'POST',
                data: data,
                success: function (response) {
                    FilterResult = response.value;
                    $.each(FilterResult, function (i, item) {
                        const isoDate = item.PublicationDate;
                        const dateObj = new Date(isoDate);

                        const options = { year: 'numeric', month: 'short', day: '2-digit' };
                        const formattedDate = dateObj.toLocaleDateString('en-US', options);
                        const imageUrl = (item.Image && item.Image[0] && item.Image[0].Url) ? item.Image[0].Url : '';
                        addhtml +=  
                            `<div data-aos="fade-up" data-aos-offset="0" data-aos-duration="550" class="w-full px-4 basic-card blog-card item md:w-1/2 lg:w-1/3">
                        <a href="#" class="p-4 pb-6 mb-10 duration-300 bg-white rounded-lg shadow-1 card-item dark:shadow-card hover:shadow-3 dark:bg-dark-2" data-sf-ec-immutable="">

                            
                                    <div data-target="#unlearnVideoPopup" data-video="${item.VideoUrl}" class="w-full mb-6 overflow-hidden rounded-md card-img yt-card-img">
                                        <picture>
                                            <source type="image/webp" srcset="${imageUrl}">
                                            </source>
                                            <img src="data:image/png;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" data-src="${imageUrl}" alt="${item.Title}" width="370" height="220" loading="lazy" class="lazy" data-sf-ec-immutable="" />
                                        </picture>
                                        <div class="videoSlider__playIcon icon-play modal-toggle"></div>
                                    </div>
                               

                            <div class="blog-cont-wrap">
                                <div class="blog-slider-content"><span class="date-label">${formattedDate}</span></div>
                                        <h3 class="card-title">${item.Title}</h3>
                            </div>
                        </a>
                    </div>`;


                    });
                    $(".bitstories .bitstoriesGallary .cards-wrapper").empty().append(addhtml);

                    YTvideopopup();
                },
                error: function (xhr, status, error) {
                    console.error('Error fetching data', error);
                }
            });
        }

        // AJAX For Quiz
        if (filters == "Quiz") {

            $.ajax({
                url: window.location.pathname.replace(/\/+$/, '') + controllerName,
                type: 'POST',
                data: data,
                success: function (response) {
                    FilterResult = response.value;
                    $.each(FilterResult, function (i, item) {
                         const isoDate = item.PublicationDate;
                        const dateObj = new Date(isoDate);

                        const options = { year: 'numeric', month: 'short', day: '2-digit' };
                        const formattedDate = dateObj.toLocaleDateString('en-US', options);
                        const imageUrl = (item.Image && item.Image[0] && item.Image[0].Url) ? item.Image[0].Url : '';
                        addhtml +=
                            `<div data-aos="fade-up" data-aos-offset="0" data-aos-duration="400" class="w-full px-4 basic-card blog-card item md:w-1/2 lg:w-1/3">
        <a href="${item.DetailPageUrl}" class="p-4 pb-6 mb-10 duration-300 bg-white rounded-lg shadow-1 card-item dark:shadow-card hover:shadow-3 dark:bg-dark-2"
            data-sf-ec-immutable="">
            <div class="w-full mb-6 overflow-hidden rounded-md card-img">
                <picture>
                    <source type="image/webp"
                        srcset="${imageUrl}">
                    </source><img src="data:image/png;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
                        data-src="${imageUrl}"
                        alt="${item.Title}" width="370" height="220" loading="lazy"
                        class="lazy object-cover object-center w-full h-full" data-sf-ec-immutable="" />
                </picture>
            </div>
            <div class="blog-cont-wrap">
                <div class="blog-slider-content"><span class="date-label">${formattedDate}</span>
                    <div class="reading-section"><span class="icon icon-timer-fill"></span><span class="time">4 min</span>
                    </div>
                    <div class="view-section"><span class="icon icon-view"></span><span class="time">1k</span></div>
                </div>
                <h3 class="card-title">${item.Title}</h3>
            </div>
        </a></div>`;


                    });
                    $(".bitstories .bitstoriesGallary .cards-wrapper").empty().append(addhtml);
                },
                error: function (xhr, status, error) {
                    console.error('Error fetching data', error);
                }
            });

        }

        // AJAX For Blogs
        if (filters == "Short Reads") {

            $.ajax({
                url: window.location.pathname.replace(/\/+$/, '') + controllerName,
                type: 'POST',
                data: data,
                success: function (response) {
                    BlogResult = response.value;
                    CategoryData();
                    categoryarr();
                    $.each(BlogResult, function (i, item) {
                        const isoDate = item.PublicationDate;
                        const dateObj = new Date(isoDate);

                        const options = { year: 'numeric', month: 'short', day: '2-digit' };
                        const formattedDate = dateObj.toLocaleDateString('en-US', options);
                        const BlogThumbnailWebpUrl = (item.BlogThumbnail_Webp && item.BlogThumbnail_Webp[0] && item.BlogThumbnail_Webp[0].Url) ? item.BlogThumbnail_Webp[0].Url : '';
                        addhtml +=
                            `<div data-aos="fade-up" data-aos-offset="0" data-aos-duration="400" class="w-full px-4 basic-card blog-card item md:w-1/2 lg:w-1/3">
        <a href="/blogs/${item.Category[1]}/${item.UrlName}" class="p-4 pb-6 mb-10 duration-300 bg-white rounded-lg shadow-1 card-item dark:shadow-card hover:shadow-3 dark:bg-dark-2"
            data-sf-ec-immutable="">
            <div class="w-full mb-6 overflow-hidden rounded-md card-img">
                <picture>
                    <source type="image/webp"
                        srcset="${BlogThumbnailWebpUrl}">
                    </source><img src="data:image/png;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
                        data-src="${BlogThumbnailWebpUrl}"
                        alt="${item.Title}" width="370" height="220" loading="lazy"
                        class="lazy object-cover object-center w-full h-full" data-sf-ec-immutable="" />
                </picture>
            </div>
            <div class="blog-cont-wrap">
                <div class="blog-slider-content"><span class="date-label">${formattedDate}</span>
                    <div class="reading-section"><span class="icon icon-timer-fill"></span><span class="time">${item.Readingtime}</span>
                    </div>
                    <div class="view-section"><span class="icon icon-view"></span><span class="time">${item.BlogViews}</span></div>
                </div>
                <h3 class="card-title">${item.Title}</h3>
            </div>
        </a></div>`;


                    });
                    $(".bitstories .bitstoriesGallary .cards-wrapper").empty().append(addhtml);
                },
                error: function (xhr, status, error) {
                    console.error('Error fetching data', error);
                }
            });

        }



    });

});


