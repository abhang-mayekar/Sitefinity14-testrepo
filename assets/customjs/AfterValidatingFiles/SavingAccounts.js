
var item;
var html = "";
var html1 = "";
var jsonData = [];
var filteredData = [];
var cards_to_show;
var total_cards;

var initialShowCardCount;
var incrementAmount = 3;
function getInitialCard() {
    if (window.innerWidth <= 768) {
        initialShowCardCount = 3;
        return initialShowCardCount;
    } else {
        initialShowCardCount = 6;
        return initialShowCardCount;
    }
}


function copyContent() {
    var childCardData = document.getElementById('cardFinder1');
    var parentCardData = document.getElementById('cardFinder');
    parentCardData.appendChild(childCardData);
    childCardData.classList.remove('container');
    var childCardFeatureData = document.getElementById('featuredCards1');
    var parentCardFeatureData = document.getElementById('featuredCards');
    parentCardFeatureData.appendChild(childCardFeatureData);

    $('.sumo_yourage .CaptionCont span').addClass("placeholder");
    $('.sumo_yourlocation .CaptionCont span').addClass("placeholder");
    $('.sumo_dailyDriverAmt .CaptionCont span').addClass("placeholder");
    $('.sumo_dailyDriverAmt1 .CaptionCont span').addClass("placeholder");

}
window.onload = copyContent();

window.addEventListener("pageshow", function (event) {
    if (event.persisted || performance.getEntriesByType("navigation")[0].type === "back_forward") {
        location.reload();
    }
});


$(document).ready(function () {

    setTimeout(function () {
        var URL = window.location.pathname.replace(/\/+$/, '') + '/GetCardFinderData';
        $.ajax({
            type: 'GET',
            url: URL,
            dataType: 'json',
            success: function (data) {
                jsonData = JSON.parse(data);
                filteredData_new = jsonData;
                processCardData(jsonData);
                //Choice convert End
                BindBestSellingCards();
                CreateCardforfeatured();

                total_cards = filteredData_new.length;
                cards_to_show = total_cards;
                $(".search-result-count .cardcount").text(cards_to_show);
                $(".search-result-count .totalcardcount").text(total_cards);
                initialShowCardCount = getInitialCard();
                $('#changedCards .card-wrapper').hide();
                if (initialShowCardCount < cards_to_show) {
                    $('#loadMore').text('View More');
                    $('#loadMore').show();
                }
                else {
                    $('#loadMore').hide();
                }
                $('#changedCards .card-wrapper').slice(0, initialShowCardCount).show();
                let params = new URLSearchParams(window.location.search);
                let category = params.get("category");
                if (category) {
                    const categoryLower = category.toLowerCase();
                    // Find the filter link whose text matches the category
                    $('.filter-link').each(function () {
                        const linkText = $(this).text().trim().toLowerCase();
                        if (linkText === categoryLower) {
                            var windowwidth = $(window).width();

                            if (windowwidth > 991) {
                                const element = document.querySelector('.card-tab-wrap');
                                const offsetTop = element.offsetTop - 80;
                                window.scrollTo({
                                    top: offsetTop,
                                    behavior: 'smooth'
                                });
                            }
                            else {
                                const element = document.querySelector('.card-tab-wrap');
                                const offsetTop = element.offsetTop + 510;
                                window.scrollTo({
                                    top: offsetTop,
                                    behavior: 'smooth'
                                });
                            }
                            MinimumBal = $('#youragedd').val();
                            InitialFund = $('#yourlocationdd').val();
                            var el = $(this);
                            var isAlreadyActive = el.hasClass('active');
                            FilterActive = el[0].text.trim();
                            $(".filter-item .filter-link").removeClass("active");

                            if (!isAlreadyActive) {
                                // Add active class only if it was not already active
                                el.addClass("active");
                                // Update activeCards to contain only this one
                                activeCards = FilterActive;
                            } else {
                                // If clicked item was already active, clear activeCards
                                activeCards = [];
                            }

                            var t = el.closest(".container, .section"),
                                i = t.find(".filter-link.active").length > 0;
                            t.find(".show-card-result").toggleClass("active", i);

                            $('#changedCards').empty();

                            ActiveTab = [];
                            ActiveFeatures = [];
                            FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);

                            $('#dailyDriver1').val(activeCards);
                            $('#dailyDriver1')[0].sumo.reload();

                            sumoselectColor();
                            setTimeout((function () {
                                sumoselectColor();
                            }
                            ), 50);
                            var carousel = $(".cards-filter");
                            carousel.trigger('to.owl.carousel', [$(".cards-filter .owl-item a.active").parents(".owl-item").index(), 300]);
                            return false; // stop after first match
                        }

                    });
                }
            },
            error: function () {
                console.error("Failed to load card data");

            }
        });

    }, 1000);



    $('#view-all-featured-cards').hide();
    $("#all_account .featuredCards-tab").click(function () {
        $('#view-all-featured-cards').show();
        $("#featuredCards1").addClass("active");
    });
    $('.cardFinder-tab').click(function (e) {
        e.stopImmediatePropagation();
        setTimeout(function () {

            MinimumBal = $('#youragedd').val();
            InitialFund = $('#yourlocationdd').val();
            ActiveTab = [];
            ActiveFeatures = [];
            FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);

        }, 1000);

    });
    $('#loadMore').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();
        var buttonText = $('#loadMore').text().trim();

        if (buttonText === "View Less") {
            $('#changedCards .card-wrapper').hide();
            $('#changedCards .card-wrapper').slice(0, initialShowCardCount).show();
            $('#loadMore').text('View More');
            const element = document.querySelector('.cards-for-you');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        } else {
            var visibleCount = $('#changedCards .card-wrapper:visible').length;
            visibleCount += incrementAmount;
            if (visibleCount >= cards_to_show) {
                $('#loadMore').text('View Less');
                visibleCount = cards_to_show;
            } else {
                $('#loadMore').text('View More');
            }
            $('#changedCards .card-wrapper').slice(0, visibleCount).show();
        }
    });

    $('#view-all-featured-cards').click(function () {
        $('#all_account .featuredCards-tab').removeClass('active');
        $('#all_account .cardFinder-tab').addClass('active');
        $('#all_account #featuredCards').removeClass('active');
        $('#all_account #cardFinder').addClass('active');
        $("#cardFinder").css("display", "block");
    });
});


function processCardData(jsonData) {
    var SavingAccountType = ["Regular", "Premium", "Women", "Senior Citizen", "Kids", "Small & Basic"];
    let lstSavingAccTypeCategory = [];
    let lstSavingAccTypeCat = [];
    let SavingAccTypeCategoryCount = [];

    for (let i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].SavingAccountType).split("");
        for (let catlength = 0; catlength < SavingAccountType.length && t.length != SavingAccountType.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(SavingAccountType[x]);
                if (jQuery.inArray(SavingAccountType[x], lstSavingAccTypeCategory) == -1) lstSavingAccTypeCategory.push(SavingAccountType[x]);
                SavingAccTypeCategoryCount.push(SavingAccountType[x]);
            }
        }
        jsonData[i].SavingAccountType = a.join(", ");
    }

    for (let r = 0; r < SavingAccTypeCategoryCount.length; r++) {
        if (lstSavingAccTypeCat[SavingAccTypeCategoryCount[r]]) {
            lstSavingAccTypeCat[SavingAccTypeCategoryCount[r]]++;
        } else {
            lstSavingAccTypeCat[SavingAccTypeCategoryCount[r]] = 1;
        }
    }

    var InitialFunding = ["without funding", "< ₹15000", "₹15k - 50k", "₹51k - 75k", "₹75k - 2L", "₹2L - 5L", "₹5L +"];
    let lstInitialFunding = [];
    let lstIniFunding = [];
    let lstIntialFundingcount = [];

    for (let i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].InitialFunding).split("");
        for (let catlength = 0; catlength < InitialFunding.length && t.length != InitialFunding.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(InitialFunding[x]);
                if (jQuery.inArray(InitialFunding[x], lstInitialFunding) == -1) lstInitialFunding.push(InitialFunding[x]);
                lstIntialFundingcount.push(InitialFunding[x]);
            }
        }
        jsonData[i].InitialFunding = a.join(", ");
    }

    for (let r = 0; r < lstIntialFundingcount.length; r++) {
        if (lstIniFunding[lstIntialFundingcount[r]]) {
            lstIniFunding[lstIntialFundingcount[r]]++;
        } else {
            lstIniFunding[lstIntialFundingcount[r]] = 1;
        }
    }

    var MinimumBalance = ["Zero Balance", "< ₹15000", "₹15k - 50k", "₹51k - 75k", "₹75k - 2L", "₹2L - 5L", "₹5L +"];
    let lstMinimumBalancefees = [];
    let lstMinBalfees = [];
    let lstMinBalcount = [];

    for (let i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].MinimumBalance).split("");
        for (let catlength = 0; catlength < MinimumBalance.length && t.length != MinimumBalance.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(MinimumBalance[x]);
                if (jQuery.inArray(MinimumBalance[x], lstMinimumBalancefees) == -1) lstMinimumBalancefees.push(MinimumBalance[x]);
                lstMinBalcount.push(MinimumBalance[x]);
            }
        }
        jsonData[i].MinimumBalance = a.join(", ");
    }

    for (let r = 0; r < lstMinBalcount.length; r++) {
        if (lstMinBalfees[lstMinBalcount[r]]) {
            lstMinBalfees[lstMinBalcount[r]]++;
        } else {
            lstMinBalfees[lstMinBalcount[r]] = 1;
        }
    }

    var filter = ["Dedicated RM", "Family Banking", "Insurance cover", "Health benefits", "Entertainment offer", "Lifestyle benefits", "Digital all the way"];
    let lstfiltercat = [];
    let lstfilter = [];
    let lstfiltercount = [];

    for (let i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].SpecialFeatures).split("");
        for (let catlength = 0; catlength < filter.length && t.length != filter.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(filter[x]);
                if (jQuery.inArray(filter[x], lstfiltercat) == -1) lstfiltercat.push(filter[x]);
                lstfiltercount.push(filter[x]);
            }
        }
        jsonData[i].SpecialFeatures = a.join(", ");
    }

    for (let r = 0; r < lstfiltercount.length; r++) {
        if (lstfilter[lstfiltercount[r]]) {
            lstfilter[lstfiltercount[r]]++;
        } else {
            lstfilter[lstfiltercount[r]] = 1;
        }
    }
}


//USE CARDS
var SavingAccountType = ["Regular", "Premium", "Women", "Senior Citizen", "Kids", "Small & Basic"];
var lstSavingAccTypeCategory = [];
var lstSavingAccTypeCat = [];
var SavingAccTypeCategoryCount = [];
html = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].SavingAccountType).split("");
    for (catlength = 0; catlength < SavingAccountType.length && t.length != SavingAccountType.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (x = 0; x < t.length; x++) {
        if (t[x] == 1) {
            a.push(SavingAccountType[x]);
            if (jQuery.inArray(SavingAccountType[x], lstSavingAccTypeCategory) == -1) {
                lstSavingAccTypeCategory.push(SavingAccountType[x]);
            }
            SavingAccTypeCategoryCount.push(SavingAccountType[x]);
        }
    }
    jsonData[i].SavingAccountType = a.join(", ");
}

for (let r = 0; r < SavingAccTypeCategoryCount.length; r++) {
    if (lstSavingAccTypeCat[SavingAccTypeCategoryCount[r]]) {
        lstSavingAccTypeCat[SavingAccTypeCategoryCount[r]]++;
    } else {
        lstSavingAccTypeCat[SavingAccTypeCategoryCount[r]] = 1;
    }
}

var text;

for (i = 0; i < SavingAccountType.length; i++) {
    text = SavingAccountType[i];
    if (text.length > 0) {
        var newText = text.charAt(0).toLowerCase() + text.slice(1);

    }
    html += '<li class="filter-item"><a title="' + SavingAccountType[i] + '"  data-target="' + newText.replace(/ /g, "-") + '" class="filter-link card-filter-py ' + newText.replace(/ /g, "-") + '-filter" style="text-align:center"  aria-label="user clicks on ' + newText + '" data-event="sa_page_click" data-eventcategory="sa page" data-eventaction="all accounts - choose your account basis what you love" data-eventlabel="' + newText + '" onclick="gotoLink(this);"> <img class="card-filter-img" src="/assets/images/' + newText.replace(/ /g, "_").replace("&", "and") + '.svg" alt="' + SavingAccountType[i] + '" title="' + SavingAccountType[i] + '" width="64" height="52"  style="text-align:center">' + SavingAccountType[i] + '</a></li>';
}

/*$('.cards-filter').append(html);*/

html = "";

for (i = 0; i < SavingAccountType.length; i++) {

    html += '<option value="' + SavingAccountType[i] + '">' + SavingAccountType[i] + '</option>';
}

/*$('#dailyDriver1').append(html);*/

function cardFilterSlider() {
    $('.filter-carousel').owlCarousel({
        margin: 8,
        nav: true,
        dots: false,
        items: 3,
        keyboard: true,
        navText: [
            "<span tabindex='0' aria-label='previous slide' class='slide-arrow icon-leftarrow'></span>",
            "<span tabindex='0'  aria-label='next slide' class='slide-arrow icon-rightarrow'></span>",
        ],
        autoplaySpeed: 500,
        responsive: {
            0: {
                items: 3,
                nav: false,
                dots: true,
            },
            769: {
                nav: true,
                dots: false,
            },
            1024: {
                items: 3,
                nav: true,
                dots: false,
            }
        }
    });
}

setTimeout(function () {
    cardFilterSlider();
    // $('.filter-carousel').trigger('refresh.owl.carousel');
}, 1000);

/*For DropDown Clear functionality*/

$(".sticky-card-wrap .clear, .btn.btn-secondary.mob-btn").click(function () {
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop - 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    MinimumBal = $('#youragedd').val(null);
    InitialFund = $('#yourlocationdd').val(null);
    $(".filter-benefits .benefits-link").removeClass("active");
    $(".filter-item .filter-link").removeClass("active");
    FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);
    $('#dailyDriver1')[0].sumo.unSelectAll();

    $('#dailyDriverAmt')[0].sumo.unSelectAll();
    $('#dailyDriverAmt')[0].sumo.selectItem(0);
    $('.dailyDriverAmt .options li').removeClass('selected');
    $('.dailyDriverAmt .options li:first').addClass('selected');

    $('#dailyDriverAmt1')[0].sumo.unSelectAll();
    $('#dailyDriverAmt1')[0].sumo.selectItem(0);
    $('.dailyDriverAmt1 .options li').removeClass('selected');
    $('.dailyDriverAmt1 .options li:first').addClass('selected');

    $('#dailyDriverRelation')[0].sumo.unSelectAll();
    $(".filter-item .filter-link").removeClass("active");
    refreshBtn();
});

// Intial Funding
var InitialFunding = ["without funding", "< ₹15000", "₹15k - 50k", "₹51k - 75k", "₹75k - 2L", "₹2L - 5L", "₹5L +"];
var lstInitialFunding = [];
var lstIniFunding = [];
var lstIntialFundingcount = [];

html = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].InitialFunding).split("");
    for (catlength = 0; catlength < InitialFunding.length && t.length != InitialFunding.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (x = 0; x < t.length; x++) {
        if (t[x] == 1) {
            a.push(InitialFunding[x]);

            if (jQuery.inArray(InitialFunding[x], lstInitialFunding) == -1) {
                lstInitialFunding.push(InitialFunding[x]);
            }

            lstIntialFundingcount.push(InitialFunding[x]);
        }
    }
    jsonData[i].InitialFunding = a.join(", ");
}
for (var r = 0; r < lstIntialFundingcount.length; r++) {
    if (lstIniFunding[lstIntialFundingcount[r]]) {
        lstIniFunding[lstIntialFundingcount[r]]++;
    } else {
        lstIniFunding[lstIntialFundingcount[r]] = 1;
    }
}

// html += '<option value="Select Your Initial Funding" selected disabled class="placeholder">Select Your Initial Funding </option>'
html += '<option value="resetInitialFund" selected class="placeholder">Select opening balance </option>';

for (i = 0; i < InitialFunding.length; i++) {
    html += '<option value="' + InitialFunding[i] + '">' + InitialFunding[i] + '</option>';
}

//$('#yourlocationdd').append(html);
//$('#dailyDriverAmt1').append(html);

//Annual Fees
var MinimumBalance = ["Zero Balance", "< ₹15000", "₹15k - 50k", "₹51k - 75k", "₹75k - 2L", "₹2L - 5L", "₹5L +"];
var lstMinimumBalancefees = [];
var lstMinBalfees = [];
var lstMinBalcount = [];

html1 = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].MinimumBalance).split("");
    for (catlength = 0; catlength < MinimumBalance.length && t.length != MinimumBalance.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (x = 0; x < t.length; x++) {
        if (t[x] == 1) {
            a.push(MinimumBalance[x]);
            if (jQuery.inArray(MinimumBalance[x], lstMinimumBalancefees) == -1) {
                lstMinimumBalancefees.push(MinimumBalance[x]);
            }
            lstMinBalcount.push(MinimumBalance[x]);
        }
    }
    jsonData[i].MinimumBalance = a.join(", ");
}
for (var r = 0; r < lstMinBalcount.length; r++) {
    if (lstMinBalfees[lstMinBalcount[r]]) {
        lstMinBalfees[lstMinBalcount[r]]++;
    } else {
        lstMinBalfees[lstMinBalcount[r]] = 1;
    }
}

// html1 += '<option value="Select Your Minimum Balance" selected disabled class="placeholder">Select Your Minimum Balance </option>'
html1 += '<option value="resetMinBal" selected class="placeholder">Select min. Balance</option>';
for (i = 0; i < MinimumBalance.length; i++) {
    html1 += '<option value="' + MinimumBalance[i] + '">' + MinimumBalance[i] + '</option>';
}

//$('#youragedd').append(html1);
//$('#dailyDriverAmt').append(html1);

//Filter
var filter = ["Dedicated RM", "Family Banking", "Insurance cover", "Health benefits", "Entertainment offer", "Lifestyle benefits", "Digital all the way"];
var lstfiltercat = [];
var lstfilter = [];
var lstfiltercount = [];

htmlData = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].SpecialFeatures).split("");
    for (catlength = 0; catlength < filter.length && t.length != filter.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (x = 0; x < t.length; x++) {
        if (t[x] == 1) {
            a.push(filter[x]);
            if (jQuery.inArray(filter[x], lstfiltercat) == -1) {
                lstfiltercat.push(filter[x]);
            }
            lstfiltercount.push(filter[x]);
        }
    }
    jsonData[i].SpecialFeatures = a.join(", ");
}
for (var r = 0; r < lstfiltercount.length; r++) {
    if (lstfilter[lstfiltercount[r]]) {
        lstfilter[lstfiltercount[r]]++;
    } else {
        lstfilter[lstfiltercount[r]] = 1;
    }
}
function decimaltobinary(e) {
    return parseInt(e, 10).toString(2);
}

htmlData += '<li class="filter-text">Based on account features</li>';

for (i = 0; i < filter.length; i++) {
    text = filter[i];
    if (text.length > 0) {
        var newText = text.charAt(0).toLowerCase() + text.slice(1).replace(/\s+/g, '');
    }
    if (filter[i] == "No Annual Fee") {
        htmlData += '<li class="benefits-item"><a title="' + filter[i] + '"  class="benefits-link ' + newText + '-filter NoAnnualFee">' + filter[i] + '</a></li>';
    }
    else if (filter[i] == "No Joining Fee") {
        htmlData += '<li class="benefits-item"><a title="' + filter[i] + '"  class="benefits-link ' + newText + '-filter NoJoiningFee">' + filter[i] + '</a></li>';
    }
    else {
        htmlData += '<li class="benefits-item"><a title="' + filter[i] + '"  class="benefits-link ' + newText + '-filter">' + filter[i] + '</a></li>';
    }
}

htmlData += '<li class="refresh-item" onclick=refreshBtn();><a id="refresh"  title="Refresh button"><span class="refresh-icon">Clear</span></a></li>';

//$('#dailydriverFilterTags').append(htmlData);

htmlData = "";

for (i = 0; i < filter.length; i++) {

    htmlData += '<option value="' + filter[i] + '">' + filter[i] + '</option>';

}

/*$('#dailyDriverRelation').append(htmlData);*/

var dailyDriverFilterCards = [];
$('.benefits-link').on('click', function (e) {
    var el = $(this);
    var selectedCard = el[0].text.trim();
    if (dailyDriverFilterCards.includes(selectedCard)) {
        // If the title is already in the array, remove it
        dailyDriverFilterCards = dailyDriverFilterCards.filter(function (item) {
            return item !== selectedCard;
        });
    } else {
        // If the title is not in the array, add it
        dailyDriverFilterCards.push(selectedCard);
    }

    // $('#dailyDriverRelation').SumoSelect();
    var selectedVals = dailyDriverFilterCards;
    $('#dailyDriverRelation').val(selectedVals);
    $('#dailyDriverRelation')[0].sumo.reload();

    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
});

//cards loop

//var ShowCardRes = "";
//ShowCardRes += '<p class="search-result-count">Showing <span class="count cardcount">6</span> Accounts Out of <span class="count totalcardcount">25</span></p>'
//ShowCardRes += ' <div class="flex flex-wrap -mx-4 justify-center" id="changedCards"></div>'
//ShowCardRes += '<div class="btn-wrap flex justify-center"><button id="loadMore" aria - label="User clicks on View More" class="btn btn-secondary show-more"' + 'data-event="sa_page_click" ' + 'data-eventcategory="sa page" ' + 'data-eventaction="List of Saving Accounts" ' + 'data-eventlabel="view more" ' + 'onclick="gotoLink(this);">Load More</button></div >'
//$('.show-card-result').append(ShowCardRes);

//$(".search-result-count .cardcount").text();
//$(".search-result-count .totalcardcount").text();


var cardhtml = "";
var splitUseCards = "";
var SplitCardsClass = "";
var UseCardTitle = "";
var UseCards = "";
var splitBenefits = "";

var FeaturedshowCardCount = 6;


var BestSellingCards = [];
function BindBestSellingCards() {
    BestSellingCards = [];
    for (var j = 0; j < jsonData.length; j++) {
        item = jsonData[j];
        if (item.BestSeller == true) {
            BestSellingCards.push(item);
        }
    }
}

function CreateCardforfeatured() {
    cardhtml = "";
    item = "";
    $('.BindFeatureCards').html('');
    for (var j = 0; j < BestSellingCards.length; j++) {
        item = BestSellingCards.slice(0, 6);
        item = item[j];
        if (item.BestSeller == true) {
            splitUseCards = item.SavingAccountType.split(", ");

            cardhtml += '<div class="w-full px-4 card-col md:w-1/2 lg:w-1/3 card-wrapper"><div class="compare-card business-compare-card"><div class="top-content ">';

            cardhtml += '<div class="premiumCard bgs-cover bottom-line colored"><span class="card-text">Open Instantly</span></div>';

            cardhtml += '<div class="category-list-wrap"><ul class="category-list">';

            for (var i = 0; i < splitUseCards.length; i++) {
                cardhtml += ' <li class="item"><a href="category.html" title="' + splitUseCards[i] + '" class="category-link">' + splitUseCards[i] + '</a></li>';
            }
            cardhtml += '</ul>';
            //splitTitle = item.Title.split("Credit Card");
            cardhtml += ' <h3 class="category-title">' + item.Title + '</h3>';
            cardhtml += ' <div class="compare-chk-wrap"><span class="compare-text">Compare</span><div class="checkboxes-container">';
            cardhtml += '<label for="featuredcard' + j + '" class="option">';
            cardhtml += '<input type="checkbox" name="compareCardCheckboxCat" id="featuredcard' + j + '" aria-label="' + item.Title + '"><span class="checkbox checkbox1"></span> </label> </div> </div> </div>';
            cardhtml += '<a href="#" rel="nofollow" title="' + item.Title + '" class="card-img-wrap">';
            cardhtml += '<picture>';


            if (item.CardImage && Array.isArray(item.CardImage) && item.CardImage.length > 0 && item.CardImage[0].Url) {
                cardhtml += '<source data-srcset="' + item.CardImage[0].Url + '" type="image/webp">';
                cardhtml += '<img src="' + item.CardImage[0].Url + '" data-src="' + item.CardImage[0].Url + '" alt="' + item.Title + '" width="284" height="158" class="lazy" loading="lazy">';
            }

            else {
                cardhtml += '<img src="' + '" data-src="' + '" alt="NEO Credit Card" width="284" height="158" class="lazy" loading="lazy">';

            }
            cardhtml += '</picture>';

            if (item.Offer != null && item.Offer != "") {
                cardhtml += '<div class="img-overlay-card"><div class="overlay-img"><img src="/images/default-source/cards/png/gift3967cd8d-0db5-4f1f-8831-f953baae6457.png" alt="gift" title="gift" width="32" height="32"></div><div class="overlay-cont">' + item.Offer + '</div></div>';
            }

            cardhtml += '</a></div>';
            cardhtml += '<div class="bottom-content">' + item.Content + '<div class="fee-wrap">';
            cardhtml += '<div class="joining-fee"><span class="fee-text">Min. Avg. Bal: </span><span class="price">' + (item.BalanceAmount != "Nil" ? '₹' + item.BalanceAmount : "Nil") + '</span></div>';
            cardhtml += '<div class="annual-fee"><span class="fee-text">Initial Funding:</span><span class="price">' + (item.FundingAmount != "Nil" ? '₹' + item.FundingAmount : "Nil") + '</span></div></div>';
            if (item.Description != null) {

                cardhtml += '<span class="small-note">' + item.Description + '</span>';
            }
            cardhtml += '<div class="card-btn-wrap">';
            cardhtml += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"' + 'aria-label="User clicks on know more  of ' + item.Title + '"' + 'data-event="sa_page_click" data-eventcategory="sa page" ' + 'data-eventaction="know more" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);"> Know More</a>';
            cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm"' + 'aria-label="User clicks on apply now of ' + item.Title + '"' + 'data-event="sa_page_click" data-eventcategory="sa page" ' + 'data-eventaction="apply now" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">Apply Now</a></div></div></div></div>';

        }
    }
    $('.BindFeatureCards').html(cardhtml);

}

function CreateCard() {
    $('#changedCards').empty();
    cardhtml = "";
    if (filteredData.length == 0) {
        cardhtml += '<section class=no-matches-found><div class=container><div class=content-wrapp><div class="flex img-wrapp justify-center"><img alt="No Matched Found"class=lazy data-src=/images/default-source/faq/no-matches-found.png height=72 loading=lazy src=/images/default-source/faq/no-matches-found.png title="No Matched Found"width=72></div><div class="content text-center"><h2 class=content-heading>No Results Found.</h2><p class=content-desc>We couldn’t find what you were looking for. Try adjusting your search.</div></div></div></section>';
    }
    filteredData = $(filteredData).toArray().sort(function (a, b) {
        const idA = a.Sequence ? parseInt(a.Sequence, 10) : Number.MAX_SAFE_INTEGER; // Use a large number for null/undefined
        const idB = b.Sequence ? parseInt(b.Sequence, 10) : Number.MAX_SAFE_INTEGER; // Use a large number for null/undefined

        return idA - idB; // Numeric comparison
    });
    for (var j = 0; j < filteredData.length; j++) {
        //var applyNowLink = JSON.parse(item.ApplyNow)?.[0]?.href || '#';
        //var a = JSON.parse(item.ApplyNow)[0].href || 'default_value';
        item = filteredData[j];
        splitUseCards = item.SavingAccountType.split(", ");

        cardhtml += '<div class="w-full px-4 card-col md:w-1/2 lg:w-1/3 card-wrapper"><div class="compare-card business-compare-card"><div class="top-content ">';

        if (item.BestSeller == true) {
            cardhtml += '<div class="premiumCard bgs-cover bottom-line colored"><span class="card-icon icon-crown"> </span><span class="card-text">Open Instantly</span></div>';
        }
        else {
            cardhtml += '<div class="premiumCard bgs-cover bottom-line"></div>';
        }

        cardhtml += '<div class="category-list-wrap"><ul class="category-list">';

        for (var i = 0; i < splitUseCards.length; i++) {
            cardhtml += ' <li class="item"><a href="category.html" title="' + splitUseCards[i] + '" class="category-link">' + splitUseCards[i] + '</a></li>';
        }
        cardhtml += '</ul>';
        //splitTitle = item.Title.split("Credit Card");
        cardhtml += ' <h3 class="category-title">' + item.Title.split("Credit Card")[0] + '</h3>';
        cardhtml += ' <div class="compare-chk-wrap"><span class="compare-text">Compare</span><div class="checkboxes-container">';
        cardhtml += '<label for="card' + j + '" class="option">';
        cardhtml += '<input type="checkbox" name="compareCardCheckboxCat" id="card' + j + '" aria-label="' + item.Title + '"><span class="checkbox checkbox1"></span> </label> </div> </div> </div>';
        cardhtml += '<a href="#" rel="nofollow" title="' + item.Title + '" class="card-img-wrap">';
        cardhtml += '<picture>';
        if (item.CardImage && Array.isArray(item.CardImage) && item.CardImage.length > 0 && item.CardImage[0].Url) {
            cardhtml += '<source data-srcset="' + item.CardImage[0].Url + '" type="image/webp">';
            cardhtml += '<img src="' + item.CardImage[0].Url + '" data-src="' + item.CardImage[0].Url + '" alt="' + item.Title + '" width="284" height="158" class="lazy" loading="lazy">';
        }
        else {
            cardhtml += '<img src="' + '" data-src="' + '" alt="NEO Credit Card" width="284" height="158" class="lazy" loading="lazy">';

        }
        cardhtml += '</picture>';

        if (item.Offer != null && item.Offer != "") {
            cardhtml += '<div class="img-overlay-card"><div class="overlay-img"><img src="/images/default-source/cards/png/gift3967cd8d-0db5-4f1f-8831-f953baae6457.png" alt="gift" title="gift" width="32" height="32"></div><div class="overlay-cont">' + item.Offer + '</div></div>';
        }

        cardhtml += '</a></div>';
        cardhtml += '<div class="bottom-content">' + item.Content + '<div class="fee-wrap">';
        cardhtml += '<div class="joining-fee"><span class="fee-text">Min. Avg. Bal: </span><span class="price">' + (item.BalanceAmount != "Nil" ? '₹' + item.BalanceAmount : "Nil") + '</span></div>';
        cardhtml += '<div class="annual-fee"><span class="fee-text">Initial Funding:</span><span class="price">' + (item.FundingAmount != "Nil" ? '₹' + item.FundingAmount : "Nil") + '</span></div></div>';
        cardhtml += '<span class="small-note">' + item.Description + '</span>';
        cardhtml += '<div class="card-btn-wrap">';
        cardhtml += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"' + 'aria-label="User clicks on know more  of ' + item.Title + '"' + 'data-event="sa_page_click" data-eventcategory="sa page" ' + 'data-eventaction="know more" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);"> Know More</a>';
        if (item.ApplyNow && JSON.parse(item.ApplyNow).length > 0) {
            cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm"' + 'aria-label="User clicks on apply now of ' + item.Title + '"' + 'data-event="sa_page_click" data-eventcategory="sa page" ' + 'data-eventaction="apply now" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">Apply Now</a></div></div></div></div>';
        }
    }

    $('#changedCards').empty();

    $('#changedCards').append(cardhtml);

    cards_to_show = $('#changedCards .card-wrapper').length;
    $('#changedCards .card-wrapper').hide();
    if (initialShowCardCount < cards_to_show) {
        $('#loadMore').text('View More');
        $('#loadMore').show();
    }
    else {
        $('#loadMore').hide();
    }
    $('#changedCards .card-wrapper').slice(0, initialShowCardCount).show();
    $(".search-result-count .cardcount").text(cards_to_show);
    $(".search-result-count .totalcardcount").text(total_cards);

    TitleArray = [];
    $(".select-card-to-compare .item.card").each(function () {
        selectedTitle = $(this).find(".category-title").text().trim().replace(/\s+/g, ' ');
        TitleArray.push(selectedTitle);
    });

    $('[name="compareCardCheckboxCat"]').each(function () {
        if (TitleArray.includes($(this).closest(".compare-card").find(".category-title").text().trim().replace(/\s+/g, ' '))) {
            $(this).prop("checked", true);
        }
    });
}

var ActiveTab = [];
var ActiveFeatures = [];

var htmlJsonBind = [];
var MinimumBal;
var InitialFund;
var NewMinimumBal;
var tempjoiningfee;
var tempannualfee;
$(".filter-benefits .benefits-link").on("click", (function () {
    if (windowwidth > 991) {
        const element = document.querySelector('#cardFinder');
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
    else {
        const element = document.querySelector('#cardFinder');
        const offsetTop = element.offsetTop + 510;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
    $(this).toggleClass("active");
    MinimumBal = $('#youragedd').val();
    InitialFund = $('#yourlocationdd').val();
    ActiveTab = [];
    ActiveFeatures = [];
    FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);
}
));


var activeCards = [];
var FilterActive = [];

var windowwidth = $(window).width();
$('.filter-link').on('click', function (e) {
    if (windowwidth > 991) {
        const element = document.querySelector('.card-tab-wrap');
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });

    }
    else {
        const element = document.querySelector('.card-tab-wrap');
        const offsetTop = element.offsetTop + 510;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }

    MinimumBal = $('#youragedd').val();
    InitialFund = $('#yourlocationdd').val();
    var el = $(this);
    var isAlreadyActive = el.hasClass('active');
    FilterActive = el[0].text.trim();
    $(".filter-item .filter-link").removeClass("active");

    if (!isAlreadyActive) {
        // Add active class only if it was not already active
        el.addClass("active");
        // Update activeCards to contain only this one
        activeCards = FilterActive;
    } else {
        // If clicked item was already active, clear activeCards
        activeCards = [];
    }

    var t = el.closest(".container, .section"),
        i = t.find(".filter-link.active").length > 0;
    t.find(".show-card-result").toggleClass("active", i);

    $('#changedCards').empty();

    ActiveTab = [];
    ActiveFeatures = [];
    FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);
    // CreateCard();
    // $('#dailyDriver1').SumoSelect();

    $('#dailyDriver1').val(activeCards);
    $('#dailyDriver1')[0].sumo.reload();

    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
});


function syncTopDropDown() {
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop + 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    FilterActive = [];
    activeCards = [];
    $('.dailyDriver1 .opt.selected').each(function () {
        FilterActive.push($(this).find('label').text());
        activeCards.push($(this).find('label').text());
    });
    $('.filter-item .filter-link').each(function () {
        $label = $(this).text().trim();
        if (FilterActive.includes($label)) {
            $(this).addClass('active');
        }
        else {
            $(this).removeClass('active');
        }
    });

    MinimumBal = $('#youragedd').val();
    InitialFund = $('#yourlocationdd').val();
    ActiveTab = [];
    ActiveFeatures = [];
    FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}

// $('#youragedd').SumoSelect();
// $('#dailyDriverAmt1').SumoSelect();

function syncDropdowns() {
    if (windowwidth > 991) {
        const element = document.querySelector('#cardFinder');
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });

    }
    else {
        const element = document.querySelector('#cardFinder');
        const offsetTop = element.offsetTop + 510;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
    var selectedVals = $('#youragedd').val();
    if (selectedVals == "resetMinBal") {
        selectedVals = "Select min. Balance";

    }

    $('#dailyDriverAmt').val(selectedVals);
    $('#dailyDriverAmt')[0].sumo.reload();

    // if (selectedVals == "resetMinBal") {
    //     $('#dailyDriverAmt')[0].sumo.unSelectAll();

    // }
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}
$('#youragedd').on('change', syncDropdowns);

function syncDropdowns1() {
    const element = document.querySelector('.show-card-result');
    const offsetTop = element.offsetTop - 170;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });

    var selectedVals = $('#dailyDriverAmt').val();
    if (selectedVals == null) {
        selectedVals = "Select min. Balance";

    }
    $('#youragedd').val(selectedVals);
    $('#youragedd')[0].sumo.reload();

    if (selectedVals == "resetMinBal") {
        $('#youragedd')[0].sumo.unSelectAll();

    }
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}
$('#dailyDriverAmt').on('change', syncDropdowns1);

function syncDropdownsInitial() {
    if (windowwidth > 991) {
        const element = document.querySelector('#cardFinder');
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });

    }
    else {
        const element = document.querySelector('#cardFinder');
        const offsetTop = element.offsetTop + 510;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
    var selectedVals = $('#yourlocationdd').val();
    if (selectedVals == "resetInitialFund") {
        selectedVals = "Select Initial Funding";

    }
    $('#dailyDriverAmt1').val(selectedVals);
    $('#dailyDriverAmt1')[0].sumo.reload();

    // if (selectedVals == "resetInitialFund") {
    //     $('#dailyDriverAmt1')[0].sumo.unSelectAll();

    // }
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);

}
$('#yourlocationdd').on('change', syncDropdownsInitial);

function syncDropdownsInitial1() {
    const element = document.querySelector('.show-card-result');
    const offsetTop = element.offsetTop - 170;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    var selectedVals = $('#dailyDriverAmt1').val();
    if (selectedVals == null) {
        selectedVals = "Select Initial Funding";

    }
    $('#yourlocationdd').val(selectedVals);
    $('#yourlocationdd')[0].sumo.reload();
    if (selectedVals == "resetInitialFund") {
        $('#yourlocationdd')[0].sumo.unSelectAll();

    }
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}

$('#dailyDriverAmt1').on('change', syncDropdownsInitial1);

function FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures) {
    //$('#changedCards').empty();

    $('.filter-item a.active').each(function () {
        ActiveTab.push($(this).text().trim());
    });

    $('.filter-benefits .benefits-link.active').each(function () {
        ActiveFeatures.push($(this).text().trim());
    });

    ActiveTab.sort();
    ActiveFeatures.sort();

    if (MinimumBal == "resetMinBal") {
        MinimumBal = null;
    }
    if (InitialFund == "resetInitialFund") {
        InitialFund = null;
    }
    if (!(MinimumBal == null && MinimumBal == "" && MinimumBal == undefined)) {
        NewMinimumBal = MinimumBal;
    }
    if (!(InitialFund == null && InitialFund == "" && InitialFund == undefined)) {
        NewInitialFund = InitialFund;
    }

    // Only Minimum Balance, Only Initial Funding, Minimum Balance + Initial Funding
    if (ActiveTab.length < 1 && ActiveFeatures.length < 1) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            if (NewMinimumBal == null && NewInitialFund == null) {
                filteredData.push(item);
            }
            else if (NewMinimumBal == item.MinimumBalance && NewInitialFund == null) {
                filteredData.push(item);
            }
            else if (NewMinimumBal == null && NewInitialFund == item.InitialFunding) {
                filteredData.push(item);
            }
            else if (NewMinimumBal == item.MinimumBalance && NewInitialFund == item.InitialFunding) {
                filteredData.push(item);
            }
        }
    }

    // Only Cards
    else if (ActiveTab.length >= 1 && ActiveFeatures.length < 1 && NewMinimumBal == null && NewInitialFund == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.SavingAccountType.split(", ");
            splitUseCards.sort();

            for (let i = 0; i < ActiveTab.length; i++) {
                for (let k = 0; k < splitUseCards.length; k++) {
                    if (ActiveTab[i] == splitUseCards[k]) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Only Benefits
    else if (ActiveTab.length < 1 && ActiveFeatures.length >= 1 && NewMinimumBal == null && NewInitialFund == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ");
            splitBenefits.sort();

            for (let i = 0; i < ActiveFeatures.length; i++) {
                for (let k = 0; k < splitBenefits.length; k++) {
                    if (ActiveFeatures[i] == splitBenefits[k]) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Cards + Joining Fees
    else if (ActiveTab.length >= 1 && ActiveFeatures.length < 1 && NewMinimumBal != null && NewInitialFund == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.SavingAccountType.split(", ");
            splitUseCards.sort();
            for (let i = 0; i < ActiveTab.length; i++) {
                for (let k = 0; k < splitUseCards.length; k++) {
                    if (ActiveTab[i] == splitUseCards[k] && NewMinimumBal == item.MinimumBalance) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Special Feature Benefits + Minimum Balance
    else if (ActiveTab.length < 1 && ActiveFeatures.length >= 1 && NewMinimumBal != null && NewInitialFund == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ");
            splitBenefits.sort();

            for (let i = 0; i < ActiveFeatures.length; i++) {
                for (let k = 0; k < splitBenefits.length; k++) {
                    if (ActiveFeatures[i] == splitBenefits[k] && NewMinimumBal == item.MinimumBalance) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }


    //Saving Account category + Initial Funding
    else if (ActiveTab.length >= 1 && ActiveFeatures.length < 1 && NewMinimumBal == null && NewInitialFund != null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.SavingAccountType.split(", ");
            splitUseCards.sort();
            for (let i = 0; i < ActiveTab.length; i++) {
                for (let k = 0; k < splitUseCards.length; k++) {
                    if (ActiveTab[i] == splitUseCards[k] && NewInitialFund == item.InitialFunding) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Special Feature Benefits + Initial Funding
    else if (ActiveTab.length < 1 && ActiveFeatures.length >= 1 && NewMinimumBal == null && NewInitialFund != null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ");
            splitBenefits.sort();

            for (let i = 0; i < ActiveFeatures.length; i++) {
                for (let k = 0; k < splitBenefits.length; k++) {
                    if (ActiveFeatures[i] == splitBenefits[k] && NewInitialFund == item.InitialFunding) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }


    // Special Feature Benefits + Saving Account category Cards
    else if (ActiveTab.length >= 1 && ActiveFeatures.length >= 1 && NewMinimumBal == null && NewInitialFund == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ");
            splitBenefits.sort();

            splitUseCards = item.SavingAccountType.split(", ");
            splitUseCards.sort();

            for (let i = 0; i < ActiveFeatures.length; i++) {
                for (let k = 0; k < ActiveTab.length; k++) {
                    if (item.SpecialFeatures.includes(ActiveFeatures[i]) && item.SavingAccountType.includes(ActiveTab[k])) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }


    // Saving Account category card + Initial Funding + Minimum Balance
    else if (ActiveTab.length >= 1 && ActiveFeatures.length < 1 && NewMinimumBal != null && NewInitialFund != null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.SavingAccountType.split(", ");
            splitUseCards.sort();
            for (let i = 0; i < ActiveTab.length; i++) {
                for (let k = 0; k < splitUseCards.length; k++) {
                    if (ActiveTab[i] == splitUseCards[k] && NewInitialFund == item.InitialFunding && NewMinimumBal == item.MinimumBalance) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    //Special Feature Benefits + Initial Funding + Minimum Balance
    else if (ActiveTab.length < 1 && ActiveFeatures.length >= 1 && NewMinimumBal != null && NewInitialFund != null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ");
            splitBenefits.sort();

            for (let i = 0; i < ActiveFeatures.length; i++) {
                for (let k = 0; k < splitBenefits.length; k++) {
                    if (ActiveFeatures[i] == splitBenefits[k] && NewInitialFund == item.InitialFunding && NewMinimumBal == item.MinimumBalance) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    //Special Feature Benefits + Saving Account category card + Minimum Balance
    else if (ActiveTab.length >= 1 && ActiveFeatures.length >= 1 && NewMinimumBal != null && NewInitialFund == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ");
            splitBenefits.sort();

            for (let i = 0; i < ActiveFeatures.length; i++) {
                for (let k = 0; k < ActiveTab.length; k++) {
                    if (item.SpecialFeatures.includes(ActiveFeatures[i]) && item.SavingAccountType.includes(ActiveTab[k]) && NewMinimumBal == item.MinimumBalance) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }


    // Special Feature Benefits + Saving Account category card + Initial Funding
    else if (ActiveTab.length >= 1 && ActiveFeatures.length >= 1 && NewMinimumBal == null && NewInitialFund != null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ");
            splitBenefits.sort();

            for (let i = 0; i < ActiveFeatures.length; i++) {
                for (let k = 0; k < ActiveTab.length; k++) {
                    if (item.SpecialFeatures.includes(ActiveFeatures[i]) && item.SavingAccountType.includes(ActiveTab[k]) && NewInitialFund == item.InitialFunding) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }
    else if (ActiveTab.length >= 1 && ActiveFeatures.length >= 1 && NewMinimumBal != null && NewInitialFund != null) {
        filteredData = [];
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ");
            splitBenefits.sort();
            for (var i = 0; i < ActiveFeatures.length; i++) {
                for (var k = 0; k < ActiveTab.length; k++) {
                    if (item.SpecialFeatures.includes(ActiveFeatures[i]) && item.SavingAccountType.includes(ActiveTab[k]) && NewInitialFund == item.InitialFunding && NewMinimumBal == item.MinimumBalance) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }
    $('#changedCards').empty();
    filteredData = [...new Set(filteredData)];
    CreateCard();
}

//FILTERS CARDS
function syncTopCards() {
    var selectedValues = $('#dailyDriverRelation').val();
    const element = document.querySelector('.show-card-result');
    const offsetTop = element.offsetTop - 170;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    dailyDriverFilterCards = [];

    if (dailyDriverFilterCards.includes(selectedValues)) {
        // If the title is already in the array, remove it
        dailyDriverFilterCards = dailyDriverFilterCards.filter(function (item) {
            return item !== selectedValues;
        });
    } else {
        // If the title is not in the array, add it
        dailyDriverFilterCards.push(selectedValues);
    }

    $('.benefits-link').removeClass('active');

    if (selectedValues && selectedValues.length > 0) {
        selectedValues.forEach(function (value) {
            var lowerCaseValue = value.charAt(0).toLowerCase() + value.slice(1).replace(/\s+/g, '');
            $('.benefits-link.' + lowerCaseValue + '-filter').addClass('active');
        });
    } else {
        $('.benefits-link').removeClass('active');
    }
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}

function sendDataToController() {
    showCardsCount = 0;
    MinimumBal = $('#youragedd').val();
    if (MinimumBal == "resetMinBal") {
        $('#youragedd').val(null);
        MinimumBal = $('#youragedd').val();
    }

    InitialFund = $('#yourlocationdd').val();

    if (InitialFund == "resetInitialFund") {
        $('#yourlocationdd').val(null);
        InitialFund = $('#yourlocationdd').val();
    }

    if ($('#refresh').hasClass('filter-cleared')) {
        showCardsCount = initialShowCardCount;
    }
    else if (showCardsCount == undefined || showCardsCount == 0) {
        showCardsCount = initialShowCardCount;
    }
    else {
        showCardsCount = showCardsCount;
    }

    ActiveTab = [];
    ActiveFeatures = [];
    FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);



    //var UseCardss
}

/*RefreshButton*/

function refreshBtn() {
    $('#dailyDriver1')[0].sumo.unSelectAll();
    $('#dailyDriver1')[0].sumo.selectItem(0);
    $('.dailyDriver1 .options li').removeClass('selected');
    $('.dailyDriver1 .options li:first').addClass('selected');

    $('#dailyDriverAmt')[0].sumo.unSelectAll();
    $('#dailyDriverAmt')[0].sumo.selectItem(0);
    $('.dailyDriverAmt .options li').removeClass('selected');
    $('.dailyDriverAmt .options li:first').addClass('selected');

    $('#dailyDriverAmt1')[0].sumo.unSelectAll();
    $('#dailyDriverAmt1')[0].sumo.selectItem(0);
    $('.dailyDriverAmt1 .options li').removeClass('selected');
    $('.dailyDriverAmt1 .options li:first').addClass('selected');

    $('#dailyDriverRelation')[0].sumo.unSelectAll();
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop - 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    $(".filter-item .filter-link").removeClass("active");
    $(".filter-benefits .benefits-link").removeClass("active");
    MinimumBal = $('#youragedd').val();
    InitialFund = $('#yourlocationdd').val();
    $('#advisorCardSlider').empty();
    ActiveTab = [];
    ActiveFeatures = [];
    FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);
}


// Advisor Journey
function getSelectedValues() {
    const selectedValues = [];

    const categoryMap = {
        "With features for Children": "Kids",
        "Specific to women": "Women",
        "Designed for senior citizens": "Senior Citizen",
        "Made for elite customers": "Premium",
        "An account for regular daily use": "Regular"
    };

    // Selected label but checkbox not checked (possibly visually selected)
    $("#que1 .options .checkbox-label.selected").each(function () {
        const checkbox = $(this).prev('.checkbox');
        const label = $(this).text().trim();
        const mappedValue = categoryMap[label] || label;
        selectedValues.push(mappedValue);

    });

    // Remove duplicates if any
    return [...new Set(selectedValues)];
}

function getSelectedMinimumBalance() {
    let selected = '';
    $('#que3 .checkbox:checked').each(function () {
        const label = $(this).siblings('.checkbox-label').find('.option-cont').text().trim();

        switch (label) {
            case 'Zero Balance':
                selected = 'Zero Balance';
                break;
            case 'Less than ₹15,000':
                selected = '₹15k - 50k'; // match actual data value
                break;
            case '15K - 50K':
                selected = '₹15k - 50k';
                break;
            case '51K - 75K':
                selected = '₹51k - 75k';
                break;
            case '75K - 2L':
                selected = '₹75k - 2L';
                break;
            case '2L - 5L':
                selected = '₹2L - 5L';
                break;
            case '5L & more':
                selected = '₹5L +';
                break;
        }
    });

    return selected;
}
function getSelectedInitialFunding() {
    let selected = '';
    $('#que2 .checkbox:checked').each(function () {
        const label = $(this).siblings('.checkbox-label').find('.option-cont').text().trim();

        switch (label) {
            case 'Without funding':
                selected = 'without funding';
                break;
            case 'Less than ₹15,000':
                selected = '< ₹15000'; // match actual data value
                break;
            case '15K - 50K':
                selected = '₹15k - 50k';
                break;
            case '51K - 75K':
                selected = '₹51k - 75k';
                break;
            case '75K - 2L':
                selected = '₹75k - 2L';
                break;
            case '2L - 5L':
                selected = '₹2L - 5L';
                break;
            case '5L & more':
                selected = '₹5L +';
                break;
        }
    });

    return selected;
}

function getSelectedValuesForQue4() {
    const selectedQue4value = [];

    const filterMap = {
        "Digital RMs": "Dedicated RM",
        "Insurance Cover": "Insurance cover",
        "Entertainment Offer": "Entertainment offer",
        "Digital all the way": "Digital all the way"
    };

    $("#que4 .options .checkbox-label.selected").each(function () {
        const checkbox = $(this).prev('.checkbox');

        const label = $(this).text().trim();
        const mapped = filterMap[label];
        if (mapped) {
            selectedQue4value.push(mapped);
        }

    });

    return [...new Set(selectedQue4value)];
}
function updateDynamicHeading() {
    const vibeTextMap = {
        "Kids": "child user",
        "Women": "female user",
        "Senior Citizen": "senior user",
        "Premium": "elite user",
        "Regular": "regular user"
    };

    const selectedVibes = getSelectedValues();

    // Use only the first selected vibe for the heading (you can customize if needed)
    const primaryVibe = selectedVibes[0];
    const vibeLabel = vibeTextMap[primaryVibe] || "awesome person";

    // $(".section-heading-wrap h2.SelectedText").each(function () {
    //     $(this).text(`Looks like you're a ${vibeLabel}`);
    // });

    // Update the heading based on the selected vibe second popup based on 
    $("#que2 .section-heading-wrap h2").text(`Looks like you're a ${vibeLabel}`);
}
$("#nextBtn").on("click", function () {
    const btnText = $(this).text().trim().toLowerCase();
    updateDynamicHeading();

    if (btnText === "suggest card") {
        const selectedSpendingVibes = getSelectedValues();
        const selectedBalance = getSelectedMinimumBalance();
        const selectedFunding = getSelectedInitialFunding();
        const selectedQue4value = getSelectedValuesForQue4();
        // const AllBenefits = [...new Set([...selectedQue4value, ...selectedQ5value])];

        ActiveTab = selectedSpendingVibes;
        MinimumBal = selectedBalance;
        InitialFund = selectedFunding;
        ActiveBenefits = selectedQue4value;

        FilterCardsWithoutFees(ActiveTab, MinimumBal, InitialFund, ActiveBenefits);

        setTimeout(() => {
            const resultSection = document.querySelector("#advisorCardSlider");
            if (resultSection) resultSection.scrollIntoView({ behavior: "smooth" });
        }, 500);  // Allow DOM update

        $('.modalWrapper').removeClass('active');
    } else {
        $('.popup.active').removeClass('active');
        $('#popup2').addClass('active');
    }
});
function renderAdvisorCards(filteredData) {
    const $slider = $('#advisorCardSlider');
    $slider.empty();

    let html = '';
    const $countText = $('#cardCountText');
    if (filteredData.length === 0) {
        $(".quesText .section-heading").hide();
        $(".quesText .section-desc").hide();
        $(".cont-6-wrapper .section-heading").hide();
        const noMatchesHtml = `
        <section class="no-matches-found">
            <div class="container">
                <div class="content-wrapp">
                    <div class="flex img-wrapp justify-center">
                        <img alt="No Matched Found" height="72" src="/images/default-source/faq/no-matches-found.png" title="No Matched Found" width="72">
                    </div>
                    <div class="content text-center">
                        <h2 class="content-heading">No Results Found.</h2>
                        <p class="content-desc">We couldn’t find what you were looking for. Try adjusting your search.</p>
                    </div>
                </div>
            </div>
        </section>
    `;
        $countText.text("No cards match your selected vibe.");
        $slider.html(noMatchesHtml); // Replacing existing content
        return;
    } else {
        $(".quesText.section-heading").show();
        $(".quesText .section-desc").show();
        $(".cont-6-wrapper .section-heading").show();
        const vibeTextMap = {
            "Kids": "child user",
        "Women": "female user",
        "Senior Citizen": "senior user",
        "Premium": "elite user",
        "Regular": "regular user"
        };

        const selectedVibes = getSelectedValues();
        const vibeDescriptions = selectedVibes.map(vibe => vibeTextMap[vibe] || vibe.toLowerCase());

        const vibeText = vibeDescriptions.join(", ");
        $countText.text(`We have found ${filteredData.length} card${filteredData.length > 1 ? 's' : ''} which match${filteredData.length > 1 ? '' : 'es'} your ${vibeText} vibe${filteredData.length > 1 ? 's' : ''}!`);

    }

    filteredData.forEach((item, j) => {
        // Categories
        const categories = (item.SavingAccountType || '').split(", ").map(cat =>
            `<li class="item"><a href="category.html" title="${cat}" class="category-link">${cat}</a></li>`
        ).join("");

        let imageHtml = '';
        if (item.CardImage && item.CardImage.length > 0 && item.CardImage[0].Url) {
            imageHtml = `
                <a href="#" rel="nofollow" title="${item.Title}" class="card-img-wrap">
                    <picture>
                        <source srcset="${item.CardImage[0].Url}" type="image/webp">
                        <img src="${item.CardImage[0].Url}" alt="${item.Title}" width="284" height="158" class="lazy" loading="lazy">
                    </picture>
                </a>`;
        } else {
            imageHtml = `
                <div class="card-img-wrap">
                    <img src="/assets/images/default-card.png" alt="Image not available" width="284" height="158" class="lazy" loading="lazy">
                </div>`;
        }

        html += `
        <div class="w-full px-4 card-col md:w-1/2 lg:w-1/3 card-wrapper">
            <div class="compare-card">
                <div class="top-content">
                    ${item.BestSeller ? `
                        <div class="premiumCard bgs-cover bottom-line colored"><span class="card-icon icon-crown"></span><span class="card-text">Best Seller</span></div>
                    ` : `<div class="premiumCard"></div>`}
                    <div class="category-list-wrap">
                        <ul class="category-list">${categories}</ul>
                        <h3 class="category-title">${item.Title.split("Credit Card")[0]} <span>Credit Card</span></h3>
                    </div>
                    ${imageHtml}
                </div>
                <div class="bottom-content">
                    ${item.Content}
                    <div class="fee-wrap">
                        <div class="joining-fee"><span class="fee-text">Min. Avg. Bal: </span><span class="price">${item.BalanceAmount != "Nil" ? '₹' + item.BalanceAmount : "Nil"}</span></div>
                        <div class="annual-fee"><span class="fee-text">Initial Funding:</span><span class="price">${item.FundingAmount != "Nil" ? '₹' + item.FundingAmount : "Nil"}</span></div>
                    </div>
                    <span class="small-note">${item.Description}</span>
                    <div class="card-btn-wrap">
                        ${item.KnowMore ? `<a href="${JSON.parse(item.KnowMore)[0].href}" title="Know more" class="btn btn-secondary btn-sm">Know more</a>` : ''}
                        ${item.ApplyNow ? `<a href="${JSON.parse(item.ApplyNow)[0].href}" title="Apply now" class="btn btn-primary btn-sm">Apply Now</a>` : ''}
                    </div>
                </div>
            </div>
        </div>`;
    });

    $slider.append(html);
}

function FilterCardsWithoutFees(ActiveTab, MinimumBal, InitialFund, ActiveBenefits) {

    let filteredData = [];

    //Cards+ Benefits +Minimum Balance + Initial Fund
    if (ActiveTab.length >= 1 && ActiveBenefits.length >= 1 && MinimumBal != null && InitialFund != null) {
        filteredData = [];
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ");
            splitBenefits.sort();
            for (var i = 0; i < ActiveBenefits.length; i++) {
                for (var k = 0; k < ActiveTab.length; k++) {
                    if (item.SpecialFeatures.includes(ActiveBenefits[i]) && item.SavingAccountType.includes(ActiveTab[k]) && InitialFund == item.InitialFunding && MinimumBal == item.MinimumBalance) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    filteredData = [...new Set(filteredData)];

    setTimeout(() => {
        renderAdvisorCards(filteredData);
        // showContainerAndAdjustModal();
    }, 700);
}