var jsonData = [];
var filteredData = [];

var showFeatureCardsCount = 6;
var Append_HTML = "";
var splitUseCards = "";
var splitBenefits = "";
var $label = "";
var annualnotnull;
var joiningnotnull;

var ActiveTab = [];
var ActiveBenefits = [];
var BenefitActive = [];
var dailyDriverFilterCards = [];
var FilterActive = [];
var activeCards = [];
var BestSellingCards = [];
var TotalCount = [];

var joiningfee;
var annualfee;
var NewJoiningFee;
var item;
var childCardData;
var parentCardData;
var childFeatureData;
var parentFeatureData;
var selectedCard;
var selectedVals;

var initialShowCardCount;
var incrementAmount = 3;
var cards_to_show;
var total_cards;
function getInitialCard() {
    if (window.innerWidth <= 768) {
        initialShowCardCount = 3;
        return initialShowCardCount;
    } else {
        initialShowCardCount = 6;
        return initialShowCardCount;
    }
}


// Variables for converting Use Cards
var UseCardscategories = ["Shop", "Dine", "Travel", "Fuel", "Movie"];
var UseCardslstcategory = [];
var UseCardslstcat = [];
var UseCardslstcategorycount = [];
var text;

// Variables for converting Joining Fees

var joiningfees = ["Nil", "₹1 - ₹500", "₹501 - ₹2000", "₹2001 - ₹5000", "₹5001 & above"];
var lstjoiningfees = [];
var lstjoining = [];
var lstjoiningfeescount = [];


// Variables for converting Annual Fees
var annualfees = ["Nil", "₹1 - ₹500", "₹501 - ₹2000", "₹2001 - ₹5000", "₹5001 & above"];
var lstannualfees = [];
var lstannual = [];
var lstannualfeescount = [];

// Variables for converting Benefit Filters
var filter = ["Premium Cards", "Co- Branded Cards", "No Annual Fee", "No Joining Fee", "More Reward Points", "More Cashback", "Lounge Access", "Free Welcome Vouchers", "Metal Card"];
var lstfiltercat = [];
var lstfilter = [];
var lstfiltercount = [];

var selectedTitle = "";
var TitleArray = [];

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
                processCardData(filteredData_new);
                //Choice convert End
                BindBestSellingCards();
                BindFeatureCards();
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

                            $(this).trigger('click');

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

    $('.cardFinder-tab').click(function (e) {
        e.stopImmediatePropagation();
        setTimeout(function () {
            joiningfee = $('#youragedd').val();
            annualfee = $('#yourlocationdd').val();
            ActiveTab = [];
            ActiveBenefits = [];
            FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits);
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
    $('#FeaturedViewAll').click(function () {
        $('#allCards .featuredCards-tab').removeClass('active');
        $('#allCards .cardFinder-tab').addClass('active');
        $('#allCards #featuredCards').removeClass('active');
        $('#allCards #cardFinder').addClass('active');
        $("#cardFinder").css("display", "block");
    });
    $("#hideData").remove();
});


function copyContent() {
    childCardData = document.getElementById('cardFinder1');
    parentCardData = document.getElementById('cardFinder');
    parentCardData.appendChild(childCardData);

    childFeatureData = document.getElementById('featuredCards1');
    parentFeatureData = document.getElementById('featuredCards');
    parentFeatureData.appendChild(childFeatureData);
}
window.onload = copyContent();



function processCardData(jsonData) {
    let UseCardscategories = ["Shop", "Dine", "Travel", "Fuel", "Movie"];
    let UseCardslstcategory = [];
    let UseCardslstcat = [];
    let UseCardslstcategorycount = [];

    for (let i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].UseCards).split("");
        for (let catlength = 0; catlength < UseCardscategories.length && t.length != UseCardscategories.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(UseCardscategories[x]);
                if (jQuery.inArray(UseCardscategories[x], UseCardslstcategory) == -1) UseCardslstcategory.push(UseCardscategories[x]);
                UseCardslstcategorycount.push(UseCardscategories[x]);
            }
        }
        jsonData[i].UseCards = a.join(", ");
    }

    for (let r = 0; r < UseCardslstcategorycount.length; r++) {
        const key = UseCardslstcategorycount[r];
        if (UseCardslstcat[key]) {
            UseCardslstcategory[key]++;
        } else {
            UseCardslstcategory[key] = 1;
        }
    }

    let joiningfees = ["Nil", "₹1 - ₹500", "₹501 - ₹2000", "₹2001 - ₹5000", "₹5001 & above"];
    let lstjoiningfees = [];
    let lstjoining = [];
    let lstjoiningfeescount = [];

    for (i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].JoiningFees).split("");
        for (catlength = 0; catlength < joiningfees.length && t.length != joiningfees.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(joiningfees[x]);
                if (jQuery.inArray(joiningfees[x], lstjoiningfees) == -1) lstjoiningfees.push(joiningfees[x]);
                lstjoiningfeescount.push(joiningfees[x]);
            }
        }
        jsonData[i].JoiningFees = a.join(", ");
    }
    for (let r = 0; r < lstjoiningfeescount.length; r++) {
        const key = lstjoiningfeescount[r];
        if (lstjoining[key]) {
            lstjoiningfees[key]++;
        } else {
            lstjoiningfees[key] = 1;
        }
    }

    let annualfees = ["Nil", "₹1 - ₹500", "₹501 - ₹2000", "₹2001 - ₹5000", "₹5001 & above"];
    let lstannualfees = [];
    let lstannual = [];
    let lstannualfeescount = [];

    for (let i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].AnnualFees).split("");
        for (let catlength = 0; catlength < annualfees.length && t.length != annualfees.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(annualfees[x]);
                if (jQuery.inArray(annualfees[x], lstannualfees) == -1) lstannualfees.push(annualfees[x]);
                lstannualfeescount.push(annualfees[x]);
            }
        }
        jsonData[i].AnnualFees = a.join(", ");
    }
    for (let r = 0; r < lstannualfeescount.length; r++) {
        const key = lstannualfeescount[r];
        if (lstjoining[key]) {
            lstannualfees[key]++;
        } else {
            lstannualfees[key] = 1;
        }
    }


    let filter = ["Premium Cards", "Co- Branded Cards", "No Annual Fee", "No Joining Fee", "More Reward Points", "More Cashback", "Lounge Access", "Free Welcome Vouchers", "Metal Card"];
    let lstfiltercat = [];
    let lstfilter = [];
    let lstfiltercount = [];

    for (let i = 0; i < jsonData.length; i++) {
        let t = decimaltobinary(jsonData[i].Filters).split("");
        for (let catlength = 0; catlength < filter.length && t.length != filter.length; catlength++) t.splice(0, 0, "0");
        t = t.reverse();
        let a = [];
        for (let x = 0; x < t.length; x++) {
            if (t[x] == "1") {
                a.push(filter[x]);
                if (jQuery.inArray(filter[x], lstfiltercat) == -1) lstfiltercat.push(annualfees[x]);
                lstfiltercount.push(filter[x]);
            }
        }
        jsonData[i].Filters = a.join(", ");
    }
    function countOccurrences(arr) {
        const counts = {};
        for (let i = 0; i < arr.length; i++) {
            const key = arr[i];
            counts[key] = (counts[key] || 0) + 1;
        }
        return counts;
    }

}


//Convert Use Cards
Append_HTML = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].UseCards).split("");
    for (catlength = 0; catlength < UseCardscategories.length && t.length != UseCardscategories.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (let x = 0; x < t.length; x++) {
        if (t[x] === "1") {
            a.push(UseCardscategories[x]);
            if (jQuery.inArray(UseCardscategories[x], UseCardslstcategory) === -1) {
                UseCardslstcategory.push(UseCardscategories[x]);
            }
            UseCardslstcategorycount.push(UseCardscategories[x]);
        }
    }
    jsonData[i].UseCards = a.join(", ");
}
for (let r = 0; r < UseCardslstcategorycount.length; r++) {
    const key = UseCardslstcategorycount[r];
    UseCardslstcat[key] = (UseCardslstcat[key] || 0) + 1;
}
for (i = 0; i < UseCardscategories.length; i++) {
    text = UseCardscategories[i];
    if (text.length > 0) {
        var newText = text.charAt(0).toLowerCase() + text.slice(1);
    }
    Append_HTML += '<li class="filter-item"><a title="' + UseCardscategories[i] + '"  data-target="' + newText + '" class="filter-link card-filter-py ' + newText + '-filter" aria-label="user clicks on ' + newText + '" data-event="cc_page_click" data-eventcategory="cc page" data-eventaction="all cards - cards basis what you love" data-eventlabel="' + newText + '" onclick="gotoLink(this);"> <img src="/assets/images/' + newText + '.svg" data-src="/assets/images/' + newText + '.svg" alt="' + UseCardscategories[i] + '" title="' + UseCardscategories[i] + '" width="64" height="52" class="lazy card-filter-img">' + UseCardscategories[i] + '</a></li>';
}
Append_HTML = "";
for (i = 0; i < UseCardscategories.length; i++) {
    Append_HTML += '<option value="' + UseCardscategories[i] + '">' + UseCardscategories[i] + '</option>';
}

setTimeout(function () {
    $('.filter-carousel').trigger('refresh.owl.carousel');
}, 3500);


//Convert Joining Fees
Append_HTML = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].JoiningFees).split("");
    for (catlength = 0; catlength < joiningfees.length && t.length != joiningfees.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (let x = 0; x < t.length; x++) {
        if (t[x] === "1") {
            a.push(joiningfees[x]);

            if (jQuery.inArray(joiningfees[x], lstjoiningfees) === -1) {
                lstjoiningfees.push(joiningfees[x]);
            }

            lstjoiningfeescount.push(joiningfees[x]);
        }
    }
    jsonData[i].JoiningFees = a.join(", ");
}
for (let r = 0; r < lstjoiningfeescount.length; r++) {
    const key = lstjoiningfeescount[r];
    lstjoining[key] = (lstjoining[key] || 0) + 1;
}
Append_HTML += '<option value="resetJoining" selected class="placeholder">Select your Joining Fee</option>';
for (i = 0; i < joiningfees.length; i++) {
    Append_HTML += '<option value="' + joiningfees[i] + '">' + joiningfees[i] + '</option>';
}

/*$('#youragedd').append(Append_HTML);*/
/*$('#dailyDriverAmt').append(Append_HTML);*/
if ($('#youragedd').val() == "resetJoining" || $('#dailyDriverAmt').val() == "resetJoining") {
    $('#youragedd').val(null);
    $('#dailyDriverAmt').val(null);
}

//Convert Annual Fees
Append_HTML = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].AnnualFees).split("");
    for (catlength = 0; catlength < annualfees.length && t.length != annualfees.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (let x = 0; x < t.length; x++) {
        if (t[x] === "1") {
            a.push(annualfees[x]);

            if (jQuery.inArray(annualfees[x], lstannualfees) === -1) {
                lstannualfees.push(annualfees[x]);
            }

            lstannualfeescount.push(annualfees[x]);
        }
    }
    jsonData[i].AnnualFees = a.join(", ");
}
for (let r = 0; r < lstannualfeescount.length; r++) {
    const key = lstannualfeescount[r];
    lstannual[key] = (lstannual[key] || 0) + 1;
}
Append_HTML += '<option value="resetAnnual" selected class="placeholder">Select your Annual Fee</option>';
for (i = 0; i < annualfees.length; i++) {
    Append_HTML += '<option value="' + annualfees[i] + '">' + annualfees[i] + '</option>';
}

//$('#yourlocationdd').append(Append_HTML);
//$('#dailyDriverAmt1').append(Append_HTML);

if ($('#yourlocationdd').val() == "resetAnnual" || $('#dailyDriverAmt1').val() == "resetAnnual") {
    $('#yourlocationdd').val(null);
    $('#dailyDriverAmt1').val(null);
}


//Convert Filter
Append_HTML = "";
for (i = 0; i < jsonData.length; i++) {
    var t = decimaltobinary(jsonData[i].Filters).split("");
    for (catlength = 0; catlength < filter.length && t.length != filter.length; catlength++) t.splice(0, 0, "0");
    t = t.reverse();
    var a = [];
    for (let x = 0; x < t.length; x++) {
        if (t[x] === "1") {
            a.push(filter[x]);

            if (jQuery.inArray(filter[x], lstfiltercat) === -1) {
                lstfiltercat.push(filter[x]);
            }

            lstfiltercount.push(filter[x]);
        }
    }
    jsonData[i].Filters = a.join(", ");
}
for (let r = 0; r < lstfiltercount.length; r++) {
    const key = lstfiltercount[r];
    lstfilter[key] = (lstfilter[key] || 0) + 1;
}
Append_HTML += '<li class="filter-text">To filter, click here</li>';
for (i = 0; i < filter.length; i++) {
    if (filter[i] == "No Annual Fee") {
        Append_HTML += '<li class="benefits-item"><a title="' + filter[i] + '"  class="benefits-link NoAnnualFee">' + filter[i] + '</a></li>';
    }
    else if (filter[i] == "No Joining Fee") {
        Append_HTML += '<li class="benefits-item"><a title="' + filter[i] + '"  class="benefits-link NoJoiningFee">' + filter[i] + '</a></li>';
    }
    else {
        Append_HTML += '<li class="benefits-item"><a title="' + filter[i] + '"  class="benefits-link">' + filter[i] + '</a></li>';
    }
}
Append_HTML += '<li class="refresh-item"><a id="refresh" title="Refresh button"><span class="refresh-icon">Clear</span></a></li>';
/*$('#dailydriverFilterTags').append(Append_HTML);*/
Append_HTML = "";
for (i = 0; i < filter.length; i++) {
    Append_HTML += '<option value="' + filter[i] + '">' + filter[i] + '</option>';
}
/*$('#dailyDriverRelation').append(Append_HTML);*/

function decimaltobinary(e) {
    return parseInt(e, 10).toString(2);
}

//All Benefits
$('.benefits-link').on('click', function (e) {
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
    var $this = $(this);
    //selectedCard = e[0].title;
    //BenefitActive = e[0].title;
    BenefitActive = $this[0].text.trim();
    if (dailyDriverFilterCards.includes(BenefitActive)) {
        dailyDriverFilterCards = dailyDriverFilterCards.filter(function (item) {
            return item !== BenefitActive;
        });
    } else {
        dailyDriverFilterCards.push(BenefitActive);
    }
    if ($(".benefits-link.NoJoiningFee").hasClass("active") && $(".benefits-link.NoAnnualFee").hasClass("active")) {
        //Joining Active
        $('.youragedd .options li').removeClass('selected');
        $('.youragedd .options li:nth-child(2)').addClass('selected');
        $('#youragedd')[0].sumo.selectItem(1);
        // $('#dailyDriverRelation')[0].sumo.selectItem(3);

        //Annual Active
        $('.yourlocationdd .options li').removeClass('selected');
        $('.yourlocationdd .options li:nth-child(2)').addClass('selected');
        $('#yourlocationdd')[0].sumo.selectItem(1);
        // $('#dailyDriverRelation')[0].sumo.selectItem(2);
    }
    else if (!$(".benefits-link.NoJoiningFee").hasClass("active") && $(".benefits-link.NoAnnualFee").hasClass("active")) {
        //Joining UnActive
        $('.youragedd .options li').removeClass('selected');
        $('.youragedd .options li:first').addClass('selected');
        // $('#dailyDriverRelation')[0].sumo.unSelectItem('No Joining Fee');
        $('#youragedd')[0].sumo.selectItem(0);
        //Annual Active
        $('.yourlocationdd .options li').removeClass('selected');
        $('.yourlocationdd .options li:nth-child(2)').addClass('selected');
        $('#yourlocationdd')[0].sumo.selectItem(1);
        // $('#dailyDriverRelation')[0].sumo.selectItem(2);
    }
    else if (!$(".benefits-link.NoJoiningFee").hasClass("active") && !$(".benefits-link.NoAnnualFee").hasClass("active")) {
        //Joining UnActive
        $('.youragedd .options li').removeClass('selected');
        $('.youragedd .options li:first').addClass('selected');
        // $('#dailyDriverRelation')[0].sumo.unSelectItem('No Joining Fee');
        $('#youragedd')[0].sumo.selectItem(0);
        //Annual UnActive
        $('.yourlocationdd .options li').removeClass('selected');
        $('.yourlocationdd .options li:first').addClass('selected');
        // $('#dailyDriverRelation')[0].sumo.unSelectItem('No Annual Fee');
        $('#yourlocationdd')[0].sumo.selectItem(0);
    }
    else if ($(".benefits-link.NoJoiningFee").hasClass("active") && !$(".benefits-link.NoAnnualFee").hasClass("active")) {
        //Joining Active
        $('.youragedd .options li').removeClass('selected');
        $('.youragedd .options li:nth-child(2)').addClass('selected');
        $('#youragedd')[0].sumo.selectItem(1);
        // $('#dailyDriverRelation')[0].sumo.selectItem(3);
        //Annual UnActive
        $('.yourlocationdd .options li').removeClass('selected');
        $('.yourlocationdd .options li:first').addClass('selected');
        // $('#dailyDriverRelation')[0].sumo.unSelectItem('No Annual Fee');
        $('#yourlocationdd')[0].sumo.selectItem(0);
    }

    FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits);
    $('#dailyDriverRelation').SumoSelect();

    $('#dailyDriverRelation').val(dailyDriverFilterCards);
    $('#dailyDriverRelation')[0].sumo.reload();
    joiningfee = $('#youragedd').val();
    annualfee = $('#yourlocationdd').val();
    ActiveTab = [];
    ActiveBenefits = [];

    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
});


$('#dailyDriverRelation').change(function () {
    const element = document.querySelector('#cardFinder');
    const offsetTop = element.offsetTop - 80;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    annualnotnull = $('#dailyDriverRelation').val();
    joiningnotnull = $('#youragedd').val();
    var selectedCard = $('#dailyDriverRelation').val();
    if (selectedCard == "No Joining Fee" && selectedCard == "No Annual Fee") {
        //Joining Fees Active
        $('.NoJoiningFee').addClass('active');
        $('#youragedd').val("Nil");
        $('#youragedd')[0].sumo.reload();
        $('#dailyDriverAmt').val("Nil");
        $('#dailyDriverAmt')[0].sumo.reload();
        //Annual Fees Active
        $('.NoAnnualFee').addClass('active');
        $('#yourlocationdd').val("Nil");
        $('#dailyDriverAmt1').val("Nil");
        $('#yourlocationdd')[0].sumo.reload();
        $('#dailyDriverAmt1')[0].sumo.reload();

    }
    else if (selectedCard == "No Joining Fee" && selectedCard.indexOf("No Annual Fee") === -1) {
        //Joining Fees Active
        $('.NoJoiningFee').addClass('active');
        $('#youragedd').val("Nil");
        $('#youragedd')[0].sumo.reload();
        $('#dailyDriverAmt').val("Nil");
        $('#dailyDriverAmt')[0].sumo.reload();
        //Annual Not Fees Active
        if (annualnotnull != null) {
            $('#yourlocationdd')[0].sumo.reload();
            $('#dailyDriverAmt1')[0].sumo.reload();
        }
        else {
            $('#yourlocationdd').val(null);
            $('#dailyDriverAmt1').val(null);
            $('#yourlocationdd')[0].sumo.reload();
            $('#dailyDriverAmt1')[0].sumo.reload();
        }
    }
    else if (selectedCard.indexOf("No Joining Fee") === -1 && selectedCard == "No Annual Fee") {
        //Joining Fees Not Active
        if (joiningnotnull != null) {
            $('#youragedd')[0].sumo.reload();
            $('#dailyDriverAmt')[0].sumo.reload();
        }
        else {
            $('#youragedd').val(null);
            $('#dailyDriverAmt').val(null);
            $('#youragedd')[0].sumo.reload();
            $('#dailyDriverAmt')[0].sumo.reload();
        }
        //Annual Fees  Active
        $('.NoAnnualFee').addClass('active');
        $('#yourlocationdd').val("Nil");
        $('#dailyDriverAmt1').val("Nil");
        $('#yourlocationdd')[0].sumo.reload();
        $('#dailyDriverAmt1')[0].sumo.reload();
    }
    else if (selectedCard.indexOf("No Joining Fee") === -1 && selectedCard.indexOf("No Annual Fee") === -1) {
        //Joining Not Fees Active
        if (joiningnotnull != null) {
            $('#youragedd')[0].sumo.reload();
            $('#dailyDriverAmt')[0].sumo.reload();
        }
        else {
            $('#youragedd').val(null);
            $('#dailyDriverAmt').val(null);
            $('#youragedd')[0].sumo.reload();
            $('#dailyDriverAmt')[0].sumo.reload();
        }
        //Annual Not Fees Active
        if (annualnotnull != null) {
            $('#yourlocationdd')[0].sumo.reload();
            $('#dailyDriverAmt1')[0].sumo.reload();
        }
        else {
            $('#yourlocationdd').val(null);
            $('#dailyDriverAmt1').val(null);
            $('#yourlocationdd')[0].sumo.reload();
            $('#dailyDriverAmt1')[0].sumo.reload();
        }
    }
    BenefitActive = [];
    dailyDriverFilterCards = [];
    $('.dailyDriverRelation .opt.selected').each(function () {
        BenefitActive.push($(this).find('label').text());
        dailyDriverFilterCards.push($(this).find('label').text());
    });
    $('.benefits-item .benefits-link').each(function () {
        $label = $(this).text().trim();
        if (BenefitActive.includes($label)) {
            $(this).addClass('active');
        }
        else {
            $(this).removeClass('active');
        }
    });
    joiningfee = $('#youragedd').val();
    annualfee = $('#yourlocationdd').val();
    ActiveTab = [];
    ActiveBenefits = [];
    FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits);
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
});

//Tab Functionality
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

    joiningfee = $('#youragedd').val();
    annualfee = $('#yourlocationdd').val();

    var $this = $(this);

    //FilterActive = e[0].title;
    FilterActive = $this[0].text.trim();
    if (activeCards.includes(FilterActive)) {
        activeCards = activeCards.filter(function (item) {
            return item !== FilterActive;
        });
    } else {
        activeCards.push(FilterActive);
    }
    $this.toggleClass("active");
    var t = $this.closest(".container, .section");
    var i = t.find(".filter-link.active").length > 0;
    t.find(".show-card-result").toggleClass("active", i);
    $('#changedCards').empty();

    ActiveTab = [];
    ActiveBenefits = [];
    FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits);
    //$('#dailyDriver1').SumoSelect();
    $('#dailyDriver1').val(activeCards);
    $('#dailyDriver1')[0].sumo.reload();
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
    setTimeout(function () {
        var carousel = $(".cards-filter");
        carousel.trigger('to.owl.carousel', [$(".cards-filter .owl-item a.active").parents(".owl-item").index(), 300]);
    }, 1000);
});

$('#dailyDriver1').change(function () {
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
    joiningfee = $('#youragedd').val();
    annualfee = $('#yourlocationdd').val();
    ActiveTab = [];
    ActiveBenefits = [];
    FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits);
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
});

function JoiningToDropDown() {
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
    joiningfee = $('#youragedd').val();
    annualfee = $('#yourlocationdd').val();
    if (annualfee == "resetAnnual") {
        annualfee = null;
    }
    if (joiningfee == "resetJoining") {
        //$('.youragedd .CaptionCont span').addClass("placeholder");
        //$('.dailyDriverAmt .CaptionCont span').addClass("placeholder");
        $('.youragedd .yourage span').text("Select your Joining Fee");
        // $('.youragedd .yourage span').addClass("placeholder")
        $('.NoJoiningFee').removeClass('active');
        $('#dailyDriverRelation').val();
        $('#dailyDriverRelation')[0].sumo.unSelectItem('No Joining Fee');
        joiningfee = null;
    }
    else if (joiningfee == "Nil") {
        $('.NoJoiningFee').addClass('active');
        $('#dailyDriverRelation').val($('.NoJoiningFee').text());
        // dailyDriverFilterCards.push($('.NoJoiningFee').text())
        $('#dailyDriverRelation')[0].sumo.reload();
    }
    else {
        $('.NoJoiningFee').removeClass('active');
        $('#dailyDriverRelation')[0].sumo.unSelectItem('No Joining Fee');
    }
    $('#dailyDriverAmt').val(joiningfee);
    $('#dailyDriverAmt')[0].sumo.reload();
    ActiveTab = [];
    ActiveBenefits = [];
    FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits);
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}

function AnnualToDropDown() {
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
    joiningfee = $('#youragedd').val();
    annualfee = $('#yourlocationdd').val();
    if (annualfee == "resetAnnual") {
        $('.yourlocationdd .yourlocation span').text("Select your Annual Fee");
        //$('.yourlocationdd .CaptionCont span').addClass("placeholder");
        //$('.dailyDriverAmt1 .CaptionCont span').addClass("placeholder");
        //$('.yourlocationdd .yourlocation span').addClass("placeholder")
        $('.NoAnnualFee').removeClass('active');
        $('#dailyDriverRelation').val();
        $('#dailyDriverRelation')[0].sumo.unSelectItem('No Annual Fee');
        annualfee = null;
    }
    if (annualfee == "Nil") {
        $('.NoAnnualFee').addClass('active');
        $('#dailyDriverRelation').val($('.NoAnnualFee').text());
        //dailyDriverFilterCards.push($('.NoAnnualFee').text())
        $('#dailyDriverRelation')[0].sumo.reload();
    }
    else {
        $('.NoAnnualfee').removeClass('active');
        $('#dailyDriverRelation')[0].sumo.unSelectItem('No Annual Fee');
    }
    $('#dailyDriverAmt1').val(annualfee);
    $('#dailyDriverAmt1')[0].sumo.reload();
    ActiveTab = [];
    ActiveBenefits = [];
    FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits);
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
}

$('#dailyDriverAmt').change(function () {
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop + 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    selectedVals = $('#dailyDriverAmt').val();
    if (selectedVals == "resetJoining") {
        $('.dailyDriverAmt .CaptionCont span').text("Select your Joining Fee");
        // $('.youragedd .CaptionCont span').addClass("placeholder");
        //$('.dailyDriverAmt .CaptionCont span').addClass("placeholder");
        // $('.dailyDriverAmt .CaptionCont span').addClass("placeholder")
        $('.NoJoiningFee').removeClass('active');
        $('#dailyDriverRelation').val();
        $('#dailyDriverRelation')[0].sumo.unSelectItem('No Joining Fee');
        selectedVals = null;
    }
    else if (selectedVals == "Nil") {
        $('.NoJoiningFee').addClass('active');
        $('#dailyDriverRelation').val($('.NoJoiningFee').text());
        dailyDriverFilterCards.push($('.NoJoiningFee').text());
        $('#dailyDriverRelation')[0].sumo.reload();
    }
    else {
        $('.NoJoiningFee').removeClass('active');
        $('#dailyDriverRelation')[0].sumo.unSelectItem('No Joining Fee');
    }
    $('#youragedd').val(selectedVals);
    $('#youragedd')[0].sumo.reload();
    joiningfee = $('#youragedd').val();
    annualfee = $('#yourlocationdd').val();
    ActiveTab = [];
    ActiveBenefits = [];
    FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits);
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
});

$('#dailyDriverAmt1').change(function () {
    const element = document.querySelector('.card-tab-wrap');
    const offsetTop = element.offsetTop + 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    selectedVals = $('#dailyDriverAmt1').val();
    if (selectedVals == "resetAnnual") {
        $('.dailyDriverAmt1 .CaptionCont span').text("Select your Annual Fee");
        // $('.yourlocationdd .CaptionCont span').addClass("placeholder");
        // $('.dailyDriverAmt1 .CaptionCont span').addClass("placeholder");
        //$('.dailyDriverAmt1 .CaptionCont span').addClass("placeholder")
        $('.NoAnnualFee').removeClass('active');
        $('#dailyDriverRelation').val();
        $('#dailyDriverRelation')[0].sumo.unSelectItem('No Annual Fee');
        selectedVals = null;
    }
    else if ($(this).val() == "Nil") {
        $('.NoAnnualFee').addClass('active');
        $('#dailyDriverRelation').val($('.NoAnnualFee').text());
        dailyDriverFilterCards.push($('.NoAnnualFee').text());
        $('#dailyDriverRelation')[0].sumo.reload();
    }
    else {
        $('.NoAnnualFee').removeClass('active');
        $('#dailyDriverRelation')[0].sumo.unSelectItem('No Annual Fee');
    }
    $('#yourlocationdd').val(selectedVals);
    $('#yourlocationdd')[0].sumo.reload();
    joiningfee = $('#youragedd').val();
    annualfee = $('#yourlocationdd').val();
    ActiveTab = [];
    ActiveBenefits = [];
    FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits);
    sumoselectColor();
    setTimeout((function () {
        sumoselectColor();
    }
    ), 50);
});

$("#allCards .line-tabs_card li a").click(function () {
    if ($(this).data('target') == "featuredCards") {
        BindBestSellingCards();
        BindFeatureCards();
        $("#featuredCards1").addClass("active");
    }
});

$(".sticky-card-wrap .clear, #refresh, .btn.btn-secondary.mob-btn").click(function () {
    joiningfee = $('#youragedd').val();
    annualfee = $('#yourlocationdd').val();
    ActiveTab = [];
    ActiveBenefits = [];
    const element = document.querySelector('.cards-for-you');
    const offsetTop = element.offsetTop - 100;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits);
    BenefitActive = [];
    dailyDriverFilterCards = [];
    FilterActive = [];
    activeCards = [];

    $(".filter-benefits .benefits-link").removeClass("active");
    $(".filter-item .filter-link").removeClass("active");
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
    //$('.youragedd .CaptionCont span').addClass("placeholder");
    //$('.dailyDriverAmt .CaptionCont span').addClass("placeholder");
    //$('.yourlocationdd .CaptionCont span').addClass("placeholder");
    //$('.dailyDriverAmt1 .CaptionCont span').addClass("placeholder");
});

function BindBestSellingCards() {
    for (var j = 0; j < jsonData.length; j++) {
        item = jsonData[j];
        if (item.BestSeller == true) {
            BestSellingCards.push(item);
        }
    }
}

function BindFeatureCards() {
    let Append_HTML = "";
    const items = BestSellingCards.slice(0, 6); // Get the first 6 items
    for (let j = 0; j < items.length; j++) {
        let item = items[j];
        if (item && item.BestSeller === true) {
            const splitUseCards = item.UseCards.split(", ");
            Append_HTML += '<div data-aos-offset="0" data-aos-duration="600" data-aos-delay="400" class="w-full px-4 card-col md:w-1/2 lg:w-1/3 card-wrapper"><div class="compare-card business-compare-card"><div class="top-content">';
            Append_HTML += '<div class="premiumCard bgs-cover bottom-line colored"><span class="card-icon icon-crown"> </span><span class="card-text">Best Seller</span></div>';
            Append_HTML += '<div class="category-list-wrap"><ul class="category-list">';
            for (let i = 0; i < splitUseCards.length; i++) {
                Append_HTML += ' <li class="item"><a href="category.html" title="' + splitUseCards[i] + '" class="category-link">' + splitUseCards[i] + '</a></li>';
            }
            Append_HTML += '</ul>';
            //Append_HTML += ' <h3 class="category-title">' + item.Title.split("Credit Card")[0] + ' <span>Credit Card</span></h3>';
            Append_HTML += '<h3 class="category-title">' + item.Title + '</h3>';
            Append_HTML += ' <div class="compare-chk-wrap"><span class="compare-text">Compare</span><div class="checkboxes-container">';
            Append_HTML += '<label for="featuredcard' + j + '" class="option">';
            Append_HTML += '<input type="checkbox" name="compareCardCheckboxCat" id="featuredcard' + j + '" aria-label="' + item.Title + '"><span class="checkbox checkbox1"></span> </label> </div> </div> </div>';
            Append_HTML += '<a href="#" rel="nofollow" title="' + item.Title + '" class="card-img-wrap"><picture>';


            if (item.CardImage && Array.isArray(item.CardImage) && item.CardImage.length > 0 && item.CardImage[0].Url) {
                Append_HTML += '<source data-srcset="' + item.CardImage[0].Url + '" type="image/webp">';
                Append_HTML += '<img src="' + item.CardImage[0].Url + '" data-src="' + item.CardImage[0].Url + '" alt="' + item.Title + '" width="284" height="158" class="lazy" loading="lazy">';
            }
            else {
                /*Append_HTML += '<img src="' + '" data-src="' + '" alt="NEO Credit Card" width="284" height="158" class="lazy" loading="lazy">';*/
                Append_HTML += '<img src="" data-src="" alt="NEO Credit Card" width="284" height="158" class="lazy" loading="lazy">';
            }
            Append_HTML += '</picture></a></div>';
            Append_HTML += '<div class="bottom-content">' + item.Content + '<div class="fee-wrap">';

            Append_HTML += '<div class="joining-fee"><span class="fee-text">Joining Fee: </span><span class="price">' + (item.JoiningFeeAmount !== "NIL" ? '₹' + item.JoiningFeeAmount : "Nil") + '</span></div>';

            Append_HTML += '<div class="annual-fee"><span class="fee-text">Annual Fee:</span><span class="price">' + (item.AnnualFeeAmount !== "NIL" ? '₹' + item.AnnualFeeAmount : "Nil") + '</span></div></div>';

            Append_HTML += '<span class="small-note">' + item.Description + '</span>';
            Append_HTML += '<div class="card-btn-wrap">';
            if (item.KnowMore !== "") {
                Append_HTML += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm" aria-label="User clicks on know more of ' + item.Title + '" data-event="cc_page_click" data-eventcategory="cc page" data-eventaction="know more" data-eventlabel="' + item.Title + '" onclick="gotoLink(this);">Know More</a>';
            } else {
                Append_HTML += '<a title="Know more about credit cards" class="btn btn-secondary btn-sm" aria-label="User clicks on know more of ' + item.Title + '" data-event="cc_page_click" data-eventcategory="cc page" data-eventaction="know more" data-eventlabel="' + item.Title + '" onclick="gotoLink(this);">Know More</a>';
            }
            if (item.ApplyNow !== "") {
                Append_HTML += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm" aria-label="User clicks on apply now of ' + item.Title + '" data-event="cc_page_click" data-eventcategory="cc page" data-eventaction="apply now" data-eventlabel="' + item.Title + '" onclick="gotoLink(this);">Apply Now</a></div></div></div></div>';
            } else {
                Append_HTML += '<a title="Apply now for credit card" class="btn btn-primary btn-sm" aria-label="User clicks on apply now of ' + item.Title + '" data-event="cc_page_click" data-eventcategory="cc page" data-eventaction="apply now" data-eventlabel="' + item.Title + '" onclick="gotoLink(this);">Apply Now</a></div></div></div></div>';
            }
            //if (item.KnowMore != "") {
            //    Append_HTML += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"' + 'aria-label="User clicks on know more of ' + item.Title + '"' + 'data-event="cc_page_click" data-eventcategory="cc page" ' + 'data-eventaction="know more" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);"> Know More</a>';
            //}
            //else {
            //    Append_HTML += '<a title="Know more about credit cards" class="btn btn-secondary btn-sm"' + 'aria-label="User clicks on know more of ' + item.Title + '"' + 'data-event="cc_page_click" data-eventcategory="cc page" ' + 'data-eventaction="know more" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);"> Know More</a>';
            //}
            //if (item.ApplyNow != "") {
            //    Append_HTML += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm"' + 'aria-label="User clicks on apply now of ' + item.Title + '" ' + 'data-event="cc_page_click" data-eventcategory="cc page" ' + 'data-eventaction="apply now" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">Apply Now</a></div></div></div></div>';
            //}
            //else {
            //    Append_HTML += '<a title="Apply now for credit card" class="btn btn-primary btn-sm"' + 'aria-label="User clicks on apply now of ' + item.Title + '" ' + 'data-event="cc_page_click" data-eventcategory="cc page" ' + 'data-eventaction="apply now" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">Apply Now</a></div></div></div></div>';
            //}
        }
    }
    $('.BindFeatureCards').empty().append(Append_HTML);

}
function CreateCard() {
    $('#changedCards').empty();
    Append_HTML = "";
    if (filteredData.length == 0) {
        Append_HTML += '<section class=no-matches-found><div class=container><div class=content-wrapp><div class="flex img-wrapp justify-center"><img alt="No Matched Found"class=lazy data-src=/images/default-source/faq/no-matches-found.png height=72 loading=lazy src=/images/default-source/faq/no-matches-found.png title="No Matched Found"width=72></div><div class="content text-center"><h2 class=content-heading>No Results Found.</h2><p class=content-desc>We couldn’t find what you were looking for. Try adjusting your search.</div></div></div></section>';
    }
    filteredData = $(filteredData).toArray().sort(function (a, b) {
        const idA = a.Sequence ? parseInt(a.Sequence, 10) : Number.MAX_SAFE_INTEGER;
        const idB = b.Sequence ? parseInt(b.Sequence, 10) : Number.MAX_SAFE_INTEGER;

        return idA - idB; // Numeric comparison
    });
    for (var j = 0; j < filteredData.length; j++) {
        item = filteredData[j];
        splitUseCards = item.UseCards.split(", ");
        Append_HTML += '<div class="w-full px-4 card-col md:w-1/2 lg:w-1/3 card-wrapper"><div class="compare-card business-compare-card"><div class="top-content ">';
        if (item.BestSeller == true) {
            Append_HTML += '<div class="premiumCard bgs-cover bottom-line colored"><span class="card-icon icon-crown"> </span><span class="card-text">Best Seller</span></div>';
        }
        else {
            Append_HTML += '<div class="premiumCard"></div>';
        }
        Append_HTML += '<div class="category-list-wrap"><ul class="category-list">';

        for (var i = 0; i < splitUseCards.length; i++) {
            Append_HTML += ' <li class="item"><a href="category.html" title="' + splitUseCards[i] + '" class="category-link">' + splitUseCards[i] + '</a></li>';
        }
        Append_HTML += '</ul>';
        Append_HTML += ' <h3 class="category-title">' + item.Title.split("Credit Card")[0] + ' <span>Credit Card</span></h3>';
        Append_HTML += ' <div class="compare-chk-wrap"><span class="compare-text">Compare</span><div class="checkboxes-container">';
        Append_HTML += '<label for="card' + j + '" class="option">';
        Append_HTML += '<input type="checkbox" name="compareCardCheckboxCat" id="card' + j + '" aria-label="' + item.Title + '"><span class="checkbox checkbox1"></span> </label> </div> </div> </div>';
        Append_HTML += '<a href="#" rel="nofollow" title="' + item.Title + '" class="card-img-wrap">';
        Append_HTML += '<picture>';


        if (item.CardImage && Array.isArray(item.CardImage) && item.CardImage.length > 0 && item.CardImage[0].Url) {
            Append_HTML += '<source data-srcset="' + item.CardImage[0].Url + '" type="image/webp">';
            Append_HTML += '<img src="' + item.CardImage[0].Url + '" data-src="' + item.CardImage[0].Url + '" alt="' + item.Title + '" width="284" height="158" class="lazy" loading="lazy">';
        }

        else {
            Append_HTML += '<img src="' + '" data-src="' + '" alt="NEO Credit Card" width="284" height="158" class="lazy" loading="lazy">';

        }
        Append_HTML += '</picture>';
        Append_HTML += '</a></div>';
        Append_HTML += '<div class="bottom-content">' + item.Content + '<div class="fee-wrap">';


        Append_HTML += '<div class="joining-fee"><span class="fee-text">Joining Fee: </span><span class="price">' + (item.JoiningFeeAmount != "NIL" ? '₹' + item.JoiningFeeAmount : "Nil") + '</span></div>';

        Append_HTML += '<div class="annual-fee"><span class="fee-text">Annual Fee:</span><span class="price">' + (item.AnnualFeeAmount != "NIL" ? '₹' + item.AnnualFeeAmount : "Nil") + '</span></div></div>';

        Append_HTML += '<span class="small-note">' + item.Description + '</span>';
        Append_HTML += '<div class="card-btn-wrap">';
        if (item.KnowMore != "" && item.ApplyNow != "") {
            Append_HTML += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-secondary btn-sm"' + 'aria-label="User clicks on know more of ' + item.Title + '"' + 'data-event="cc_page_click" data-eventcategory="cc page" ' + 'data-eventaction="know more" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);"> Know More</a>';
            Append_HTML += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm"' + 'aria-label="User clicks on apply now of ' + item.Title + '"' + 'data-event="cc_page_click" data-eventcategory="cc page" ' + 'data-eventaction="apply now" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">Apply Now</a>';
        }
        else if (item.KnowMore != "" && item.ApplyNow == "") {
            Append_HTML += '<a href="' + JSON.parse(item.KnowMore)[0].href + '" title="Know more about credit cards" class="btn btn-primary btn-sm SingleButton"' + 'aria-label="User clicks on know more of ' + item.Title + ' Credit Card" ' + 'data-event="cc_page_click" data-eventcategory="cc page" ' + 'data-eventaction="know more" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);"> Know More</a>';

        }
        else if (item.KnowMore == "" && item.ApplyNow != "") {
            Append_HTML += '<a href="' + JSON.parse(item.ApplyNow)[0].href + '" title="Apply now for credit card" class="btn btn-primary btn-sm SingleButton"' + 'aria-label="User clicks on apply now of ' + item.Title + ' Credit Card" ' + 'data-event="cc_page_click" data-eventcategory="cc page" ' + 'data-eventaction="apply now" data-eventlabel="' + item.Title + '" ' + 'onclick="gotoLink(this);">Apply Now</a>';
        }
        else {
            Append_HTML += '';
        }
        Append_HTML += '</div></div></div></div>';
    }
    $('#changedCards').empty();
    $('#changedCards').empty().append(Append_HTML);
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

function FilterAllCards(ActiveTab, joiningfee, annualfee, ActiveBenefits) {
    $('.filter-item a.active').each(function () {
        ActiveTab.push($(this).text().trim());
    });
    $('.filter-benefits .benefits-link.active').each(function () {
        ActiveBenefits.push($(this).text().trim());
    });
    ActiveTab.sort();
    ActiveBenefits.sort();
    if (joiningfee == "resetJoining") {
        joiningfee = null;
    }
    if (annualfee == "resetAnnual") {
        annualfee = null;
    }
    if (!(joiningfee == null && joiningfee == "" && joiningfee == undefined)) {
        NewJoiningFee = joiningfee;
    }
    if (!(annualfee == null && annualfee == "" && annualfee == undefined)) {
        NewAnnualFee = annualfee;
    }

    if (ActiveTab.length < 1 && ActiveBenefits.length < 1) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            if (NewJoiningFee == null && NewAnnualFee == null) {
                filteredData.push(item);
            }
            else if (NewJoiningFee == item.JoiningFees && NewAnnualFee == null) {
                filteredData.push(item);
            }
            else if (NewJoiningFee == null && NewAnnualFee == item.AnnualFees) {
                filteredData.push(item);
            }
            else if (NewJoiningFee == item.JoiningFees && NewAnnualFee == item.AnnualFees) {
                filteredData.push(item);
            }
        }
    }

    // Only Cards
    else if (ActiveTab.length >= 1 && ActiveBenefits.length < 1 && NewJoiningFee == null && NewAnnualFee == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.UseCards.split(", ");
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
    else if (ActiveTab.length < 1 && ActiveBenefits.length >= 1 && NewJoiningFee == null && NewAnnualFee == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.Filters.split(", ");
            splitBenefits.sort();
            for (let i = 0; i < ActiveBenefits.length; i++) {
                for (let k = 0; k < splitBenefits.length; k++) {
                    if (ActiveBenefits[i] == splitBenefits[k]) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Cards + Joining Fees
    else if (ActiveTab.length >= 1 && ActiveBenefits.length < 1 && NewJoiningFee != null && NewAnnualFee == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.UseCards.split(", ");
            splitUseCards.sort();
            for (let i = 0; i < ActiveTab.length; i++) {
                for (let k = 0; k < splitUseCards.length; k++) {
                    if (ActiveTab[i] == splitUseCards[k] && NewJoiningFee == item.JoiningFees) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Benefits + Joining Fees
    else if (ActiveTab.length < 1 && ActiveBenefits.length >= 1 && NewJoiningFee != null && NewAnnualFee == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.Filters.split(", ");
            splitBenefits.sort();
            for (let i = 0; i < ActiveBenefits.length; i++) {
                for (let k = 0; k < splitBenefits.length; k++) {
                    if (ActiveBenefits[i] == splitBenefits[k] && NewJoiningFee == item.JoiningFees) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Cards + Annual Fees
    else if (ActiveTab.length >= 1 && ActiveBenefits.length < 1 && NewJoiningFee == null && NewAnnualFee != null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.UseCards.split(", ");
            splitUseCards.sort();
            for (let i = 0; i < ActiveTab.length; i++) {
                for (let k = 0; k < splitUseCards.length; k++) {
                    if (ActiveTab[i] == splitUseCards[k] && NewAnnualFee == item.AnnualFees) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Benefits + Annual Fees
    else if (ActiveTab.length < 1 && ActiveBenefits.length >= 1 && NewJoiningFee == null && NewAnnualFee != null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.Filters.split(", ");
            splitBenefits.sort();
            for (let i = 0; i < ActiveBenefits.length; i++) {
                for (let k = 0; k < splitBenefits.length; k++) {
                    if (ActiveBenefits[i] == splitBenefits[k] && NewAnnualFee == item.AnnualFees) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Benefits + Cards
    else if (ActiveTab.length >= 1 && ActiveBenefits.length >= 1 && NewJoiningFee == null && NewAnnualFee == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.Filters.split(", ");
            splitBenefits.sort();
            splitUseCards = item.UseCards.split(", ");
            splitUseCards.sort();
            for (let i = 0; i < ActiveBenefits.length; i++) {
                for (let k = 0; k < ActiveTab.length; k++) {
                    if (item.Filters.includes(ActiveBenefits[i]) && item.UseCards.includes(ActiveTab[k])) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Cards + Annual Fees + Joining Fees
    else if (ActiveTab.length >= 1 && ActiveBenefits.length < 1 && NewJoiningFee != null && NewAnnualFee != null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitUseCards = item.UseCards.split(", ");
            splitUseCards.sort();
            for (let i = 0; i < ActiveTab.length; i++) {
                for (let k = 0; k < splitUseCards.length; k++) {
                    if (ActiveTab[i] == splitUseCards[k] && NewAnnualFee == item.AnnualFees && NewJoiningFee == item.JoiningFees) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Benefits + Annual Fees + Joining Fees
    else if (ActiveTab.length < 1 && ActiveBenefits.length >= 1 && NewJoiningFee != null && NewAnnualFee != null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.Filters.split(", ");
            splitBenefits.sort();
            for (let i = 0; i < ActiveBenefits.length; i++) {
                for (let k = 0; k < splitBenefits.length; k++) {
                    if (ActiveBenefits[i] == splitBenefits[k] && NewAnnualFee == item.AnnualFees && NewJoiningFee == item.JoiningFees) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Benefits + Cards + Joining Fees
    else if (ActiveTab.length >= 1 && ActiveBenefits.length >= 1 && NewJoiningFee != null && NewAnnualFee == null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.Filters.split(", ");
            splitBenefits.sort();
            for (let i = 0; i < ActiveBenefits.length; i++) {
                for (let k = 0; k < ActiveTab.length; k++) {
                    if (item.Filters.includes(ActiveBenefits[i]) && item.UseCards.includes(ActiveTab[k]) && NewJoiningFee == item.JoiningFees) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // Benefits + Cards + Annual Fees
    else if (ActiveTab.length >= 1 && ActiveBenefits.length >= 1 && NewJoiningFee == null && NewAnnualFee != null) {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.Filters.split(", ");
            splitBenefits.sort();
            for (let i = 0; i < ActiveBenefits.length; i++) {
                for (let k = 0; k < ActiveTab.length; k++) {
                    if (item.Filters.includes(ActiveBenefits[i]) && item.UseCards.includes(ActiveTab[k]) && NewAnnualFee == item.AnnualFees) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    // All 4
    else if (ActiveTab.length >= 1 && ActiveBenefits.length >= 1 && NewJoiningFee != null && NewAnnualFee != null) {
        filteredData = [];
        for (var j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.Filters.split(", ");
            splitBenefits.sort();
            for (var i = 0; i < ActiveBenefits.length; i++) {
                for (var k = 0; k < ActiveTab.length; k++) {
                    if (item.Filters.includes(ActiveBenefits[i]) && item.UseCards.includes(ActiveTab[k]) && NewAnnualFee == item.AnnualFees && NewJoiningFee == item.JoiningFees) {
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

// Advisor Journey Start
function getSelectedValues() {
    const selectedValues = [];
    const categoryMap = {
        "Shopping": "Shop",
        "Dining": "Dine",
        "Travel": "Travel",
        "Entertainment": "Movie",
        "Fuel": "Fuel"
    };
    $("#que1 .options .checkbox-label.selected").each(function () {
        const label = $(this).text().trim();
        const mappedValue = categoryMap[label] || label;
        selectedValues.push(mappedValue);
    });
    return [...new Set(selectedValues)];
}
function getSelectedValuesForQue4() {
    const selectedSuperpowers = [];
    const filterMap = {
        "Metal Card": ["Metal Card"],
        "Free welcome vouchers": ["Free Welcome Vouchers"],
        "Extra Lounge Access": ["Lounge Access"],
        "No Annual Fee": ["No Annual Fee"],
        "0 Joining fees": ["No Joining Fee"]
    };
    $("#que4 .options .checkbox-label.selected").each(function () {
        const label = $(this).text().trim();
        const mapped = filterMap[label];
        if (mapped) {
            selectedSuperpowers.push(mapped);
        }
    });
    return [...new Set(selectedSuperpowers)];
}
function updateDynamicHeading() {
    const vibeTextMap = {
        "Shop": "shopaholic",
        "Dine": "diner",
        "Travel": "traveller",
        "Movie": "movie buff",
        "Fuel": "roadie"
    };
    const selectedVibes = getSelectedValues();

    // Use only the first selected vibe for the heading (you can customize if needed)
    const primaryVibe = selectedVibes[0];
    const vibeLabel = vibeTextMap[primaryVibe] || "awesome person";
    $("h2.SelectedText").each(function () {
        $(this).text(`Yay! Looks like you're a ${vibeLabel}`);
    });
}

$("#nextBtn").on("click", function () {
    const btnText = $(this).text().trim().toLowerCase();
    const selectedSpendingVibes = getSelectedValues();
    const selectedSuperpowers = getSelectedValuesForQue4();
    ActiveTab = selectedSpendingVibes;
    ActiveBenefits = selectedSuperpowers;
    updateDynamicHeading();
    if (btnText === "suggest card") {
        FilterCardsWithoutFees(ActiveTab, ActiveBenefits);
        setTimeout(() => {
            const resultSection = document.querySelector("#advisorCardSlider");
            if (resultSection) resultSection.scrollIntoView({ behavior: "smooth" });
        }, 500);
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
    const $countText = $('.cardCountText');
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
            "Shop": "Shopholic",
            "Dine": "Diner",
            "Travel": "traveller",
            "Movie": "movie buff",
            "Fuel": "Fueling"
        };
        const selectedVibes = getSelectedValues();
        const vibeDescriptions = selectedVibes.map(vibe => vibeTextMap[vibe] || vibe.toLowerCase());
        const vibeText = vibeDescriptions.join(", ");
        $countText.text(`We have found ${filteredData.length} card${filteredData.length > 1 ? 's' : ''} which match${filteredData.length > 1 ? '' : 'es'} your ${vibeText} vibe${filteredData.length > 1 ? 's' : ''}!`);
    }
    filteredData.forEach((item, j) => {
        // Categories
        const categories = (item.UseCards || '').split(", ").map(cat =>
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
            <div class="compare-card business-compare-card">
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
                        <div class="joining-fee"><span class="fee-text">Joining Fee: </span><span class="price">${item.JoiningFeeAmount !== "NIL" ? '₹' + item.JoiningFeeAmount : 'Nil'}</span></div>
                        <div class="annual-fee"><span class="fee-text">Annual Fee:</span><span class="price">${item.AnnualFeeAmount !== "NIL" ? '₹' + item.AnnualFeeAmount : 'Nil'}</span></div>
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
function FilterCardsWithoutFees(ActiveTab, ActiveBenefits) {
    var NilAnnualFees;
    filteredData = [];
    if ($("label[for='superpower_NoAnnualFees']").hasClass("selected")) {
        NilAnnualFees = "Nil";
    }

    // Benefits + Cards
    if (ActiveTab.length >= 1 && ActiveBenefits.length >= 1 && NilAnnualFees != "Nil") {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.Filters.split(", ");
            splitBenefits.sort();
            splitUseCards = item.UseCards.split(", ");
            splitUseCards.sort();
            for (let i = 0; i < ActiveBenefits.length; i++) {
                for (let k = 0; k < ActiveTab.length; k++) {
                    if (item.Filters.includes(ActiveBenefits[i]) && item.UseCards.includes(ActiveTab[k])) {
                        filteredData.push(item);
                    }
                }
            }
        }
    }

    //Cards + Benefits + No Annual Fee
    else if (ActiveTab.length >= 1 && ActiveBenefits.length >= 1 && NilAnnualFees == "Nil") {
        filteredData = [];
        for (let j = 0; j < jsonData.length; j++) {
            item = jsonData[j];
            splitBenefits = item.Filters.split(", ");
            splitBenefits.sort();
            splitUseCards = item.UseCards.split(", ");
            splitUseCards.sort();
            for (let i = 0; i < ActiveBenefits.length; i++) {
                for (let k = 0; k < ActiveTab.length; k++) {
                    if (item.Filters.includes(ActiveBenefits[i]) && item.UseCards.includes(ActiveTab[k]) && item.AnnualFees == "Nil") {
                        filteredData.push(item);
                    }
                }
            }
        }
    }
    filteredData = [...new Set(filteredData)];
    renderAdvisorCards(filteredData);
}
// Advisor Journey End


