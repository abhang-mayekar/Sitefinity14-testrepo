var item;
var dataArray = [];
var typbusiness = "";
var monthlycash = "";
var monthlyavgbal = "";
var TypeOfBusinessData = "";
var MonthlyDepData = "";
var MonthlyAvgData = "";
var html = "";
var html1 = "";
var htmlJsonBind = [];
var jsonData = [];
var filteredData = [];
var filteredCards;

var cards_to_show;
var total_cards;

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
                total_cards = jsonData.length;
                LoadMore(total_cards);
                BindBestSellingCards();
                FeaturedCard();
            },
            error: function () {
                console.error("Failed to load card data");

            }
        });
    }, 1000);

    $("#refresh, .sticky-card-wrap .clear, .btn.btn-secondary.mob-btn").click(function (e) {

        e.preventDefault();
        $('li.opt.selected').removeClass('selected');

        var newTOBText = "Select Type of Business";
        var newMCDText = "Select Monthly Cash Deposits";
        var newMABText = "Select MAB";

        var newTOBTitle = "Select Type of Business";
        var newMCDTitle = "Select Monthly Cash Deposits";
        var newMABTitle = "Select MAB";

        var $pTagTOB = $('.TypeOfBusiness p.CaptionCont.SelectBox.form-select.multiselect');
        var $pTagMCD = $('.MontlyCashDeposit p.CaptionCont.SelectBox.form-select.multiselect');
        var $pTagMAB = $('.MonthlyAverageBalance p.CaptionCont.SelectBox.form-select.multiselect');

        $pTagTOB.find('span').text(newTOBText);
        $pTagMCD.find('span').text(newMCDText);
        $pTagMAB.find('span').text(newMABText);

        $pTagTOB.attr('title', newTOBTitle);
        $pTagMCD.attr('title', newMCDTitle);
        $pTagMAB.attr('title', newMABTitle);
        $('.CaptionCont span').addClass('placeholder');
        // filteredCards = jsonData;
        // CreateCard();
        GetCards();

        $('#typbusiness')[0].sumo.unSelectAll();
        $('.typbusiness .options li').removeClass('selected');
        $('.typbusiness .options li:first').addClass('selected');

        $('#monthlycash')[0].sumo.unSelectAll();
        $('.monthlycash .options li').removeClass('selected');
        $('.monthlycash .options li:first').addClass('selected');

        $('#monthlyaveragebalance')[0].sumo.unSelectAll();
        $('.monthlyaveragebalance .options li').removeClass('selected');
        $('.monthlyaveragebalance .options li:first').addClass('selected');

        $('#dailyDriver1, #dailyDriverAmt')[0].sumo.unSelectAll();
        $('.dailyDriver1 .options li').removeClass('selected');
        $('.dailyDriver1 .options li:first').addClass('selected');

        $('#dailyDriverAmt')[0].sumo.unSelectAll();
        $('.dailyDriverAmt .options li').removeClass('selected');
        $('.dailyDriverAmt .options li:first').addClass('selected');

        $('#dailyDriverAmt1')[0].sumo.unSelectAll();
        $('.dailyDriverAmt1 .options li').removeClass('selected');
        $('.dailyDriverAmt1 .options li:first').addClass('selected');

        const element = document.querySelector('#allCards');
        const offsetTop = element.offsetTop - 40;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        sumoselectColor();
        setTimeout((function () {
            sumoselectColor();
        }
        ), 50);
    });


    $("#viewAllCards").click(function () {
        $('#allCards .featuredCards-tab').removeClass('active');
        $('#allCards .cardFinder-tab').addClass('active');

        $('#allCards #featuredCards').removeClass('active');
        $('#allCards #cardFinder').addClass('active');
        $("#cardFinder").css("display", "block");
        const element = document.querySelector('#allCards');
        const offsetTop = element.offsetTop - 40;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    });

    $(".featuredCards-tab").click(function () {
        BindBestSellingCards();
        FeaturedCard();
        $("#featuredCards1").addClass("active");
    });


    $('.compare-card .fee-wrap .annual-fee, .compare-card .fee-wrap .joining-fee').css('width', '100%');

    //for partition
    $('<style>')
        .prop('type', 'text/css')
        .html('.compare-card .fee-wrap::after { content: none !important; }')
        .appendTo('head');
});
// Handle Apply Now popup clicks
$(document).on("click", ".apply-now-btn", function () {
    let openUrl = $(this).data("open-url");
    let callBackUrl = $(this).data("callback-url");
    let cardTitle = $(this).data("title");

    // Bind popup buttons
    $("#modal_deltaPopup .section-heading-wrap").eq(0).find(".btn").attr("href", openUrl);
    $("#modal_deltaPopup .section-heading-wrap").eq(1).find(".btn").attr("href", callBackUrl);

    // Optional: store card title for reference
    $("#modal_deltaPopup").attr("data-card-title", cardTitle);

    // Show popup
    $("#modal_deltaPopup").fadeIn();
});

// Close popup
$(document).on("click", ".popup-close, .modal-overlay", function () {
    $("#modal_deltaPopup").fadeOut();
});

function processCardData(jsonData) {
    let TypeOfBusiness = ["Agri & Allied businesses", "Small Businesses, SME's & Retailers", "Traders & Mid-sized firms", "Large Corporates & MNC's", "Importers & Exporters", "Jewellers", "Trusts & Societies", "Foreign Entity", "Government Organisation", "Government Agency", "MCA Registered Entities"];
    let TypeOfBusinesslst = [];
    let TypeOfBusinesslstcat = [];
    let TypeOfBusinesslstcnt = [];
    let text;

    for (let i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].TypeOfBusiness).split("");
        for (let catlength = 0; catlength < TypeOfBusiness.length && t.length != TypeOfBusiness.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(TypeOfBusiness[x]);
                if (jQuery.inArray(TypeOfBusiness[x], TypeOfBusinesslst) == -1) TypeOfBusinesslst.push(TypeOfBusiness[x]);
                TypeOfBusinesslstcnt.push(TypeOfBusiness[x]);
            }
        }
        jsonData[i].TypeOfBusiness = a.join(", ");
    }
    for (let r = 0; r < TypeOfBusinesslstcnt.length; r++) {
        if (TypeOfBusinesslstcat[TypeOfBusinesslstcnt[r]]) {
            TypeOfBusinesslst[TypeOfBusinesslstcnt[r]]++;
        } else {
            TypeOfBusinesslst[TypeOfBusinesslstcnt[r]] = 1;
        }
    }


    let MonthCashDep = ["Up to ₹3 lakhs", "Up to ₹12 lakhs", "Up to ₹60 lakhs", "Above ₹1 Cr"];
    let MonthCashDeplst = [];
    let MonthCashDeplstcat = [];
    let MonthCashDeplstcnt = [];

    for (i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].MonthlyCashDeposit).split("");
        for (catlength = 0; catlength < MonthCashDep.length && t.length != MonthCashDep.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(MonthCashDep[x]);
                if (jQuery.inArray(MonthCashDep[x], MonthCashDeplst) == -1) MonthCashDeplst.push(MonthCashDep[x]);
                MonthCashDeplstcnt.push(MonthCashDep[x]);
            }
        }
        jsonData[i].MonthlyCashDeposit = a.join(", ");
    }
    for (let r = 0; r < MonthCashDep.length; r++) {
        if (MonthCashDeplstcat[MonthCashDep[r]]) {
            MonthCashDeplst[MonthCashDep[r]]++;
        } else {
            MonthCashDeplst[MonthCashDep[r]] = 1;
        }
    }


    let MonthAvgBal = ["Up to ₹50,000", "Up to ₹1,00,000", "Up to ₹5,00,000", "Above ₹5,00,000"];
    let MonthAvgBallst = [];
    let MonthAvgBallstcat = [];
    let MonthAvgBallstcnt = [];

    for (let i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].MonthlyAvgBal).split("");
        for (let catlength = 0; catlength < MonthAvgBal.length && t.length != MonthAvgBal.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(MonthAvgBal[x]);
                if (jQuery.inArray(MonthAvgBal[x], MonthAvgBallst) == -1) MonthAvgBallst.push(MonthAvgBal[x]);
                MonthAvgBallstcnt.push(MonthAvgBal[x]);
            }
        }
        jsonData[i].MonthlyAvgBal = a.join(", ");
    }
    for (let r = 0; r < MonthAvgBallstcnt.length; r++) {
        if (MonthAvgBallstcat[MonthAvgBallstcnt[r]]) {
            MonthAvgBallst[MonthAvgBallstcnt[r]]++;
        } else {
            MonthAvgBallst[MonthAvgBallstcnt[r]] = 1;
        }
    }
}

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
    childCardData.classList.remove("container");

}
window.onload = copyContent();
function CreateCard() {

    cardhtml = "";

    cards_to_show = filteredCards.length;
    if (filteredCards.length == 0) {
        cardhtml += '<section class=no-matches-found><div class=container><div class=content-wrapp><div class="flex img-wrapp justify-center"><img alt="No Matched Found"class=lazy data-src=/images/default-source/faq/no-matches-found.png height=72 loading=lazy src=/images/default-source/faq/no-matches-found.png title="No Matched Found"width=72></div><div class="content text-center"><h2 class=content-heading>No exact matches found.</h2><p class=content-desc>Try searching for something else.</div></div></div></section>';
    }
    filteredCards = $(filteredCards).toArray().sort(function (a, b) {
        const idA = a.Sequence ? parseInt(a.Sequence, 10) : Number.MAX_SAFE_INTEGER; // Use a large number for null/undefined
        const idB = b.Sequence ? parseInt(b.Sequence, 10) : Number.MAX_SAFE_INTEGER; // Use a large number for null/undefined

        return idA - idB; // Numeric comparison
    });
    for (var j = 0; j < filteredCards.length; j++) {
        item = filteredCards[j];
        cardhtml += '<div class="w-full px-4 card-col md:w-1/2 lg:w-1/3 card-wrapper"><div class="compare-card business-compare-card"><div class="top-content">';
        if (item.OpenInstantly == true) {
            cardhtml += '<div class="premiumCard bgs-cover bottom-line colored"><span class="card-text"> Open Instantly </span></div>';
        }
        else {
            cardhtml += '<div class="premiumCard"><span class="card-text"></span></div>';
        }
        cardhtml += '<div class="category-list-wrap"><h3 class="category-title">' + item.Title.split("Credit Card")[0] + '</h3>';
        cardhtml += '<div class="compare-chk-wrap"><span class="compare-text">Compare</span><div class="checkboxes-container"><label for="card' + j + '" class="option">';
        cardhtml += '<input type="checkbox" name="compareCardCheckboxCat" id="card' + j + '" aria-label="' + item.Title + '"><span class="checkbox checkbox1"></span></label></div></div></div>';
        cardhtml += '<a href="#" rel="nofollow" title="' + item.Title + '" class="card-img-wrap">';
        cardhtml += '<picture><source srcset="' + item.CardImage[0].Url + '" type="image/webp">';
        cardhtml += '<img src="' + item.CardImage[0].Url + '" data-src="' + item.CardImage[0].Url + '" alt="NEO Credit Card" class="lazy" loading="lazy" width="284" height="158" >';
        cardhtml += '</picture></a></div><div class="bottom-content">' + item.Content + '<div class="fee-wrap">';


        cardhtml += '<div class="annual-fee"><span class="fee-text">Cash Deposit/month</span><span class="price">' + (item.CashDepositMonth != "NIL" && item.CashDepositMonth != "Nil" && item.CashDepositMonth != "NA" && item.CashDepositMonth != "Unlimited" ? '₹' + item.CashDepositMonth : item.CashDepositMonth) + '</span></div></div>';



        cardhtml += '<span class="small-note">' + item.Description + '</span><div class="card-btn-wrap">';
        if (item.KnowMore && JSON.parse(item.KnowMore)[0] && JSON.parse(item.KnowMore)[0].text) {
            cardhtml += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"' + 'aria-label="User clicks on know more of ' + item.Title + '" ' + 'data-event="ca_page_click" ' + 'data-eventcategory="ca page" ' + 'data-eventaction="know more" ' + 'data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">' + JSON.parse(item.KnowMore)[0].text + '</a>';
        }
        else {
            cardhtml += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"' + 'aria-label="User clicks on know more of ' + item.Title + '" ' + 'data-event="ca_page_click" ' + 'data-eventcategory="ca page" ' + 'data-eventaction="know more" ' + 'data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">Know More</a>';
        }
        if (item.ApplyNow && JSON.parse(item.ApplyNow)[0] && JSON.parse(item.ApplyNow)[0].text) {
            if (item.ApplyNowPop == true) {
                cardhtml += '<a href="javascript:void(0);" ' +
                    'class="btn btn-primary btn-sm apply-now-btn" ' +
                    'data-open-url="' + JSON.parse(item.ApplyNow)[0].href + '" ' +
                    'data-callback-url="' + (item.CallBackButton && JSON.parse(item.CallBackButton)[0] && JSON.parse(item.CallBackButton)[0].href ? JSON.parse(item.CallBackButton)[0].href : "#") + '" ' +
                    'data-title="' + item.Title + '">' +
                    JSON.parse(item.ApplyNow)[0].text + '</a></div></div></div></div>';
            } else {
                cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm" ' +
                    'onclick="gotoLink(this);">' + JSON.parse(item.ApplyNow)[0].text + '</a></div></div></div></div>';
            }
        }
        else {
            cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm" ' + 'aria-label="User clicks on apply now of ' + item.Title + '" ' + 'data-event="ca_page_click" ' + 'data-eventcategory="ca page" ' + 'data-eventaction="apply now" ' + 'data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">Apply Now</a></div></div></div></div>';
        }

    }
    $('#changedCards').empty();
    $('#changedCards').append(cardhtml);


    $('.compare-card .fee-wrap .annual-fee, .compare-card .fee-wrap .joining-fee').css('width', '100%');

    $(".search-result-count .cardcount").text(cards_to_show);

    total_cards = filteredCards.length;
    LoadMore(total_cards);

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

var BestSellingCards = [];
function BindBestSellingCards() {
    BestSellingCards = [];
    for (var j = 0; j < jsonData.length; j++) {
        item = jsonData[j];
        if (item.OpenInstantly == true) {
            BestSellingCards.push(item);
        }
    }
}

function FeaturedCard() {

    cardhtml = "";
    item = "";
    BestSellingCards = BestSellingCards.slice(0, 6);
    for (var j = 0; j < BestSellingCards.length; j++) {
        item = BestSellingCards[j];
        if (item.OpenInstantly == true) {
            cardhtml += '<div class="w-full px-4 card-col md:w-1/2 lg:w-1/3 card-wrapper"><div class="compare-card business-compare-card"><div class="top-content">';
            cardhtml += '<div class="premiumCard bgs-cover bottom-line colored"><span class="card-text"> Open Instantly </span></div>';
            cardhtml += '<div class="category-list-wrap"><h3 class="category-title">' + item.Title + '</h3>';
            cardhtml += '<div class="compare-chk-wrap"><span class="compare-text">Compare</span><div class="checkboxes-container"><label for="featuredcard' + j + '" class="option">';
            cardhtml += '<input type="checkbox" name="compareCardCheckboxCat" id="featuredcard' + j + '" aria-label="' + item.Title + '"><span class="checkbox checkbox1"></span></label></div></div></div>';
            cardhtml += '<a href="#" rel="nofollow" title="' + item.Title + '" class="card-img-wrap">';
            cardhtml += '<picture><source srcset="' + item.CardImage[0].Url + '" type="image/webp">';
            cardhtml += '<img src="' + item.CardImage[0].Url + '" data-src="' + item.CardImage[0].Url + '" alt="NEO Credit Card" class="lazy" loading="lazy" width="284" height="158">';
            cardhtml += '</picture></a></div><div class="bottom-content">' + item.Content + '<div class="fee-wrap">';
            cardhtml += '<div class="annual-fee"><span class="fee-text">Cash Deposit/month</span><span class="price">' + (item.CashDepositMonth != "NIL" && item.CashDepositMonth != "Nil" && item.CashDepositMonth != "NA" && item.CashDepositMonth != "Unlimited" ? '₹' + item.CashDepositMonth : "Nil") + '</span></div></div>';
            cardhtml += '<span class="small-note">' + item.Description + '</span><div class="card-btn-wrap">';
            if (item.KnowMore && JSON.parse(item.KnowMore)[0] && JSON.parse(item.KnowMore)[0].text) {
                cardhtml += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"' + 'aria-label="User clicks on know more of ' + item.Title + '" ' + 'data-event="ca_page_click" ' + 'data-eventcategory="ca page" ' + 'data-eventaction="know more" ' + 'data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">' + JSON.parse(item.KnowMore)[0].text + '</a>';
            }
            else {
                cardhtml += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"' + 'aria-label="User clicks on know more of ' + item.Title + '" ' + 'data-event="ca_page_click" ' + 'data-eventcategory="ca page" ' + 'data-eventaction="know more" ' + 'data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">Know More</a>';
            }
            if (item.ApplyNow && JSON.parse(item.ApplyNow)[0] && JSON.parse(item.ApplyNow)[0].text) {
                if (item.ApplyNowPop == true) {
                    //cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm modal-toggle" ' + 'aria-label="User clicks on apply now of ' + item.Title + '" ' + 'data-target="#modal_deltaPopup" ' + 'data-event="ca_page_click" ' + 'data-eventcategory="ca page" ' + 'data-eventaction="apply now" ' + 'data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">' + JSON.parse(item.ApplyNow)[0].text + '</a></div></div></div></div>'
                    cardhtml += '<a href="javascript:void(0);" ' +
                        'class="btn btn-primary btn-sm apply-now-btn" ' +
                        'data-open-url="' + JSON.parse(item.ApplyNow)[0].href + '" ' +
                        'data-callback-url="' + (item.CallBackButton && JSON.parse(item.CallBackButton)[0] && JSON.parse(item.CallBackButton)[0].href ? JSON.parse(item.CallBackButton)[0].href : "#") + '" ' +
                        'data-title="' + item.Title + '">' +
                        JSON.parse(item.ApplyNow)[0].text + '</a></div></div></div></div>';
                }
                else {
                    cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm" ' + 'aria-label="User clicks on apply now of ' + item.Title + '" ' + 'data-event="ca_page_click" ' + 'data-eventcategory="ca page" ' + 'data-eventaction="apply now" ' + 'data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">' + JSON.parse(item.ApplyNow)[0].text + '</a></div></div></div></div>';

                }
                //cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm" ' + 'aria-label="User clicks on apply now of ' + item.Title + '" ' + 'data-event="ca_page_click" ' + 'data-eventcategory="ca page" ' + 'data-eventaction="apply now" ' + 'data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">' + JSON.parse(item.ApplyNow)[0].text + '</a></div></div></div></div>'

            }
            else {
                cardhtml += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm" ' + 'aria-label="User clicks on apply now of ' + item.Title + '" ' + 'data-event="ca_page_click" ' + 'data-eventcategory="ca page" ' + 'data-eventaction="apply now" ' + 'data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">Apply Now</a></div></div></div></div>';

            }

        }
    }
    $('.BindFeaturedCard').empty().append(cardhtml);
    $('.compare-card .fee-wrap .annual-fee, .compare-card .fee-wrap .joining-fee').css('width', '100%');

}

function GetCards() {
    $('#changedCards').empty();
    var typbusiness1 = $('#typbusiness').val();
    var typbusiness2 = $('#dailyDriver1').val();
    var typbusiness = typbusiness1 || typbusiness2;
    var monthlycash1 = $('#monthlycash').val();
    var monthlycash2 = $('#dailyDriverAmt').val();
    var monthlycash = monthlycash1 || monthlycash2;
    var monthlyavgbal1 = $('#monthlyaveragebalance').val();
    var monthlyavgbal2 = $('#dailyDriverAmt1').val();
    var monthlyavgbal = monthlyavgbal1 || monthlyavgbal2;
    filteredCards = [];

    if (typbusiness.length != 0 && monthlycash.length != 0 && monthlyavgbal.length != 0) {
        for (var a = 0; a < typbusiness.length; a++) {
            for (var b = 0; b < monthlycash.length; b++) {
                for (var c = 0; c < monthlyavgbal.length; c++) {
                    for (var j = 0; j < jsonData.length; j++) {
                        item = jsonData[j];
                        if ((item.TypeOfBusiness.includes(typbusiness[a])) && (item.MonthlyCashDeposit.includes(monthlycash[b])) && (item.MonthlyAvgBal.includes(monthlyavgbal[c]))) {
                            filteredCards.push(item);
                        }
                    }
                }
            }
        }
        filteredCards = [...new Set(filteredCards)];
        CreateCard();
    }
    else if ((typbusiness.length != 0 && (monthlycash.length != 0 || monthlyavgbal.length != 0)) || (monthlycash.length != 0 && (typbusiness.length != 0 || monthlyavgbal.length != 0)) || (monthlyavgbal.length != 0 && (typbusiness.length != 0 || monthlycash.length != 0))) {
        if (typbusiness.length != 0 && monthlycash.length != 0) {
            for (let a = 0; a < typbusiness.length; a++) {
                for (let b = 0; b < monthlycash.length; b++) {
                    for (let j = 0; j < jsonData.length; j++) {
                        item = jsonData[j];
                        if ((item.TypeOfBusiness.includes(typbusiness[a])) && ((item.MonthlyCashDeposit.includes(monthlycash[b])))) {
                            filteredCards.push(item);
                        }
                    }
                }
            }
        }
        else if (typbusiness.length != 0 && monthlyavgbal.length != 0) {
            for (let a = 0; a < typbusiness.length; a++) {
                for (let b = 0; b < monthlyavgbal.length; b++) {
                    for (let j = 0; j < jsonData.length; j++) {
                        item = jsonData[j];
                        if ((item.TypeOfBusiness.includes(typbusiness[a])) && (item.MonthlyAvgBal.includes(monthlyavgbal[b]))) {
                            filteredCards.push(item);
                        }
                    }
                }
            }
        }
        else if (monthlycash.length != 0 && typbusiness.length != 0) {
            for (let a = 0; a < monthlycash.length; a++) {
                for (let b = 0; b < typbusiness.length; b++) {
                    for (let j = 0; j < jsonData.length; j++) {
                        item = jsonData[j];
                        if ((item.MonthlyCashDeposit.includes(monthlycash[a])) && ((item.TypeOfBusiness.includes(typbusiness[b])))) {
                            filteredCards.push(item);
                        }
                    }
                }
            }
        }
        else if (monthlycash.length != 0 && monthlyavgbal.length != 0) {
            for (let a = 0; a < monthlycash.length; a++) {
                for (let b = 0; b < monthlyavgbal.length; b++) {
                    for (let j = 0; j < jsonData.length; j++) {
                        item = jsonData[j];
                        if ((item.MonthlyCashDeposit.includes(monthlycash[a])) && (item.MonthlyAvgBal.includes(monthlyavgbal[b]))) {
                            filteredCards.push(item);
                        }
                    }
                }
            }
        }
        else if (monthlyavgbal.length != 0 && typbusiness.length != 0) {
            for (let a = 0; a < monthlyavgbal.length; a++) {
                for (let b = 0; b < typbusiness.length; b++) {
                    for (let j = 0; j < jsonData.length; j++) {
                        item = jsonData[j];
                        if ((item.MonthlyAvgBal.includes(monthlyavgbal[a])) && ((item.TypeOfBusiness.includes(typbusiness[b])))) {
                            filteredCards.push(item);
                        }
                    }
                }
            }
        }
        else if (monthlyavgbal.length != 0 && monthlycash.length != 0) {
            for (let a = 0; a < monthlyavgbal.length; a++) {
                for (let b = 0; b < monthlycash.length; b++) {
                    for (let j = 0; j < jsonData.length; j++) {
                        item = jsonData[j];
                        if ((item.MonthlyAvgBal.includes(monthlyavgbal[a])) && (item.MonthlyCashDeposit.includes(monthlycash[b]))) {
                            filteredCards.push(item);
                        }
                    }
                }
            }
        }
        filteredCards = [...new Set(filteredCards)];
        CreateCard();
    }
    else if ((typbusiness.length != 0 && (monthlycash.length == 0 && monthlyavgbal.length == 0)) || (monthlycash.length != 0 && (typbusiness.length == 0 && monthlyavgbal.length == 0)) || (monthlyavgbal.length != 0 && (typbusiness.length == 0 && monthlycash.length == 0))) {
        if (typbusiness.length != 0 && (monthlycash.length == 0 && monthlyavgbal.length == 0)) {
            for (let a = 0; a < typbusiness.length; a++) {
                for (let j = 0; j < jsonData.length; j++) {
                    item = jsonData[j];
                    if ((item.TypeOfBusiness.includes(typbusiness[a]))) {
                        filteredCards.push(item);
                    }
                }
            }
        }
        else if (monthlycash.length != 0 && (typbusiness.length == 0 && monthlyavgbal.length == 0)) {
            for (let a = 0; a < monthlycash.length; a++) {
                for (let j = 0; j < jsonData.length; j++) {
                    item = jsonData[j];
                    if ((item.MonthlyCashDeposit.includes(monthlycash[a]))) {
                        filteredCards.push(item);
                    }
                }
            }
        }
        else if (monthlyavgbal.length != 0 && (typbusiness.length == 0 && monthlycash.length == 0)) {
            for (let a = 0; a < monthlyavgbal.length; a++) {
                for (let j = 0; j < jsonData.length; j++) {
                    item = jsonData[j];
                    if ((item.MonthlyAvgBal.includes(monthlyavgbal[a]))) {
                        filteredCards.push(item);
                    }
                }
            }
        }
        filteredCards = [...new Set(filteredCards)];
        CreateCard();
    }
    else {

        filteredCards = jsonData;
        CreateCard();
    }
}
// $('#typbusiness').SumoSelect();
// $('#dailyDriver1').SumoSelect();

function syncDropdowns() {
    var selectedVals = $('#typbusiness').val();
    $('#dailyDriver1').val(selectedVals);
    $('#dailyDriver1')[0].sumo.reload();
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop - 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}
$('#typbusiness').on('change', syncDropdowns);

// $('#typbusiness').SumoSelect();
// $('#dailyDriver1').SumoSelect();

function syncDD() {
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop + 50;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    var selectedVals = $('#dailyDriver1').val();
    $('#typbusiness').val(selectedVals);
    $('#typbusiness')[0].sumo.reload();
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}
$('#dailyDriver1').on('change', syncDropdowns);

// $('#monthlycash').SumoSelect();
// $('#dailyDriverAmt').SumoSelect();

function syncDropdowns1() {
    var selectedVals = $('#monthlycash').val();
    $('#dailyDriverAmt').val(selectedVals);
    $('#dailyDriverAmt')[0].sumo.reload();
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop - 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}
$('#monthlycash').on('change', syncDropdowns);

// $('#monthlycash').SumoSelect();
// $('#dailyDriverAmt').SumoSelect();

function syncDD1() {
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop + 50;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    var selectedVals = $('#dailyDriverAmt').val();
    $('#monthlycash').val(selectedVals);
    $('#monthlycash')[0].sumo.reload();
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}
$('#dailyDriverAmt').on('change', syncDropdowns);

// $('#monthlyaveragebalance').SumoSelect();
// $('#dailyDriverAmt1').SumoSelect();

function syncDropdowns2() {
    var selectedVals = $('#monthlyaveragebalance').val();
    $('#dailyDriverAmt1').val(selectedVals);
    $('#dailyDriverAmt1')[0].sumo.reload();
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop - 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}
$('#monthlyaveragebalance').on('change', syncDropdowns);

// $('#monthlyaveragebalance').SumoSelect();
// $('#dailyDriverAmt1').SumoSelect();

function syncDD2() {
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop + 50;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    var selectedVals = $('#dailyDriverAmt1').val();
    $('#monthlyaveragebalance').val(selectedVals);
    $('#monthlyaveragebalance')[0].sumo.reload();
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}
$('#dailyDriverAmt1').on('change', syncDropdowns);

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