
var specialFeature;
var customerType;
var item
var activeCards = [];
//var activeCards = [];
var cardhtml = "";
var cardhtml1 = "";
var splitUseCards = "";
var SplitCardsClass = "";
var UseCardTitle = "";
var MainSpecFeat = null;
var MainCustType = null;
var jsonData = [];
var filteredData = [];
var cards_to_show;
var total_cards;

$(document).ready(function () {
    $('.owl-carousel').trigger('refresh.owl.carousel');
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
                total_cards = jsonData.length;
                LoadMore(total_cards);
                BindBestSellingCards();
                CreateCardforfeatured();

            },
            error: function () {
                console.error("Failed to load card data");

            }
        });
    }, 1000);
   
    $('#view-all-cards').click(function () {
        $('#allCards .featuredCards-tab').removeClass('active');
        $('#allCards .cardFinder-tab').addClass('active');

        $('#allCards #featuredCards').removeClass('active');
        $('#allCards #cardFinder').addClass('active');

        $('.sumo_specialFeatures .CaptionCont span').addClass("placeholder");
        $('.sumo_customerType .CaptionCont span').addClass("placeholder");
        $('.sumo_joinAmt .CaptionCont span').addClass("placeholder");
        $('.sumo_custType .CaptionCont span').addClass("placeholder");
        $("#cardFinder").css("display", "block");
    })
    $(".tab-item.tab-link.active").click(function () {
        BindBestSellingCards();
        CreateCardforfeatured();
        $("#featuredCards1").addClass("active");
    });

    $("#refresh, #refresh1, .btn.btn-secondary.mob-btn").click(function () {
        activeCards = [];
        MainSpecFeat = $('#specialFeatures').val();
        MainCustType = $('#customerType').val();

        $(".filter-item .filter-link").removeClass("active");
        FilterCards(activeCards, MainSpecFeat, MainCustType)

        $('#cardType')[0].sumo.unSelectAll();

        $('#joinAmt')[0].sumo.unSelectAll();

        $('#custType')[0].sumo.unSelectAll();
        $('.sumo_specialFeatures .CaptionCont span').addClass("placeholder");
        $('.sumo_specialFeatures .CaptionCont span').text("Select Special Features");

        $('.sumo_joinAmt .CaptionCont span').addClass("placeholder");
        $('.sumo_joinAmt .CaptionCont span').text("Select Special Features");

        $('.sumo_customerType .CaptionCont span').addClass("placeholder");
        $('.sumo_customerType .CaptionCont span').text(" Select Customer Type");

        $('.sumo_custType .CaptionCont span').addClass("placeholder");
        $('.sumo_custType .CaptionCont span').text(" Select Customer Type");
        const element = document.querySelector('.card-tab-wrap');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    });

    //UseCard
    var windowwidth = $(window).width();
    $('.filter-link').on('click', function (e) {
        showCardsCount = 0;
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
        /*showCardsCount = 6;*/

       
        MainSpecFeat = $('#specialFeatures').val();
        MainCustType = $('#customerType').val();
        htmlJsonBind = [];
        var e = $(this);
        var selectedCard = $(this).text().trim();

        if (activeCards.includes(selectedCard)) {
            activeCards = activeCards.filter(function (item) {
                return item !== selectedCard;
            });
        } else {
            activeCards.push(selectedCard);
        }
        e.toggleClass("active");
        var t = e.closest(".container, .section")
            , i = t.find(".filter-link.active").length > 0;
        t.find(".show-card-result").toggleClass("active", i)
        $('#changedCards').empty();
        activeCards = [];
        FilterCards(activeCards, MainSpecFeat, MainCustType);
        /* CreateCard();*/
        $('#cardType').SumoSelect();

        var selectedVals = activeCards;
        $('#cardType').val(selectedVals);
        $('#cardType')[0].sumo.reload();

        sumoselectColor();
        setTimeout((function () {
            sumoselectColor();
        }
        ), 50)

    });
   
});

function decimaltobinary(e) {
    return parseInt(e, 10).toString(2);
}

function copyContent() {
    var featuredCards1 = document.getElementById('featuredCards1');
    var featuredCards = document.getElementById('featuredCards');
    featuredCards.appendChild(featuredCards1);

    var childCardData = document.getElementById('cardFinder1');
    var parentCardData = document.getElementById('cardFinder');
    parentCardData.appendChild(childCardData);

    $('.sumo_specialFeatures .CaptionCont span').addClass("placeholder");
    $('.sumo_customerType .CaptionCont span').addClass("placeholder");
    $('.sumo_joinAmt .CaptionCont span').addClass("placeholder");
    $('.sumo_custType .CaptionCont span').addClass("placeholder");

}

window.onload = copyContent();

function processCardData(jsonData) {
    var UseCardscategories = ["Premium", "Value Added", "Standard", "Basic", "Business Debit Card"];
    var UseCardslstcategory = [];
    var UseCardslstcat = [];
    var UseCardslstcategorycount = [];

    for (var i = 0; i < jsonData.length; i++) {
        var t = decimaltobinary(jsonData[i].UseCards).split("");
        for (var catlength = 0; catlength < UseCardscategories.length && t.length != UseCardscategories.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        var a = [];
        for (var x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(UseCardscategories[x]);
                if (jQuery.inArray(UseCardscategories[x], UseCardslstcategory) == -1) UseCardslstcategory.push(UseCardscategories[x]);
                UseCardslstcategorycount.push(UseCardscategories[x]);
            }
        }
        jsonData[i].UseCards = a.join(", ");
    }
    for (var r = 0; r < UseCardslstcategorycount.length; r++) {
        UseCardslstcat[UseCardslstcategorycount[r]] ? UseCardslstcategory[UseCardslstcategorycount[r]]++ : (UseCardslstcategory[UseCardslstcategorycount[r]] = 1);
    }

    var specialFea = ["Nil Joining fees", "Dining Deals", "Movie Deals", "Fuel surcharge waiver", "Complimentary lounge access"];
    var lstspecialFeaType = [];
    var lstspecialFea = [];
    var lstspecialFeaTypcount = [];

    for (var i = 0; i < jsonData.length; i++) {
        var t = decimaltobinary(jsonData[i].SpecialFeatures).split("");
        for (var catlength = 0; catlength < specialFea.length && t.length != specialFea.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        var a = [];
        for (var x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(specialFea[x]);
                if (jQuery.inArray(specialFea[x], lstspecialFeaType) == -1) lstspecialFeaType.push(specialFea[x]);
                lstspecialFeaTypcount.push(specialFea[x]);
            }
        }
        jsonData[i].SpecialFeatures = a.join(", ");
    }
    for (var r = 0; r < lstspecialFeaTypcount.length; r++) {
        lstspecialFea[lstspecialFeaTypcount[r]] ? lstspecialFea[lstspecialFeaTypcount[r]]++ : (lstspecialFea[lstspecialFeaTypcount[r]] = 1);
    }

    var custtype = ["Youth", "Women", "Defence Personnel", "NRI", "Affluent"];
    var lstcusttyp = [];
    var lstcust = [];
    var lstcusttypcount = [];

    for (var i = 0; i < jsonData.length; i++) {
        var t = decimaltobinary(jsonData[i].CustomerType).split("");
        for (var catlength = 0; catlength < custtype.length && t.length != custtype.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        var a = [];
        for (var x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(custtype[x]);
                if (jQuery.inArray(custtype[x], lstcusttyp) == -1) lstcusttyp.push(custtype[x]);
                lstcusttypcount.push(custtype[x]);
            }
        }
        jsonData[i].CustomerType = a.join(", ");
    }
    for (var r = 0; r < lstcusttypcount.length; r++) {
        lstcust[lstcusttypcount[r]] ? lstcust[lstcusttypcount[r]]++ : (lstcust[lstcusttypcount[r]] = 1);
    }


}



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
    cardhtml1 = "";
    item = "";
    BestSellingCards = BestSellingCards.slice(0, 6);
    for (var j = 0; j < BestSellingCards.length; j++) {


        item = BestSellingCards[j];
        if (item.BestSeller == true) {
            splitUseCards = item.UseCards.split(", ")

            cardhtml1 += '<div class="w-full px-4 card-col md:w-1/2 lg:w-1/3 card-wrapper"><div class="compare-card business-compare-card"><div class="top-content ">'


            cardhtml1 += '<div class="premiumCard bgs-cover bottom-line colored"><span class="card-icon icon-crown"> </span><span class="card-text">Best Seller</span></div>'


            cardhtml1 += '<div class="category-list-wrap"><ul class="category-list">'

            for (var i = 0; i < splitUseCards.length; i++) {
                cardhtml1 += ' <li class="item"><a href="category.html" title="' + splitUseCards[i] + '" class="category-link">' + splitUseCards[i] + '</a></li>'
            }
            cardhtml1 += '</ul>'
            //splitTitle = item.Title.split("Credit Card");
            cardhtml1 += ' <h3 class="category-title">' + item.Title + '</h3>'
            // cardhtml1 += ' <div class="compare-chk-wrap"><span class="compare-text">Compare</span><div class="checkboxes-container">'
            // cardhtml1 += '<label for="card' + j + '" class="option">'
            // cardhtml1 += '<input type="checkbox" name="' + item.Title + '" id="card' + j + '" aria-label="' + item.Title + '"><span class="checkbox checkbox1"></span> </label> </div> </div> '
            cardhtml1 += '</div><a href="#" rel="nofollow" title="' + item.Title + '" class="card-img-wrap">'
            cardhtml1 += '<picture>'
            if (item.CardImage && Array.isArray(item.CardImage) && item.CardImage.length > 0 && item.CardImage[0].Url) {
                cardhtml1 += '<source data-srcset="' + item.CardImage[0].Url + '" type="image/webp">';
                cardhtml1 += '<img src="' + item.CardImage[0].Url + '" data-src="' + item.CardImage[0].Url + '" alt="' + item.Title + '" width="284" height="158" class="lazy" loading="lazy">';
            }

            else {
                cardhtml += '<img src="' + '" data-src="' + '" alt="NEO Credit Card" width="284" height="158" class="lazy" loading="lazy">'

            }
            cardhtml1 += '</picture>'
            cardhtml1 += '</a></div>'
            cardhtml1 += '<div class="bottom-content">' + item.Content
            cardhtml1 += '<span class="small-note">' + item.Description + '</span>'
            cardhtml1 += '<div class="card-btn-wrap">'
            if (item.KnowMore && JSON.parse(item.KnowMore)[0] && JSON.parse(item.KnowMore)[0].text) {
                cardhtml1 += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about debit card" class="btn btn-secondary btn-sm">' + JSON.parse(item.KnowMore)[0].text + '</a>';
            }
            else {
                cardhtml1 += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about debit card" class="btn btn-secondary btn-sm"> Know More</a>'
            }

            if (item.ApplyNow && JSON.parse(item.ApplyNow)[0] && JSON.parse(item.ApplyNow)[0].text) {
                cardhtml1 += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for debit card" class="btn btn-primary btn-sm">' + JSON.parse(item.ApplyNow)[0].text + '</a></div></div></div></div>';
            }
            else {
                cardhtml1 += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for debit card" class="btn btn-primary btn-sm">Apply Now</a></div></div></div></div>'

            }
        }
    }

     $('.BindFeaturedCard').empty().append(cardhtml1);


}

function FilterCards(activeCards, MainSpecFeat, MainCustType) {


    $('.filter-item a.active').each(function () {
        activeCards.push($(this).text().trim());
    });
    activeCards.sort();
    if (MainSpecFeat == "resetSpecialFeature") {
        MainSpecFeat = null;
    }
    if (MainCustType == "resetCustomerType") {
        MainCustType = null;
    }

    filteredData = [];
    //All 3 Dropdown must have val
    if (activeCards.length != 0 && MainSpecFeat != null && MainCustType != null) {
        for (var i = 0; i < activeCards.length; i++) {
            for (var a = 0; a < jsonData.length; a++) {
                item = jsonData[a];
                if ((item.UseCards.includes(activeCards[i])) && (item.SpecialFeatures.includes(MainSpecFeat)) && (item.CustomerType.includes(MainCustType))) {
                    filteredData.push(item);
                }
            }

        }
    }
    //Only Active Cards should have val
    else if (activeCards.length != 0 && MainSpecFeat == null && MainCustType == null) {
        for (var i = 0; i < activeCards.length; i++) {
            for (var a = 0; a < jsonData.length; a++) {
                item = jsonData[a];
                if (item.UseCards.includes(activeCards[i])) {
                    filteredData.push(item);
                }
            }
        }
    }
    //Active Cards and Special Feature should have the val
    else if (activeCards.length != 0 && MainSpecFeat != null) {
        for (var i = 0; i < activeCards.length; i++) {
            for (var a = 0; a < jsonData.length; a++) {
                item = jsonData[a];
                if ((item.UseCards.includes(activeCards[i])) && (item.SpecialFeatures.includes(MainSpecFeat))) {
                    filteredData.push(item);
                }
            }

        }

    }
    //Active Cards and Customer Type should have the val
    else if (activeCards.length != 0 && MainCustType != null) {
        for (var i = 0; i < activeCards.length; i++) {
            for (var a = 0; a < jsonData.length; a++) {
                item = jsonData[a];
                if ((item.UseCards.includes(activeCards[i])) && (item.CustomerType.includes(MainCustType))) {
                    filteredData.push(item);
                }
            }

        }

    }
    //Only Special Feature should have val
    else if (MainSpecFeat != null && activeCards.length == 0 && (MainCustType == null)) {
        for (var a = 0; a < jsonData.length; a++) {
            item = jsonData[a];
            if (item.SpecialFeatures.includes(MainSpecFeat)) {
                filteredData.push(item);
            }
        }
    }
    //Special Feature and Active Card should have val
    else if (MainSpecFeat != null && activeCards.length != 0) {
        for (var i = 0; i < activeCards.length; i++) {
            for (var a = 0; a < jsonData.length; a++) {
                item = jsonData[a];
                if ((item.UseCards.includes(activeCards[i])) && (item.SpecialFeatures.includes(MainSpecFeat))) {
                    filteredData.push(item);
                }
            }

        }
    }
    //Special Feature and Customer Type should have val
    else if (MainSpecFeat != null && MainCustType != null) {
        for (var a = 0; a < jsonData.length; a++) {
            item = jsonData[a];
            if ((item.SpecialFeatures.includes(MainSpecFeat)) && (item.CustomerType.includes(MainCustType))) {
                filteredData.push(item);
            }
        }
    }
    //Only Customer Type should have val
    else if (MainCustType != null && activeCards.length == 0 && MainSpecFeat == null) {
        for (var a = 0; a < jsonData.length; a++) {
            item = jsonData[a];
            if (item.CustomerType.includes(MainCustType)) {
                filteredData.push(item);
            }
        }
    }
    //Customer Type and Active Cards should have val
    else if (MainCustType != null && activeCards != null) {
        for (var i = 0; i < activeCards.length; i++) {
            for (var a = 0; a < jsonData.length; a++) {
                item = jsonData[a];
                if ((item.UseCards.includes(activeCards[i])) && (item.CustomerType.includes(MainCustType))) {
                    filteredData.push(item);
                }
            }

        }
    }
    else {
        filteredData = jsonData;
        

    }

    $('#changedCards').empty();
    filteredData = [...new Set(filteredData)];
   
    CreateCard();


}
function CreateCard() {
    $('#changedCards').empty();
    cardhtml = "";
   cards_to_show = filteredData.length;
    if (filteredData.length == 0) {
        cardhtml += '<section class=no-matches-found><div class=container><div class=content-wrapp><div class="flex img-wrapp justify-center"><img alt="No Matched Found"class=lazy data-src=/images/default-source/faq/no-matches-found.png height=72 loading=lazy src=/images/default-source/faq/no-matches-found.png title="No Matched Found"width=72></div><div class="content text-center"><h2 class=content-heading>No exact matches found.</h2><p class=content-desc>Try searching for something else.</div></div></div></section>'
    }
    //Sequence added 
    filteredData = $(filteredData).toArray().sort(function (a, b) {
        const idA = a.Sequence ? parseInt(a.Sequence, 10) : Number.MAX_SAFE_INTEGER;
        const idB = b.Sequence ? parseInt(b.Sequence, 10) : Number.MAX_SAFE_INTEGER;

        return idA - idB; // Numeric comparison
    });
    for (var j = 0; j < filteredData.length; j++) {

        item = filteredData[j];
        splitUseCards = item.UseCards.split(", ")

        cardhtml += '<div class="w-full px-4 card-col md:w-1/2 lg:w-1/3 card-wrapper"><div class="compare-card business-compare-card"><div class="top-content ">'

        if (item.BestSeller == true) {
            cardhtml += '<div class="premiumCard bgs-cover bottom-line colored"><span class="card-icon icon-crown"> </span><span class="card-text">Best Seller</span></div>'
        }
        else {
            cardhtml += '<div class="premiumCard"></div>'
        }

        cardhtml += '<div class="category-list-wrap"><ul class="category-list">'

        for (var i = 0; i < splitUseCards.length; i++) {
            cardhtml += ' <li class="item"><a href="category.html" title="' + splitUseCards[i] + '" class="category-link">' + splitUseCards[i] + '</a></li>'
        }
        cardhtml += '</ul>'
        cardhtml += ' <h3 class="category-title">' + item.Title + '</h3>';

        cardhtml += '</div> <a href="#" rel="nofollow" title="' + item.Title + '" class="card-img-wrap">'
        cardhtml += '<picture>'

        if (item.CardImage && Array.isArray(item.CardImage) && item.CardImage.length > 0 && item.CardImage[0].Url) {
            cardhtml += '<source data-srcset="' + item.CardImage[0].Url + '" type="image/webp">';
            cardhtml += '<img src="' + item.CardImage[0].Url + '" data-src="' + item.CardImage[0].Url + '" alt="' + item.Title + '" width="284" height="158" class="lazy" loading="lazy">';
        }

        else {
            cardhtml += '<img src="' + '" data-src="' + '" alt="NEO Credit Card" width="284" height="158" class="lazy" loading="lazy">'

        }
        cardhtml += '</picture>'
        cardhtml += '</a></div>'
        cardhtml += '<div class="bottom-content">' + item.Content

        cardhtml += '<span class="small-note">' + item.Description + '</span>'
        cardhtml += '<div class="card-btn-wrap">'
        if (item.KnowMore && JSON.parse(item.KnowMore)[0] && JSON.parse(item.KnowMore)[0].text) {
            cardhtml += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about debit card" class="btn btn-secondary btn-sm">' + JSON.parse(item.KnowMore)[0].text + '</a>';
        }
        else {
            cardhtml += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"> Know More</a>'
        }
        if (item.ApplyNow && JSON.parse(item.ApplyNow)[0] && JSON.parse(item.ApplyNow)[0].text) {
            cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for debit card" class="btn btn-primary btn-sm">' + JSON.parse(item.ApplyNow)[0].text + '</a></div></div></div></div>';
        }
        else {
            cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm">Apply Now</a></div></div></div></div>'

        }
    }

    $('#changedCards').empty();
    $('#changedCards').append(cardhtml);
    
    $('.cardcount').text(cards_to_show);

    total_cards = filteredData.length;
    LoadMore(total_cards);

}

function DropDownToCard() {
 
    var selectedValues = $('#cardType').val();
    //activeCards = []
    var specialFeature = $('#specialFeatures').val() || '';
    var customerType = $('#customerType').val() || '';


    for (var i = 0; selectedValues < 0; i++) {
        if (activeCards.includes(selectedValues[i])) {
            activeCards = activeCards.filter(function (item) {
                return item !== selectedCard[i];
            });
        } else {
            activeCards.push(selectedValues[i]);
        }
    }
    activeCards;

    $('.filter-item a').removeClass('active');

    if (selectedValues) {
        selectedValues.forEach(function (value) {

            var lowerCaseValue = value.charAt(0).toLowerCase() + value.slice(1).replace(/\s+/g, '-');
            $('.filter-link.' + lowerCaseValue + '-filter').addClass('active');
        });
    }
    activeCards = selectedValues;
   
    FilterCards(activeCards, MainSpecFeat, MainCustType);
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop + 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });

    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50)
}
function SpecFeaToDropDown() {
    var selectedVals = $('#specialFeatures').val();
    $('#joinAmt').val(selectedVals);
    $('#joinAmt')[0].sumo.reload();
    if (selectedVals == "resetSpecialFeature") {
        $('.sumo_specialFeatures .CaptionCont span').addClass("placeholder");
        $('.sumo_joinAmt .CaptionCont span').addClass("placeholder");
        //MainSpecFeat = null;
    }
    sumoselectColor();
}
$('#specialFeatures').on('change', SpecFeaToDropDown)

function DropDownToSpecFea() {
    var selectedVals = $('#joinAmt').val();
    $('#specialFeatures').val(selectedVals);
    $('#specialFeatures')[0].sumo.reload();
    if (selectedVals == "resetSpecialFeature") {
        $('.sumo_specialFeatures .CaptionCont span').addClass("placeholder");
        $('.sumo_joinAmt .CaptionCont span').addClass("placeholder");
        //MainSpecFeat = null;
    }
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop + 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    sumoselectColor();
}
$('#joinAmt').on('change', DropDownToSpecFea)

function CustTypeToDropDown() {

    var selectedVals = $('#customerType').val();
    $('#custType').val(selectedVals);
    $('#custType')[0].sumo.reload();
    if (selectedVals == "resetCustomerType") {
        // MainCustType = null;

        $('.sumo_customerType .CaptionCont span').addClass("placeholder");
        $('.sumo_custType .CaptionCont span').addClass("placeholder");
    }
    sumoselectColor();
}
$('#customerType').on('change', CustTypeToDropDown)
function DropDownToCustType() {
    var selectedVals = $('#custType').val();
    $('#customerType').val(selectedVals);
    $('#customerType')[0].sumo.reload();
    if (selectedVals == "resetCustomerType") {
        // MainCustType = null;

        $('.sumo_customerType .CaptionCont span').addClass("placeholder");
        $('.sumo_custType .CaptionCont span').addClass("placeholder");
    }
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop + 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    sumoselectColor();
}
$('#custType').on('change', DropDownToCustType)
function sendDataToController() {
    var specialFeature = $('#specialFeatures').val() || '';
    var customerType = $('#customerType').val() || '';
    //activeCards;

    var MainSpecFeat = specialFeature;
    var MainCustType = customerType;
   
    FilterCards(activeCards, MainSpecFeat, MainCustType);
}



//View More
var totalcardcount = 0;
var cardFindershowCardCount;
var cardFinderAfterload = 3;
var buttonText;

function LoadMore(total_cards) {
    $('#cardFinder .card-col.card-wrapper').hide();
    if (width < "768") {
        $('#cardFinder .card-col.card-wrapper').slice(0, 3).show();
    }
    else {
        $('#cardFinder .card-col.card-wrapper').slice(0, 6).show();
    }


    cardFinderAfterload = 3;
    if (width < "768") {
        cardFindershowCardCount = 3;
    }
    else {
        cardFindershowCardCount = 6;
    }
    totalcardcount = total_cards;

    if (totalcardcount <= cardFindershowCardCount) {
        $('#loadMore').hide();
    }
    else {
        $('#loadMore').show();
    }

    if ($('#loadMore').text().trim() == "View Less") {
        $('#loadMore').text("View More");
    }

    $('#cardFinder .card-col.card-wrapper').hide();
    $('#cardFinder .card-col.card-wrapper').slice(0, cardFindershowCardCount).show();


    $('#loadMore').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        buttonText = $(this).text().trim();

        if (buttonText === "View Less") {
            const element = document.querySelector('#cardFinder');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            if (width < "768") {
                cardFindershowCardCount = 3;
            }
            else {
                cardFindershowCardCount = 6;
            }
            $('#cardFinder .card-col.card-wrapper').hide();
            $('#cardFinder .card-col.card-wrapper').slice(0, cardFindershowCardCount).show();
            $(this).text('View More');
        } else {
            cardFindershowCardCount += cardFinderAfterload;

            $('#cardFinder .card-col.card-wrapper').slice(0, cardFindershowCardCount).show();

            if (cardFindershowCardCount >= totalcardcount) {
                $(this).text('View Less');
            } else {
                $(this).text('View More');
            }
        }

    });
}
