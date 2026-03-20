$(document).ready(function () {
    //localStorage.clear();
    KnowmoreShare();
    $(".Hide-Title").hide();
    var FilterResult = [];
    var searchBrandArray = [];

    function CommonFunction(searchQuery = '') {
        var ActiveCardType = $(".cards-filter .filter-item .filter-link.active").text().trim();

        ActiveCardType = ActiveCardType === "View All" ? "" : ActiveCardType;



        var ActiveOfferType = $(".sumo_filterBy .optWrapper .options .opt.selected label").text().trim().split(" Offers")[0];
        ActiveOfferType = ActiveOfferType === "" ? "Credit Card" : ActiveOfferType;

        var ActiveSortBy = $(".sumo_sortBy .optWrapper .options .opt.selected label").text().trim();
        ActiveSortBy = ActiveSortBy === "" ? "Latest" : ActiveSortBy;

        $.ajax({
            url: window.location.pathname.replace(/\/+$/, '') + '/GetFilteredData',
            type: 'POST',
            data: { ActiveCardType, ActiveOfferType, ActiveSortBy },
            success: function (response) {
                FilterResult = response.data;

                if (ActiveSortBy == "Latest") {
                    FilterResult = FilterResult;
                    //     FilterResult = FilterResult.filter(item => item.Sequence != null && item.Sequence.toString() != "")
                    //         .sort((a, b) => a.Sequence - b.Sequence);
                }

                if (ActiveSortBy === "Expiring soon") {
                    FilterResult = FilterResult.filter(item => item.ExpiryDate)
                        .sort((a, b) => {
                            let dateA = new Date(a.ExpiryDate);
                            let dateB = new Date(b.ExpiryDate);
                            return (isNaN(dateA) ? Number.MAX_VALUE : dateA) - (isNaN(dateB) ? Number.MAX_VALUE : dateB);
                        });
                }

                // **Apply Liked by Me Sorting**
                if (ActiveSortBy === "Liked by me") {
                    let likedOffers = getLikedOffers();
                    $(".compare-card").each(function () {
                        let cardTitle = $(this).find(".bottom-content .Hide-Title").text().trim();
                        $(this).closest(".card-col").toggle(likedOffers.includes(cardTitle));
                    });
                    FilterResult = FilterResult.filter(item => likedOffers.includes(item.Title));
                }



                // Handle multiple brand searches (comma-separated)
                let searchKeywords = searchQuery
                    .split(',')
                    .map(keyword => keyword.trim().toLowerCase())
                    .filter(keyword => keyword !== ""); // Remove empty values

                searchBrandArray = [];
                FilterResult = FilterResult.filter(item => {
                    if (item.ItemDefaultUrl) {
                        let BrandName = item.ItemDefaultUrl.split('/')[1]; // Extract brand name

                        // Add unique brand names to searchBrandArray
                        if (BrandName && !searchBrandArray.includes(BrandName)) {
                            searchBrandArray.push(BrandName);
                        }

                        // If search query exists, filter based on multiple keywords
                        if (searchKeywords.length > 0) {
                            return searchKeywords.some(keyword => BrandName.toLowerCase().includes(keyword));
                        }
                        return true; // If no search query, include all items
                    }
                    return false;
                });
                renderCards(FilterResult);
                $(".Hide-Title").hide();
            },
            error: function (xhr, status, error) {
                console.error('Error fetching data', error);
            }
        });
    }

    // Create Cards
    function renderCards(data) {
        // var ActiveCardType = $(".cards-filter .filter-item .filter-link.active").text().trim();
        // ActiveCardType = ActiveCardType === "View All" ? "" : ActiveCardType;

        var ActiveCardType = $(".cards-filter .filter-item .ViewFilteredCards.filter-link.active").text().trim();

        var ActiveOfferType = $(".sumo_filterBy .optWrapper .options .opt.selected label").text().trim().split(" Offers")[0];
        ActiveOfferType = ActiveOfferType === "" ? "Credit Card" : ActiveOfferType;

        var appendHTML = '';
        var today = new Date(); // Get current date

        // Filter out expired cards and get top 6
        let CardsLength = data.filter(item => {
            if (!item.ExpiryDate) return true;
            let expiryDate = new Date(item.ExpiryDate);
            return !isNaN(expiryDate) && expiryDate >= today;
        });

        // let validCards = data.filter(item => {
        //     if (!item.ExpiryDate) return true;
        //     let expiryDate = new Date(item.ExpiryDate);
        //     return !isNaN(expiryDate) && expiryDate >= today;
        // }).slice(0, 6);

        let matchingCount = CardsLength.filter(item =>
            item.OfferCategory.some(c => c.Title === ActiveOfferType)
        ).length;





        var viewAllLink = "";
        let appendedCount = 0; // Counter for appended elements
        let maxCards = 6; // Limit to 6 cards

        $.each(CardsLength, function (i, item) {


            viewAllLink = item.OfferCategory.ViewAll_URL


            $.each(item.OfferCategory, function (i, URL) {
                if (URL.Title === ActiveOfferType) {
                    viewAllLink = URL.ViewAll_URL;

                }

            })
            var text = item.ExpiryDate;
            let match = text.match(/(\d{1,2}) (\w+) (\d{4})/); // Extracts the date components


            let day = parseInt(match[1]); // Convert day to an integer
            let month = match[2];
            let year = match[3];

            let formattedDate = `${day}${getOrdinalSuffix(day)} ${month} ${year}`;


            let categories = item.OfferCategory.map(c => c.Title); // Extract category titles

            // Skip this item if it does not match ActiveOfferType
            if (!categories.includes(ActiveOfferType)) {
                return; // Skip this iteration and continue with the next
            }

            // Stop appending after 6 matching cards
            if (appendedCount >= maxCards) {
                return false; // Break the loop
            }

            appendedCount++; // Increase count for each appended matching item

            $(".ViewAllOffers").show();
            let likedOffers = getLikedOffers();
            let likedClass = likedOffers.includes(item.Title) ? 'active' : '';
            let categoryText = categories.join(" | "); // Join with " | "

            appendHTML += '<div class="w-full px-4 card-col card-bm md:w-1/2 lg:w-1/3">';
            appendHTML += '<div class="compare-card" data-title="' + item.Title + '">';

            appendHTML += '<div class="top-content">';
            appendHTML += '<div class="premiumCard"></div>';
            appendHTML += '<span class="valid-date-cont">Valid Till: ' + formattedDate + '</span>';
            appendHTML += '<div class="card-img-wrap">';
            appendHTML += '<picture>';
            appendHTML += '<source srcset="' + item.Logo_Webp_Image + ', ' + item.LogoImage + '" type="image/webp">';
            appendHTML += '<img src="data:image/png;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" data-src="' + item.LogoImage + '" alt="' + item.Title + '" title="' + item.Title + '" width="182" height="90" class="lazy vertical-img" />';
            appendHTML += '</picture>';
            appendHTML += '</div>';
            appendHTML += '</div>'; // Close top-content

            appendHTML += '<div class="bottom-content">';
            appendHTML += '<div class="span-wrap">';
            appendHTML += '<span class="span-cont">' + categoryText + '</span>';
            appendHTML += '<span class="span-icon">';
            appendHTML += '<button type="button" class="icon-link like-icon ' + likedClass + '"><span class="icon icon-heart"></span></button>';
            appendHTML += '<button data-target="#modal_sharelinks" class="icon-link modal-toggle KnowMoreShare"><span class="icon icon-share-fill"></span></button>';
            appendHTML += '</span>';
            appendHTML += '</div>';

            appendHTML += '<p class="Hide-Title">' + item.Title + '</p><p class="section-desc">' + item.Title + '</p>';

            if (item.CouponCode != "") {
                appendHTML += '<div class="offers-code">';
                appendHTML += '<p class="code-cont">' + item.CouponCode + '</p>';
                appendHTML += '<div class="btn-wrap"><button type="button" title="Copy Code" class="btn btn-secondary btn-sm">Copy Code</button></div>';
                appendHTML += '</div>';
            } else {
                appendHTML += '<div class="offers-code disabled">';
                appendHTML += '<p class="code-cont">Not Available</p>';
                appendHTML += '<div class="btn-wrap">';
                appendHTML += '<button type="button" title="Copy Code" disabled class="btn btn-secondary btn-sm">Copy Code</button>';
                appendHTML += '</div>';
                appendHTML += '</div>';
            }

            appendHTML += '<div class="card-btn-wrap">';
            appendHTML += '<a href="' + item.Button1.href + '" title="Know More" class="btn btn-primary btn-sm knowmore">' + item.Button1.text + '</a>';
            appendHTML += '<a href="' + item.Button2.href + '" title="View similar offers" class="btn link-btn btn-sm">View similar offers</a>';
            appendHTML += '</div>';

            appendHTML += '</div>'; // Close bottom-content
            appendHTML += '</div>'; // Close compare-card
            appendHTML += '</div>'; // Close card column
        });

        if (appendedCount == 0) {
            $(".ViewAllOffers").hide();
            appendHTML += '<section class="no-matches-found">';
            appendHTML += '<div class="container">';
            appendHTML += '<div class="content-wrapp">';
            appendHTML += '<div class="flex img-wrapp justify-center">';
            appendHTML += '<img alt="No Matched Found" class="lazy" data-src="/images/default-source/faq/no-matches-found.png" height="72" loading="lazy" src="/images/default-source/faq/no-matches-found.png" title="No Matched Found" width="72">';
            appendHTML += '</div>';
            appendHTML += '<div class="content text-center">';
            appendHTML += '<h2 class="content-heading">No offers available for the selected category</h2>';
            appendHTML += '</div></div></div></section>';
        }


        $(".explore-all-card-wrap").empty().append(appendHTML);

        // View All Offer Functionality
        let appendViewAllLink = '<a href="' + viewAllLink + '" title="View all credit card offers" class="btn btn-primary" data-sf-ec-immutable="">View All ' + ActiveOfferType + ' Offers</a>'
        $(".show-card-result .ViewAllOffers").empty().append(appendViewAllLink);
        markLikedOffers();
        if (matchingCount <= 6) {
            $(".ViewAllOffers").hide();
        }
        else {
            $(".ViewAllOffers").show();
        }
        $(".cardcount").text(appendedCount);
        $(".totalcount").text(matchingCount);



        //Show Cards Count Functionality


        globalModal();
        copyCode();
        KnowmoreShare();
    }




    // Like Functionality
    function getLikedOffers() {
        let storedData = localStorage.getItem("favoriteCards");

        if (storedData) {
            let parsedData = JSON.parse(storedData);
            let storedTime = parsedData.timestamp;
            let currentTime = new Date().getTime();

            // 30 days in milliseconds
            let expiryTime = 30 * 24 * 60 * 60 * 1000;
            //let expiryTime = 30 * 1000;
            // If data is older than 30 days, clear it
            if (currentTime - storedTime > expiryTime) {
                localStorage.removeItem("favoriteCards");
                return [];
            }

            return parsedData.offers; // Return valid data
        }

        return [];
    }

    function setLikedOffers(offers) {
        let data = {
            offers: offers,
            timestamp: new Date().getTime() // Save the current time
        };
        localStorage.setItem("favoriteCards", JSON.stringify(data));
    }

    function markLikedOffers() {
        var likedOffers = getLikedOffers();
        $(".compare-card").each(function () {
            var cardTitle = $(this).find(".bottom-content .Hide-Title").text().trim();
            if (likedOffers.includes(cardTitle)) {
                $(this).find(".like-icon").addClass("active");
            } else {
                $(this).find(".like-icon").removeClass("active");
            }
        });
    }

    $(document).on("click", ".like-icon", function () {
        let cardTitle = $(this).closest(".compare-card").find(".bottom-content .Hide-Title").text().trim();
        let likedOffers = getLikedOffers();

        if (likedOffers.includes(cardTitle)) {
            likedOffers = likedOffers.filter(title => title !== cardTitle);
            $(this).removeClass("active");
        } else {
            likedOffers.push(cardTitle);
            $(this).addClass("active");
        }

        $(".compare-card").each(function () {
            var cardTitle = $(this).find(".bottom-content .Hide-Title").text().trim();
            if (likedOffers.includes(cardTitle)) {
                $(this).find(".like-icon").addClass("active");
            } else {
                $(this).find(".like-icon").removeClass("active");
            }
        });

        setLikedOffers(likedOffers);

        // If "Liked by me" is selected, reapply filtering
        let ActiveSortBy = $(".sumo_sortBy .optWrapper .options .opt.selected label").text().trim();
        if (ActiveSortBy === "Liked by me") {
            CommonFunction();
        }
    });



let windowwidth = $(window).width();
    // Search Functionality
    function filterBrands(query) {
        let queryWords = query.split(',').map(word => word.trim().toLowerCase());
        let lastWord = queryWords[queryWords.length - 1] || ""; // Get last entered keyword

        let filtered = searchBrandArray.filter(item => item.toLowerCase().includes(lastWord));
        return filtered.map(item => `<div class="autocomplete-item">${item}</div>`).join('');
    }
    // Autocomplete dropdown on keyup
    $("#searchOffers").on("keyup", function (e) {
        let query = $(this).val().trim();

        // Allow letters, numbers, spaces, commas, and hyphens
        let sanitizedQuery = query.replace(/[^a-zA-Z0-9,\- ]/g, "");
        if (query !== sanitizedQuery) {
            $(this).val(sanitizedQuery);
        }

        if (query === "") {
            $(".autocomplete-dropdown").hide();
            //return;
        }

        // Autocomplete suggestions for last keyword
        let filteredLists = filterBrands(query);
        if (filteredLists) {
            $(".autocomplete-dropdown").html(filteredLists).show();
        } else {
            $(".autocomplete-dropdown").hide();
        }

        // Apply search filter with multiple brands
        CommonFunction(query);


       

         if (windowwidth < 991) {
             if (e.key === "Enter" || e.keyCode === 13) {
            const element = document.querySelector('.show-card-result');
            const offsetTop = element.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        }
    });


    // Click on autocomplete suggestion
    $(document).on("click", ".autocomplete-item", function () {
        let selectedText = $(this).text();
        let existingQuery = $("#searchOffers").val();

        // Append the selected brand correctly with a comma
        if (existingQuery) {
            let queryWords = existingQuery.split(',').map(word => word.trim());
            queryWords[queryWords.length - 1] = selectedText; // Replace the last typed word
            $("#searchOffers").val(queryWords.join(', ') + ', ');
        } else {
            $("#searchOffers").val(selectedText + ', ');
        }

        $(".autocomplete-dropdown").hide();
        CommonFunction($("#searchOffers").val());
    });

    // Hide autocomplete dropdown when clicking outside
    $(document).click(function (e) {
        if (!$(e.target).closest(".dropdown-wrapper").length) {
            $(".autocomplete-dropdown").hide();
        }
    });


    //Clear Button
    $(".clear").on("click", function (e) {
        e.preventDefault(); // Prevent default anchor action

        let searchBox = $("#searchOffers");
        let filterDropdown = $("#filterBy");
        let sortDropdown = $("#sortBy");

        // Get SumoSelect instances
        let filterSumo = filterDropdown[0].sumo;
        let sortSumo = sortDropdown[0].sumo;

        // Default values
        let defaultFilter = "Credit Card";
        let defaultSort = "Latest";

        // Check current values
        let isSearchEmpty = searchBox.val().trim() === "";
        let isFilterDefault = filterDropdown.val() === defaultFilter;
        let isSortDefault = sortDropdown.val() === defaultSort;

        // If search is empty & default filters are selected, do nothing
        if (isSearchEmpty && isFilterDefault && isSortDefault) {
            return;
        }

        // Clear search bar
        searchBox.val("");

        // Reset Filter By dropdown using SumoSelect
        filterSumo.selectItem(defaultFilter);
        filterSumo.reload();

        // Reset Sort By dropdown using SumoSelect
        sortSumo.selectItem(defaultSort);
        sortSumo.reload();
        CommonFunction();
    });


    // Filters
    $(".cards-filter .filter-item .filter-link").click(function () {
        $("#searchOffers").val("");
        $(".cards-filter .filter-item .filter-link").removeClass("active");
        $(this).addClass("active");
        CommonFunction();
        if (windowwidth < 991) {
            const element = document.querySelector('.show-card-result');
            const offsetTop = element.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }

    });

    $('#filterBy').change(function () {
        $("#searchOffers").val("");
        CommonFunction();
         if (windowwidth < 991) {
            const element = document.querySelector('.show-card-result');
            const offsetTop = element.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
    $('#sortBy').change(function () {
        $("#searchOffers").val("");
        CommonFunction();
         if (windowwidth < 991) {
            const element = document.querySelector('.show-card-result');
            const offsetTop = element.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });

    markLikedOffers();




});

function KnowmoreShare() {
    $(".KnowMoreShare").on("click", function () {

        var card = $(this).closest(".compare-card");
        var knowMoreHref = card.find(".knowmore").attr("href");
        var domain = window.location.origin;
        var fullUrl = domain + knowMoreHref;
        var pageTitle = encodeURIComponent(card.find(".card-title").text().trim()); // Get card title
        var socialMediaWrap = $(".offer-landing-online-offers .social-media-wrap");

        // Update the social media share links dynamically
        socialMediaWrap.find('.social-item.fb .social-link').attr("href", "https://www.facebook.com/sharer/sharer.php?u=" + fullUrl + "&quote=" + pageTitle);
        socialMediaWrap.find('.social-item.twitter .social-link').attr("href", "https://twitter.com/intent/tweet?url=" + fullUrl + "&text=" + pageTitle);
        socialMediaWrap.find('.social-item.linkedin .social-link').attr("href", "https://www.linkedin.com/shareArticle?url=" + fullUrl + "&title=" + pageTitle);
        socialMediaWrap.find('.social-item.whatsapp .social-link').attr("href", "https://api.whatsapp.com/send?text=" + pageTitle + " " + fullUrl);

        $("#modal_sharelinks .input-wrap input").val(fullUrl);


    });
}


function getOrdinalSuffix(n) {
    if (n > 3 && n < 21) return "th"; // Covers 11th, 12th, 13th, etc.
    switch (n % 10) {
        case 1: return "st";
        case 2: return "nd";
        case 3: return "rd";
        default: return "th";
    }
}


