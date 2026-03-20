var UlCount;
var newheight = ''
var categoryname = "";
var newcategoryname = "";
var addhtml



$(document).ready(function () {

    ActiveCategory();
    ActiveSubCategory();
    AdjustHeight();
    NoOfCards();
    $('.sliderbadgewrap').css({ 'display': 'flex', 'justify-content': 'center' });

    //load more
    $("#load-more").click(function () {
        heightValue = $("#galleryResult").height();
        newheightValue = heightValue + 58;
        $(".bitstoriesGallary").css({ height: newheightValue, overflow: "hidden" })
        $(this).hide();
    })

    $(document).on('click', '.close-button, .modal-box', function () {
        const videopop = $('.show-modal .youtube_video');
        videopop.attr('src', videopop.attr('src'));
        $('.modal-box').removeClass('show-modal');
        $('.blurred-overlay').css('display', 'none');
    });
});

var ActiveCat = $('.breadcrumSect .breadcrumList li:nth-child(3)').text();
ActiveCat = ActiveCat.replace(/\n/g, '').replace(/\t/g, '');
if (ActiveCat =="Quiz" || ActiveCat =="Short Reads" || ActiveCat =="Videos" )
{
    var ActiveCat = $(".breadcrumList li:eq(2) span").text();
    ActiveSubCategory();
    //var dataTabValue = $('[data-tab="' + parentId + '"]').data('tab');   
    console.log();
}


var checkcategory
var checkSubcategory
var parentId 
var ActiveCatSpace
var ActiveSubCatSpace
function ActiveCategory(){
    $('.tab_slider .item a').each(function() {
        
        checkcategory = $(this).text().replace(/\s+/g, ' ').trim(); 
        ActiveCatSpace = checkcategory + " "
        if (ActiveCat == checkcategory || ActiveCat == ActiveCatSpace ){
            $(this).addClass("active");
            return false;

        }
    
    });
    
}
function ActiveSubCategory(){
    $('.sliderbadgewrap .badge_cont a').each(function() {
        
        checkSubcategory = $(this).text().replace(/\s+/g, ' ').trim(); 
        ActiveSubCatSpace = checkSubcategory+" "


        if (ActiveCat == checkSubcategory || ActiveCat == ActiveSubCatSpace  ){
            $(this).addClass("active");
            $(this).parent().addClass('active');
            parentId = $(this).parent().attr('id');
            return false;

        }
    
    });

    $('.tab_slider .item a').each(function() {
        
        checkcategory = ($(this).text()); 

        if (checkcategory == parentId ){
            $(this).addClass("active");
            return false;

        }
    
    });
    
}

//load-more functionality

function AdjustHeight() {
    UlCount = ''
    UlCount = $('#galleryResult li').length;
    const $bitstoriesGallary = $(".bitstoriesGallary");
    const $loadMore = $("#load-more");
    const filter = $('#filters .is-checked').data('filter');
    if (winWidth > "767") {

        if (filter == '*' || filter == '.video' || filter == '.quiz' || filter == '.shortreads') {
            if (UlCount <= 3) {
                $bitstoriesGallary.css({ height: "320px", overflow: "hidden" });
                $loadMore.hide();
            } else if (UlCount == 6) {
                $bitstoriesGallary.css({ height: "585px", overflow: "hidden" })
                $loadMore.hide();
            } else if (UlCount > 6) {
                $bitstoriesGallary.css({ height: "585px", overflow: "hidden" });
                $loadMore.show();
            } else if (UlCount > 3 && UlCount < 6) {
                $bitstoriesGallary.css({ height: "320px", overflow: "hidden" });
                $loadMore.show();
            }
        }
    }
    else {
        if (filter == '*' || filter == '.video' || filter == '.quiz' || filter == '.shortreads') {
            if (UlCount <= 2) {
                $bitstoriesGallary.css({ height: "412px", overflow: "hidden" });
                $loadMore.hide();
            } else if (UlCount == 4) {
                $bitstoriesGallary.css({ height: "412px", overflow: "hidden" })
                $loadMore.hide();
            } else if (UlCount > 4) {
                $bitstoriesGallary.css({ height: "600px", overflow: "hidden" });
                $loadMore.show();
            } else if (UlCount > 2 && UlCount < 4) {
                $bitstoriesGallary.css({ height: "412px", overflow: "hidden" });
                $loadMore.show();
            }
        }
    }
}


function NoOfCards() {
    if ($('.badge.active').text() != '' && $('.badge.active').text() != undefined && $('.badge.active').text() != null) {
        categoryname = "";
        categoryname = $('.badge.active').text();
        newcategoryname = $('.tablink.active').text();
    }
    else {
        categoryname = "";
        newcategoryname = $('.badge.active').text();
        categoryname = $('.tablink.active').text();
    }

    addhtml = "";
                if ($('#filters .is-checked').data('filter') == '.shortreads') {

                    $(".allloadmore").hide();

                    if (categoryname == "Business Loan" || newcategoryname == "Loans") {
                        addhtml += '<a href="/progress-with-us/money-matters/borrow" id="newload-more" class="btn btn-primary viewall">Load More</a>'
                    }
                    else if (newcategoryname == "Investments" || newcategoryname == "Savings") {
                        addhtml += '<a href="/progress-with-us/money-matters/save-invest" id="newload-more" class="btn btn-primary viewall">Load More</a>'
                    }
                    else if (newcategoryname == "Cards" || categoryname == "Credit Score & Behaviour") {
                        addhtml += '<a href="/progress-with-us/managing-credit" id="newload-more" class="btn btn-primary viewall">Load More</a>'
                    }
                    else if (newcategoryname == "Protection") {
                        addhtml += '<a href="/progress-with-us/money-matters/insure" id="newload-more" class="btn btn-primary viewall">Load More</a>'
                    }
                    else if (categoryname == "Current Account" || categoryname == "Non Resident Services" || categoryname == "Macroeconomics") {
                        addhtml += '<a href="/progress-with-us/other" id="newload-more" class="btn btn-primary viewall">Load More</a>'
                    }
                    else if (categoryname == "Safe Banking" || categoryname == "Digital Banking" || newcategoryname == "Payments") {
                        addhtml += '<a href="/progress-with-us/digital-banking" id="newload-more" class="btn btn-primary viewall">Load More</a>'
                    }
                    else if (categoryname == "Taxation") {
                        addhtml += '<a href="/progress-with-us/tax-planning" id="newload-more" class="btn btn-primary viewall">Load More</a>'
                    }
                }
                $(".newloadmore").empty();
                $(".newloadmore").append(addhtml)
}



function openPopup(e) {
    var listItem = e.getAttribute('data-id');
    $('#' + listItem).addClass('show-modal');
    $('#' + listItem).siblings('.blurred-overlay').css('display', 'block');
    
}
