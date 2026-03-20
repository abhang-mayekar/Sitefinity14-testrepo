
var item
var html = "";
var html1 = "";
var showCardCount = 6;

function copyContent() {
    var childCardData = document.getElementById('cardFinder1');
    var parentCardData = document.getElementById('cardFinder');
    parentCardData.appendChild(childCardData);

    var childCardFeatureData = document.getElementById('featuredCards1');
    var parentCardFeatureData = document.getElementById('featuredCards');
    parentCardFeatureData.appendChild(childCardFeatureData);

    $('.sumo_yourage .CaptionCont span').addClass("placeholder");
    $('.sumo_yourlocation .CaptionCont span').addClass("placeholder");
    $('.sumo_dailyDriverAmt .CaptionCont span').addClass("placeholder");
    $('.sumo_dailyDriverAmt1 .CaptionCont span').addClass("placeholder");

}
window.onload = copyContent;



$(document).ready(function () {
    CreateCard();
    BindBestSellingCards();
    CreateCardforfeatured();
    $('#view-all-featured-cards').hide();
    $("#all_account .featuredCards-tab").click(function () {
        $('#view-all-featured-cards').show();
        $("#featuredCards1").addClass("active");

    });
    $('.cardFinder-tab').click(function (e) {
        e.stopImmediatePropagation();
        showCardsCount = 6;
       
        setTimeout(function () {
            CreateCard();
        }, 1000);

    })

    $("#loadMore").click(function () {
        if ($(this).text().trim() === "View Less") {
            const element = document.querySelector('.cards-for-you');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            showCardCount = 6;
            CreateCard();
            $('#loadMore').text('View More');
        } else {
            showCardCount = showCardCount + 3;
            CreateCard();
        }
    });


    $('#view-all-featured-cards').click(function () {

        $('#all_account .featuredCards-tab').removeClass('active');
        $('#all_account .cardFinder-tab').addClass('active');

        $('#all_account #featuredCards').removeClass('active');
        $('#all_account #cardFinder').addClass('active');


    })


});

//USE CARDS
var SavingAccountType = ["Regular", "Kids", "Women", "Senior Citizen", "Prestige", "Liberty", "Small & Basic"];
var lstSavingAccTypeCategory = [];
var lstSavingAccTypeCat = [];
var SavingAccTypeCategoryCount = [];
html = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].SavingAccountType).split("");
    for (catlength = 0; catlength < SavingAccountType.length && t.length != SavingAccountType.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (x = 0; x < t.length; x++) 1 == t[x] && (a.push(SavingAccountType[x]), -1 == jQuery.inArray(SavingAccountType[x], lstSavingAccTypeCategory) && lstSavingAccTypeCategory.push(SavingAccountType[x]), SavingAccTypeCategoryCount.push(SavingAccountType[x]));
    jsonData[i].SavingAccountType = a.join(", ");
}
for (var r = 0; r < SavingAccTypeCategoryCount.length; r++) lstSavingAccTypeCat[SavingAccTypeCategoryCount[r]] ? lstSavingAccTypeCat[SavingAccTypeCategoryCount[r]]++ : (lstSavingAccTypeCat[SavingAccTypeCategoryCount[r]] = 1);



var text;

for (i = 0; i < SavingAccountType.length; i++) {
    text = SavingAccountType[i]
    if (text.length > 0) {
        var newText = text.charAt(0).toLowerCase() + text.slice(1);

    }
    html += '<li class="filter-item"><a title="' + SavingAccountType[i] + '"  data-target="' + newText.replace(/ /g, "-") + '" class="filter-link card-filter-py ' + newText.replace(/ /g, "-") + '-filter" style="text-align:center"> <img class="card-filter-img" src="/assets/images/' + newText.replace(/ /g, "_").replace("&", "and") + '.svg" alt="' + SavingAccountType[i] + '" title="' + SavingAccountType[i] + '" width="64" height="52"  style="text-align:center">' + SavingAccountType[i] + '</a></li>'
}

$('.cards-filter').append(html);


html = "";

for (i = 0; i < SavingAccountType.length; i++) {

    html += '<option value="' + SavingAccountType[i] + '">' + SavingAccountType[i] + '</option>'
}

$('#dailyDriver1').append(html);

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
    $(".filter-benefits .benefits-link").removeClass("active")
    $(".filter-item .filter-link").removeClass("active")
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
    refreshBtn();
});


// Intial Funding
var InitialFunding = ["without funding", "< Rs 15000", "15k - 50k", "51k - 75k", "75k - 2L", "2L - 5L", "5L +"];
var lstInitialFunding = [];
var lstIniFunding = [];
var lstIntialFundingcount = [];

html = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].InitialFunding).split("");
    for (catlength = 0; catlength < InitialFunding.length && t.length != InitialFunding.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (x = 0; x < t.length; x++) 1 == t[x] && (a.push(InitialFunding[x]), -1 == jQuery.inArray(InitialFunding[x], lstInitialFunding) && lstInitialFunding.push(InitialFunding[x]), lstIntialFundingcount.push(InitialFunding[x]));
    jsonData[i].InitialFunding = a.join(", ");
}
for (var r = 0; r < lstIntialFundingcount.length; r++) lstIniFunding[lstIntialFundingcount[r]] ? lstIniFunding[lstIntialFundingcount[r]]++ : (lstIniFunding[lstIntialFundingcount[r]] = 1);



// html += '<option value="Select Your Initial Funding" selected disabled class="placeholder">Select Your Initial Funding </option>'
html += '<option value="resetInitialFund" selected class="placeholder">Select your Initial Funding </option>'

for (i = 0; i < InitialFunding.length; i++) {
    html += '<option value="' + InitialFunding[i] + '">' + InitialFunding[i] + '</option>'
}


$('#yourlocationdd').append(html);
$('#dailyDriverAmt1').append(html);




//Annual Fees
var MinimumBalance = ["Zero Balance", "< Rs 15000", "15k - 50k", "51k - 75k", "75k - 2L", "2L - 5L", "5L +"];
var lstMinimumBalancefees = [];
var lstMinBalfees = [];
var lstMinBalcount = [];

html1 = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].MinimumBalance).split("");
    for (catlength = 0; catlength < MinimumBalance.length && t.length != MinimumBalance.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (x = 0; x < t.length; x++) 1 == t[x] && (a.push(MinimumBalance[x]), -1 == jQuery.inArray(MinimumBalance[x], lstMinimumBalancefees) && lstMinimumBalancefees.push(MinimumBalance[x]), lstMinBalcount.push(MinimumBalance[x]));
    jsonData[i].MinimumBalance = a.join(", ");
}
for (var r = 0; r < lstMinBalcount.length; r++) lstMinBalfees[lstMinBalcount[r]] ? lstMinBalfees[lstMinBalcount[r]]++ : (lstMinBalfees[lstMinBalcount[r]] = 1);




// html1 += '<option value="Select Your Minimum Balance" selected disabled class="placeholder">Select Your Minimum Balance </option>'
html1 += '<option value="resetMinBal" selected class="placeholder">Select your Min. Avg. Bal</option>'
for (i = 0; i < MinimumBalance.length; i++) {
    html1 += '<option value="' + MinimumBalance[i] + '">' + MinimumBalance[i] + '</option>'
}


$('#youragedd').append(html1);
$('#dailyDriverAmt').append(html1);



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
    for (x = 0; x < t.length; x++) 1 == t[x] && (a.push(filter[x]), -1 == jQuery.inArray(filter[x], lstfiltercat) && lstfiltercat.push(filter[x]), lstfiltercount.push(filter[x]));
    jsonData[i].SpecialFeatures = a.join(", ");
}
for (var r = 0; r < lstfiltercount.length; r++) lstfilter[lstfiltercount[r]] ? lstfilter[lstfiltercount[r]]++ : (lstfilter[lstfiltercount[r]] = 1);

function decimaltobinary(e) {
    return parseInt(e, 10).toString(2);
}


htmlData += '<li class="filter-text">Based on account requirements</li>'

for (i = 0; i < filter.length; i++) {
    text = filter[i];
    if (text.length > 0) {
        var newText = text.charAt(0).toLowerCase() + text.slice(1).replace(/\s+/g, '');
    }


    if (filter[i] == "No Annual Fee") {
        htmlData += '<li class="benefits-item"><a title="' + filter[i] + '"  class="benefits-link ' + newText + '-filter NoAnnualFee">' + filter[i] + '</a></li>'
    }
    else if (filter[i] == "No Joining Fee") {
        htmlData += '<li class="benefits-item"><a title="' + filter[i] + '"  class="benefits-link ' + newText + '-filter NoJoiningFee">' + filter[i] + '</a></li>'
    }
    else {
        htmlData += '<li class="benefits-item"><a title="' + filter[i] + '"  class="benefits-link ' + newText + '-filter">' + filter[i] + '</a></li>'
    }
}

htmlData += '<li class="refresh-item" onclick=refreshBtn();><a id="refresh"  title="Refresh button"><span class="refresh-icon">Clear</span></a></li>'

$('#dailydriverFilterTags').append(htmlData);

htmlData = "";

for (i = 0; i < filter.length; i++) {

    htmlData += '<option value="' + filter[i] + '">' + filter[i] + '</option>'

}

$('#dailyDriverRelation').append(htmlData);

var dailyDriverFilterCards = [];
$('.benefits-link').on('click', function (e) {

    var e = $(this);

    var selectedCard = e[0].title;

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
})


//cards loop

var ShowCardRes = "";
ShowCardRes += '<p class="search-result-count">Showing <span class="count cardcount">6</span> Cards Out of <span class="count totalcardcount">25</span></p>'
ShowCardRes += ' <div class="flex flex-wrap -mx-4 justify-center" id="changedCards"></div>'
ShowCardRes += '<div class="btn-wrap flex justify-center"><button id="loadMore" aria - label="Click to view more" class="btn btn-secondary show-more" >Load More</button></div >'
$('.show-card-result').append(ShowCardRes);

//$(".search-result-count .cardcount").text();
//$(".search-result-count .totalcardcount").text();


var cardhtml = "";
var splitUseCards = "";
var SplitCardsClass = "";
var UseCardTitle = "";
var updCardhtml = "";
var UseCards = "";
var splitBenefits = "";

var FeaturedshowCardCount = 6;


var BestSellingCards = [];
function BindBestSellingCards() {
    BestSellingCards = [];
    for (var j = 0; j < jsonData.length; j++) {
        item = jsonData[j]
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
            splitUseCards = item.SavingAccountType.split(", ")

            cardhtml += '<div class="w-full px-4 card-col md:w-1/2 lg:w-1/3"><div class="compare-card business-compare-card"><div class="top-content ">'


            cardhtml += '<div class="premiumCard bottom-line colored"><span class="card-text">Open Instantly</span></div>'


            cardhtml += '<div class="category-list-wrap"><ul class="category-list">'




            for (var i = 0; i < splitUseCards.length; i++) {
                cardhtml += ' <li class="item"><a href="category.html" title="' + splitUseCards[i] + '" class="category-link">' + splitUseCards[i] + '</a></li>'
            }
            cardhtml += '</ul>'
            //splitTitle = item.Title.split("Credit Card");
            cardhtml += ' <h3 class="category-title">' + item.Title + '</h3>'
            cardhtml += ' <div class="compare-chk-wrap"><div class="checkboxes-container">'
            cardhtml += '<label for="card' + j + '" class="option">'
            cardhtml += '<input type="checkbox" name="' + item.Title + '" id="card' + j + '" aria-label="' + item.Title + '"><span class="checkbox checkbox1"></span> </label> </div> </div> </div>'
            cardhtml += '<a href="#" rel="nofollow" title="' + item.Title + '" class="card-img-wrap">'
            cardhtml += '<picture>'
            cardhtml += '<source srcset="' + item.CardImage[0].Url + '" type="image/webp">'
            cardhtml += '<img src="' + item.CardImage[0].Url + '" data-src="' + item.CardImage[0].Url + '" alt="NEO Credit Card" width="284" height="158" class="lazy">'
            cardhtml += '</picture>'
            if (item.Offer != null) {
                cardhtml += '<div class="img-overlay-card"><div class="overlay-img"><img src="/images/default-source/cards/png/gift3967cd8d-0db5-4f1f-8831-f953baae6457.png" alt="gift" title="gift" width="32" height="32"></div><div class="overlay-cont">' + item.Offer + '</div></div>'
            }

            cardhtml += '</a></div>'
            cardhtml += '<div class="bottom-content">' + item.Content + '<div class="fee-wrap">'
            cardhtml += '<div class="joining-fee"><span class="fee-text">Min. Avg. Bal: </span><span class="price">' + (item.BalanceAmount != "NIL" ? '₹' + item.BalanceAmount : "Nil")  + '</span></div>'
            cardhtml += '<div class="annual-fee"><span class="fee-text">Initial Funding:</span><span class="price">' + (item.FundingAmount != "NIL" ? '₹' + item.FundingAmount : "Nil") + '</span></div></div>'
            if (item.Description != null) {

                cardhtml += '<span class="small-note">' + item.Description + '</span>'
            }
            cardhtml += '<div class="card-btn-wrap">'
            cardhtml += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"> Know More</a>'
            cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm">Apply Now</a></div></div></div></div>'


        }
    }
    $('.BindFeatureCards').html(cardhtml);


}




function CreateCard() {
    cardhtml = "";
    if (showCardCount > filteredData.length) {
        showCardCount = filteredData.length;
    }
    if (filteredData.length == 0) {
        cardhtml += '<section class=no-matches-found><div class=container><div class=content-wrapp><div class="flex img-wrapp justify-center"><img alt="No Matched Found"class=lazy data-src=/images/default-source/faq/no-matches-found.png height=72 loading=lazy src=/images/default-source/faq/no-matches-found.png title="No Matched Found"width=72></div><div class="content text-center"><h2 class=content-heading>No exact matches found.</h2><p class=content-desc>Try searching for something else.</div></div></div></section>'
    }


    for (var j = 0; j < showCardCount; j++) {

        item = filteredData[j];
        splitUseCards = item.SavingAccountType.split(", ")

        cardhtml += '<div class="w-full px-4 card-col md:w-1/2 lg:w-1/3"><div class="compare-card business-compare-card"><div class="top-content ">'

        if (item.BestSeller == true) {
            cardhtml += '<div class="premiumCard bottom-line colored"><span class="card-icon icon-crown"> </span><span class="card-text">Open Instantly</span></div>'
        }
        else {
            cardhtml += '<div class="premiumCard bottom-line"></div>'
        }

        cardhtml += '<div class="category-list-wrap"><ul class="category-list">'




        for (var i = 0; i < splitUseCards.length; i++) {
            cardhtml += ' <li class="item"><a href="category.html" title="' + splitUseCards[i] + '" class="category-link">' + splitUseCards[i] + '</a></li>'
        }
        cardhtml += '</ul>'
        //splitTitle = item.Title.split("Credit Card");
        cardhtml += ' <h3 class="category-title">' + item.Title.split("Credit Card")[0] + '</h3>'
        cardhtml += ' <div class="compare-chk-wrap"><div class="checkboxes-container">'
        cardhtml += '<label for="card' + j + '" class="option">'
        cardhtml += '<input type="checkbox" name="' + item.Title + '" id="card' + j + '" aria-label="' + item.Title + '"><span class="checkbox checkbox1"></span> </label> </div> </div> </div>'
        cardhtml += '<a href="#" rel="nofollow" title="' + item.Title + '" class="card-img-wrap">'
        cardhtml += '<picture>'
        cardhtml += '<source srcset="' + item.CardImage[0].Url + '" type="image/webp">'
        cardhtml += '<img src="' + item.CardImage[0].Url + '" data-src="' + item.CardImage[0].Url + '" alt="NEO Credit Card" width="284" height="158" class="lazy">'
        cardhtml += '</picture>'

        if (item.Offer != null) {
            cardhtml += '<div class="img-overlay-card"><div class="overlay-img"><img src="/images/default-source/cards/png/gift3967cd8d-0db5-4f1f-8831-f953baae6457.png" alt="gift" title="gift" width="32" height="32"></div><div class="overlay-cont">' + item.Offer + '</div></div>'
        }

        cardhtml += '</a></div>'
        cardhtml += '<div class="bottom-content">' + item.Content + '<div class="fee-wrap">'
        cardhtml += '<div class="joining-fee"><span class="fee-text">Min. Avg. Bal: </span><span class="price">' + (item.BalanceAmount != "NIL" ? '₹' + item.BalanceAmount : "Nil") + '</span></div>'
        cardhtml += '<div class="annual-fee"><span class="fee-text">Initial Funding:</span><span class="price">' + (item.FundingAmount != "NIL" ? '₹' + item.FundingAmount : "Nil") + '</span></div></div>'
        cardhtml += '<span class="small-note">' + item.Description + '</span>'
        cardhtml += '<div class="card-btn-wrap">'
        cardhtml += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"> Know More</a>'
        cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm">Apply Now</a></div></div></div></div>'


    }

    $('#changedCards').empty();

    $('#changedCards').append(cardhtml);
    $(".search-result-count .cardcount").text(showCardCount);
    $(".search-result-count .totalcardcount").text(filteredData.length);

    if ((showCardCount == 0 && filteredData.length == 0) || (showCardCount < 6 || filteredData.length < 6) || (showCardCount == 6 && filteredData.length == 6)) {
        $('#loadMore').hide();
    }
    else if (showCardCount == filteredData.length) {
        $('#loadMore').text('View Less');
        $('#loadMore').show();
    } else if (showCardCount < filteredData.length) {
        $('#loadMore').text('View More');
        $('#loadMore').show();
    }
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
    $(this).toggleClass("active")
    MinimumBal = $('#youragedd').val();
    InitialFund = $('#yourlocationdd').val();
    ActiveTab = [];
    ActiveFeatures = [];
    FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);
}
))






var activeCards = [];
var FilterActive = [];

var windowwidth = $(window).width();
$('.filter-link').on('click', function (e) {
    if (windowwidth > 991){
        const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop - 80;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    
    } 
    else{
        const element = document.querySelector('.card-tab-wrap');
        const offsetTop = element.offsetTop + 510;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }

    // showCardsCount = 6;
    MinimumBal = $('#youragedd').val();
    InitialFund = $('#yourlocationdd').val();
    var e = $(this);

    FilterActive = e[0].title;
    if (activeCards.includes(FilterActive)) {
        activeCards = activeCards.filter(function (item) {
            return item !== FilterActive;
        });
    } else {
        activeCards.push(FilterActive);
    }
    e.toggleClass("active");
    var t = e.closest(".container, .section")
        , i = t.find(".filter-link.active").length > 0;
    t.find(".show-card-result").toggleClass("active", i)
    ActiveTab = [];
    ActiveFeatures = [];
    FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);

    // $('#dailyDriver1').SumoSelect();

    $('#dailyDriver1').val(activeCards);
    $('#dailyDriver1')[0].sumo.reload();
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
        $label = $(this).attr('title');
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
        selectedVals = "Select your Min. Avg. Bal";

    }

    $('#dailyDriverAmt').val(selectedVals);
    $('#dailyDriverAmt')[0].sumo.reload();

    // if (selectedVals == "resetMinBal") {
    //     $('#dailyDriverAmt')[0].sumo.unSelectAll();

    // }
}
$('#youragedd').on('change', syncDropdowns)

function syncDropdowns1() {
    const element = document.querySelector('.show-card-result');
    const offsetTop = element.offsetTop - 170;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });

    var selectedVals = $('#dailyDriverAmt').val();
    if (selectedVals == null) {
        selectedVals = "Select your Min. Avg. Bal";

    }
    $('#youragedd').val(selectedVals);
    $('#youragedd')[0].sumo.reload();

    if (selectedVals == "resetMinBal") {
        $('#youragedd')[0].sumo.unSelectAll();

    }
}
$('#dailyDriverAmt').on('change', syncDropdowns1)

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
}
$('#yourlocationdd').on('change', syncDropdownsInitial)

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
}

$('#dailyDriverAmt1').on('change', syncDropdownsInitial1)







function FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures) {
    $('.filter-item a.active').each(function () {
        ActiveTab.push($(this).attr('title'));
    });

    $('.filter-benefits .benefits-link.active').each(function () {
        ActiveFeatures.push($(this).attr('title'));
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            if (NewMinimumBal == null && NewInitialFund == null) {
                filteredData.push(item);
                //GetData(filteredData);
               
            }
            else if (NewMinimumBal == item.MinimumBalance && NewInitialFund == null) {
                filteredData.push(item);
                //GetData(filteredData);
                
            }
            else if (NewMinimumBal == null && NewInitialFund == item.InitialFunding) {
                filteredData.push(item);
                //GetData(filteredData);
              
            }
            else if (NewMinimumBal == item.MinimumBalance && NewInitialFund == item.InitialFunding) {

                filteredData.push(item);
                //GetData(filteredData);
               
            }
        }
    }

    // Only Cards
    else if (ActiveTab.length >= 1 && ActiveFeatures.length < 1 && NewMinimumBal == null && NewInitialFund == null) {
        filteredData = [];
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.SavingAccountType.split(", ")
            splitUseCards.sort();

            for (var i = 0; i < ActiveTab.length; i++) {
                for (var k = 0; k < splitUseCards.length; k++) {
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ")
            splitBenefits.sort();

            for (var i = 0; i < ActiveFeatures.length; i++) {
                for (var k = 0; k < splitBenefits.length; k++) {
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.SavingAccountType.split(", ")
            splitUseCards.sort();
            for (var i = 0; i < ActiveTab.length; i++) {
                for (var k = 0; k < splitUseCards.length; k++) {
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ")
            splitBenefits.sort();

            for (var i = 0; i < ActiveFeatures.length; i++) {
                for (var k = 0; k < splitBenefits.length; k++) {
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.SavingAccountType.split(", ")
            splitUseCards.sort();
            for (var i = 0; i < ActiveTab.length; i++) {
                for (var k = 0; k < splitUseCards.length; k++) {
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ")
            splitBenefits.sort();

            for (var i = 0; i < ActiveFeatures.length; i++) {
                for (var k = 0; k < splitBenefits.length; k++) {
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ")
            splitBenefits.sort();

            splitUseCards = item.SavingAccountType.split(", ")
            splitUseCards.sort();

            for (var i = 0; i < ActiveFeatures.length; i++) {
                for (var k = 0; k < ActiveTab.length; k++) {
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.SavingAccountType.split(", ")
            splitUseCards.sort();
            for (var i = 0; i < ActiveTab.length; i++) {
                for (var k = 0; k < splitUseCards.length; k++) {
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ")
            splitBenefits.sort();

            for (var i = 0; i < ActiveFeatures.length; i++) {
                for (var k = 0; k < splitBenefits.length; k++) {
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ")
            splitBenefits.sort();

            for (var i = 0; i < ActiveFeatures.length; i++) {
                for (var k = 0; k < ActiveTab.length; k++) {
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
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.SpecialFeatures.split(", ")
            splitBenefits.sort();

            for (var i = 0; i < ActiveFeatures.length; i++) {
                for (var k = 0; k < ActiveTab.length; k++) {
                    if (item.SpecialFeatures.includes(ActiveFeatures[i]) && item.SavingAccountType.includes(ActiveTab[k]) && NewInitialFund == item.InitialFunding) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }
    //var uniqueData;
    $('#changedCards').empty();
    updCardhtml = "";
    filteredData = [...new Set(filteredData)];
    showCardCount = 6;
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

    if (selectedValues) {
        selectedValues.forEach(function (value) {
            var lowerCaseValue = value.charAt(0).toLowerCase() + value.slice(1).replace(/\s+/g, '');
            $('.benefits-link.' + lowerCaseValue + '-filter').addClass('active');
        });
    }
}




function sendDataToController() {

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

    ActiveTab = [];
    ActiveFeatures = [];
    FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);
    //var UseCardss
}

/*RefreshButton*/

function refreshBtn() {
    $(".filter-benefits .benefits-link").removeClass("active")
    MinimumBal = $('#youragedd').val();
    InitialFund = $('#yourlocationdd').val();
    ActiveTab = [];
    ActiveFeatures = [];
    FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);
    CreateCard();

    // MinimumBal = $('#youragedd').val(null);
    // InitialFund = $('#yourlocationdd').val(null);
    // $(".filter-benefits .benefits-link").removeClass("active")
    // $(".filter-item .filter-link").removeClass("active")
    // FilterAllCards(ActiveTab, MinimumBal, InitialFund, ActiveFeatures);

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
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop - 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });

}








