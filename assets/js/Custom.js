var width = $(window).width();


var intialCard;
var incrementAmount = 3;  // The number of cards to show when clicking "View More"

// Function to get the initial card count based on screen width
function getInitialCardCount() {
    if (window.innerWidth <= 768) {
        intialCard = 3;
        return intialCard;
    } else {
        intialCard = 6;
        return intialCard;
    }
}

$(document).ready(function () {
    expertCorners();
    $('.nav-primary .nav-item').find(".nav-link").removeClass("active");
    $('.navigationmenu .mainLevelItem').removeClass("active");
    intialCard = getInitialCardCount();

    // Hide all cards initially
    $('#feature-benefits .cards-wrapper .basic-card').hide();

    // Show the initial number of cards based on the screen width
    $('#feature-benefits .cards-wrapper .basic-card').slice(0, intialCard).show();

    // If there are fewer cards than the initial number, hide the "View More" button
    if ($('#feature-benefits .cards-wrapper .basic-card').length <= intialCard) {
        $('#feature-benefits .btn-wrap.flex.justify-center a').hide();
    }

    // Hide all cards initially
    $('#eligibility .cards-wrapper .basic-card').hide();

    // Show the initial number of cards based on the screen width
    $('#eligibility .cards-wrapper .basic-card').slice(0, intialCard).show();

    // If there are fewer cards than the initial number, hide the "View More" button
    if ($('#eligibility .cards-wrapper .basic-card').length <= intialCard) {
        $('#eligibility .btn-wrap.flex.justify-center a').hide();
    }



    $('#types .cards-wrapper .basic-card').hide();

    // Show the initial number of cards based on the screen width
    $('#types .cards-wrapper .basic-card').slice(0, intialCard).show();

    // If there are fewer cards than the initial number, hide the "View More" button
    if ($('#types .cards-wrapper .basic-card').length <= intialCard) {
        $('#types .btn-wrap.flex.justify-center a').hide();
    }

    $('#faq-question .accord-list .accord-item').hide();
    $('#implinks .cards-wrapper .basic-card').hide();
    $('#homeLoanBudget .cards-wrapper .basic-card').hide();
    $('.download-forms .cards-wrapper .basic-card').hide();
    $('.balance-transfer .justify-center .basic-card').hide();
    $('.terms_condition .accord-list .accord-item').hide();
    $('.your-deposits-your-way .cards-wrapper .your-deposits-card').hide();
    if (width < "768") {
        $('#faq-question .accord-list .accord-item').slice(0, 3).show();
        $('#feature-benefits .cards-wrapper .basic-card.feature-card').slice(0, 3).show();
        $('#eligibility .cards-wrapper .basic-card.feature-card').slice(0, 3).show();
        $('#types .cards-wrapper .basic-card.feature-card').slice(0, 3).show();
        $('#implinks .cards-wrapper .basic-card').slice(0, 3).show();
        $('#homeLoanBudget .cards-wrapper .basic-card').slice(0, 3).show();
        $('.download-forms .cards-wrapper .basic-card').slice(0, 3).show();
        $('.balance-transfer .justify-center .basic-card').slice(0, 3).show();
        $('.terms_condition .accord-list .accord-item').slice(0, 3).show();
        $('.your-deposits-your-way .cards-wrapper .your-deposits-card').slice(0, 3).show();
    }
    else {
        $('#faq-question .accord-list .accord-item').slice(0, 6).show();
        $('#feature-benefits .cards-wrapper .basic-card.feature-card').slice(0, 6).show();
        $('#eligibility .cards-wrapper .basic-card.feature-card').slice(0, 6).show();
        $('#types .cards-wrapper .basic-card.feature-card').slice(0, 6).show();
        $('#implinks .cards-wrapper .basic-card').slice(0, 6).show();
        $('#homeLoanBudget .cards-wrapper .basic-card').slice(0, 6).show();
        $('.download-forms .cards-wrapper .basic-card').slice(0, 6).show();
        $('.balance-transfer .justify-center .basic-card').slice(0, 6).show();
        $('.terms_condition .accord-list .accord-item').slice(0, 6).show();
        $('.your-deposits-your-way .cards-wrapper .your-deposits-card').slice(0, 6).show();
    }



    $('ul').on('click', 'li.know-more-item.active > a[href^="#"]', function (event) {
        event.preventDefault();
        var target = $($(this).attr('href'));
        if (target.length) {
            history.pushState({}, '', $(this).attr('href'));
        }
    });

    $('#view-all-featured-cards').click(function () {
        // Remove active class from current tabs and contents
        $('#allCards .tab-link.active').removeClass('active');
        $('#allCards .global-tab-content.active').removeClass('active');

        // Add active class to the new tab and content
        $('#accountAdvisor').addClass('active');
        $('#account-second-tab-tab').closest('.tab-link').addClass('active');
    });

    // Placeholder change functionality for Current Account 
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

    //Share icon --------------------------------------------->Start
    if (!($(".social-media-wrap").hasClass("offer-social"))) {
        var links = $('.social-media-wrap .social-icons-list .social-link');
        links.each(function () {
            var link = $(this);
            if (!link.attr('target') || link.attr('target') === 'blank') {
                link.attr('target', '_blank');
            }
        });

        var pageUrl = encodeURIComponent(window.location.href);
        var pageTitle = encodeURIComponent(document.title);
        var socialMediaWrap = $('.social-media-wrap');
        socialMediaWrap.find('.social-item.fb .social-link').attr("href", "https://www.facebook.com/sharer/sharer.php?u=" + pageUrl + "&quote=" + pageTitle);
        socialMediaWrap.find('.social-item.twitter .social-link').attr("href", "https://twitter.com/intent/tweet?url=" + pageUrl + "&text=" + pageTitle);
        socialMediaWrap.find('.social-item.linkedin .social-link').attr("href", "https://www.linkedin.com/shareArticle?url=" + pageUrl + "&title=" + pageTitle);
        socialMediaWrap.find('.social-item.whatsapp .social-link').attr("href", "https://api.whatsapp.com/send?text=" + pageTitle + " " + pageUrl);
    }

    //Share icon------------------------------------------------>End

    //youtube append url------------------------------------------------> Start
    var iframe = $("#ytdVideo");
    var currentSrc = iframe.attr("src");
    if (currentSrc) {
        if (!currentSrc.includes("autoplay=1") && !currentSrc.includes("mute=1") && !currentSrc.includes("enablejsapi=1")) {
            var newSrc = currentSrc.indexOf('?') !== -1 ? currentSrc + "?autoplay=1&mute=1&enablejsapi=1" : currentSrc + "?autoplay=1&mute=1&enablejsapi=1";
            iframe.attr("src", newSrc);
        }
    }
    //youtube append url------------------------------------------------> End

    //on burgundy adding class breadcrumb-white------------------------------------------------> Start
    // if ($('body').hasClass('burgundy') || window.location.href.includes("burgundy")) {
    //     $('.breadcrumb').addClass('breadcrumb-white');
    // }
    //on burgundy adding class breadcrumb-white------------------------------------------------> End


    MegaMenuActive();
   
 


});
function expertCorners() {
    $('.expert-card-slider').owlCarousel({
        loop: false,
        margin: 30,
        nav: true,
        dots: false,
        items: 2,
        autoplay: false,
        responsive: {
            0: {
                items: 1,
                dots: false,
                nav: true,
                margin: 25
            },
            768: {
                items: 1,
                dots: false,
                nav: true,
                margin: 70
            },
            992: {
                items: 2,
                dots: false,
                nav: true,
                margin: 30
            }
        }
    })
}

document.addEventListener("DOMContentLoaded", function () {
    //FAQ Load More--------------------------------------------->Start
    var faq_questionshowCardCount;
    var faq_questionsafterload;
    if (width < "768") {
        faq_questionshowCardCount = 3;
    }
    else {
        faq_questionshowCardCount = 6;
    }
    var totalcardcount = $('#faq-question .accord-list .accord-item').length;

    if (totalcardcount <= faq_questionshowCardCount) {
        $('#faq-question .btn-wrap.flex.justify-center a').hide();
    }

    $('#faq-question .accord-list .accord-item').hide();
    $('#faq-question .accord-list .accord-item').slice(0, faq_questionshowCardCount).show();


    $('#faq-question .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        var buttonText = $(this).text().trim();

        if (buttonText === "Load Less") {
            const element = document.querySelector('#faq-question');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            if (width < "768") {
                faq_questionshowCardCount = 3;
            }
            else {
                faq_questionshowCardCount = 6;
            }
            $('#faq-question .accord-list .accord-item').hide();
            $('#faq-question .accord-list .accord-item').slice(0, faq_questionshowCardCount).show();
            $(this).text('Load More');
        } else {
            if (width < "768") {
                faq_questionsafterload = 3;
            }
            else {
                faq_questionsafterload = 6;
            }
            faq_questionshowCardCount += faq_questionsafterload;

            $('#faq-question .accord-list .accord-item').slice(0, faq_questionshowCardCount).show();

            if (faq_questionshowCardCount >= totalcardcount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }

    });
    //FAQ Load More--------------------------------------------->End

    var TrainedPersonnelShowCards = 6;
    var TrainedPersonnelafterload = 6;
    var TrainedPersonneltotalcardcount = $('#TrainedPersonnel .accord-list .accord-item').length;

    if (TrainedPersonneltotalcardcount <= TrainedPersonnelShowCards) {
        $('#TrainedPersonnel .btn-wrap.flex.justify-center a').hide();
    }

    // Initially hide all items except the first few
    $('#TrainedPersonnel .accord-list .accord-item').hide();
    $('#TrainedPersonnel .accord-list .accord-item').slice(0, TrainedPersonnelShowCards).show();

    // Click event for the Load More / Load Less button
    $('#TrainedPersonnel .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        if ($(this).text().trim() === "Load Less") {
            const element = document.querySelector('#TrainedPersonnel');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            // Reset to the initial number of items to show
            TrainedPersonnelShowCards = 6;
            $('#TrainedPersonnel .accord-list .accord-item').hide();
            $('#TrainedPersonnel .accord-list .accord-item').slice(0, TrainedPersonnelShowCards).show();
            $(this).text('Load More');
        } else {
            // Increment the number of items to show
            TrainedPersonnelShowCards += TrainedPersonnelafterload;

            // Show the new set of items
            $('#TrainedPersonnel .accord-list .accord-item').slice(0, TrainedPersonnelShowCards).show();

            // Check if all items are now shown
            if (TrainedPersonnelShowCards >= TrainedPersonneltotalcardcount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }
        //debugger

    });









    var MoreInfoShowCardCount = 6;
    var MoreInfoafterload = 6;
    var MoreInfototalcardcount = $('#dropdown .accord-list .accord-item').length;

    if (MoreInfototalcardcount <= MoreInfoShowCardCount) {
        $('#dropdown .btn-wrap.flex.justify-center a').hide();
    }
    // Initially hide all items except the first few
    $('#dropdown .accord-list .accord-item').hide();
    $('#dropdown .accord-list .accord-item').slice(0, MoreInfoShowCardCount).show();

    // Click event for the Load More / Load Less button
    $('#dropdown .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        if ($(this).text().trim() === "Load Less") {
            const element = document.querySelector('#dropdown');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            // Reset to the initial number of items to show
            MoreInfoShowCardCount = 6;
            $('#dropdown .accord-list .accord-item').hide();
            $('#dropdown .accord-list .accord-item').slice(0, MoreInfoShowCardCount).show();
            $(this).text('Load More');
        } else {
            // Increment the number of items to show
            MoreInfoShowCardCount += MoreInfoafterload;

            // Show the new set of items
            $('#dropdown .accord-list .accord-item').slice(0, MoreInfoShowCardCount).show();

            // Check if all items are now shown
            if (MoreInfoShowCardCount >= MoreInfototalcardcount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }
        //debugger

    });



    //FAQ View More ------------------------------------->Start
    var faqShowCardCount = 6;
    var faqafterload = 6;
    var faqtotalcardcount = $('#faq .accord-list .accord-item').length;

    if (faqtotalcardcount <= faqShowCardCount) {
        $('#faq .btn-wrap.flex.justify-center a').hide();
    }

    // Initially hide all items except the first few
    $('#faq .accord-list .accord-item').hide();
    $('#faq .accord-list .accord-item').slice(0, faqShowCardCount).show();

    // Click event for the Load More / Load Less button
    $('#faq .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        if ($(this).text().trim() === "Load Less") {
            const element = document.querySelector('#faq');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            faqShowCardCount = 6;
            $('#faq .accord-list .accord-item').hide();
            $('#faq .accord-list .accord-item').slice(0, faqShowCardCount).show();
            $(this).text('Load More');
        } else {
            faqShowCardCount += faqafterload;

            // Show the new set of items
            $('#faq .accord-list .accord-item').slice(0, faqShowCardCount).show();

            // Check if all items are now shown
            if (faqShowCardCount >= faqtotalcardcount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }
    });

    //FAQ View More ------------------------------------->End

    var GeneralInfoShowCardCount = 6;
    var GeneralInfoafterload = 6;
    var GeneralInfototalcardcount = $('#services .service-card').length;

    if (GeneralInfototalcardcount <= GeneralInfoShowCardCount) {
        $('#services .btn-wrap.flex.justify-center a').hide();
    }

    // Initially hide all items except the first few
    $('#services .service-card').hide();
    $('#services .service-card').slice(0, GeneralInfoShowCardCount).show();

    // Click event for the Load More / Load Less button
    $('#services #loadMoreBtn').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        if ($(this).text().trim() === "Load Less") {
            const element = document.querySelector('#services');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            // Reset to the initial number of items to show
            GeneralInfoShowCardCount = 6;
            $('#services .service-card').hide();
            $('#services .service-card').slice(0, GeneralInfoShowCardCount).show();
            $(this).text('Load More');
        } else {
            // Increment the number of items to show
            GeneralInfoShowCardCount += GeneralInfoafterload;

            // Show the new set of items
            $('#services .service-card').slice(0, GeneralInfoShowCardCount).show();

            // Check if all items are now shown
            if (GeneralInfoShowCardCount >= GeneralInfototalcardcount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }
        //debugger

    });



    //Terms and Condition View More ------------------------------------->Start
    var TaCShowCardCount;
    var TaCafterload;
    var TaCtotalcardcount;
    if (width < "768") {
        TaCShowCardCount = 3;
    }
    else {
        TaCShowCardCount = 6;
    }
    TaCafterload = 6;
    TaCtotalcardcount = $('.terms_condition .accord-list .accord-item').length;

    if (TaCtotalcardcount <= TaCShowCardCount) {
        $('.terms_condition .btn-wrap.flex.justify-center a').hide();
    }
    $('.terms_condition .accord-list .accord-item').hide();
    $('.terms_condition .accord-list .accord-item').slice(0, TaCShowCardCount).show();

    $('.terms_condition .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        TaCtotalcardcount = $('.terms_condition .accord-list .accord-item').length;
        var buttonText = $(this).text().trim();
        if (buttonText === "Load Less") {
            const element = document.querySelector('.terms_condition');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            if (width < "768") {
                TaCShowCardCount = 3;
            }
            else {
                TaCShowCardCount = 6;
            }
            $('.terms_condition .accord-list .accord-item').hide();
            $('.terms_condition .accord-list .accord-item').slice(0, TaCShowCardCount).show();
            $(this).text('Load More');
        } else {
            if (width < "768") {
                TaCafterload = 3;
            }
            else {
                TaCafterload = 6;
            }
            TaCShowCardCount += TaCafterload;
            $('.terms_condition .accord-list .accord-item').slice(0, TaCShowCardCount).show();
            if (TaCShowCardCount >= TaCtotalcardcount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }
    });
    //Terms and Condition View More ------------------------------------->End



    var AbundanceShowCardCount = 6;
    var Abundanceafterload = 6;
    var Abundancetotalcardcount = $('.AbundanceOpportunity .your-deposits-card').length;

    if (Abundancetotalcardcount <= AbundanceShowCardCount) {
        $('.AbundanceOpportunity .btn-wrap.flex.justify-center a').hide();
    }

    // Initially hide all items except the first few
    $('.AbundanceOpportunity .your-deposits-card').hide();
    $('.AbundanceOpportunity .your-deposits-card').slice(0, AbundanceShowCardCount).show();

    // Click event for the Load More / Load Less button
    $('.AbundanceOpportunity .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        if ($(this).text().trim() === "Load Less") {
            const element = document.querySelector('.AbundanceOpportunity');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            // Reset to the initial number of items to show
            AbundanceShowCardCount = 6;
            $('.AbundanceOpportunity .your-deposits-card').hide();
            $('.AbundanceOpportunity .your-deposits-card').slice(0, AbundanceShowCardCount).show();
            $(this).text('Load More');
        } else {
            // Increment the number of items to show
            AbundanceShowCardCount += Abundanceafterload;

            // Show the new set of items
            $('.AbundanceOpportunity .your-deposits-card').slice(0, AbundanceShowCardCount).show();

            // Check if all items are now shown
            if (AbundanceShowCardCount >= Abundancetotalcardcount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }
        //debugger

    });



    var GeneralServicesShowCardCount = 6;
    var AGeneralServicesafterload = 6;
    var GeneralServicestotalcardcount = $('.GeneralServices .your-deposits-card').length;

    if (GeneralServicestotalcardcount <= GeneralServicesShowCardCount) {
        $('.GeneralServices .btn-wrap.flex.justify-center a').hide();
    }

    // Initially hide all items except the first few
    $('.GeneralServices .your-deposits-card').hide();
    $('.GeneralServices .your-deposits-card').slice(0, GeneralServicesShowCardCount).show();

    // Click event for the Load More / Load Less button
    $('.GeneralServices .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        if ($(this).text().trim() === "Load Less") {
            const element = document.querySelector('.GeneralServices');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            // Reset to the initial number of items to show
            GeneralServicesShowCardCount = 6;
            $('.GeneralServices .your-deposits-card').hide();
            $('.GeneralServices .your-deposits-card').slice(0, GeneralServicesShowCardCount).show();
            $(this).text('Load More');
        } else {
            // Increment the number of items to show
            GeneralServicesShowCardCount += AGeneralServicesafterload;

            // Show the new set of items
            $('.GeneralServices .your-deposits-card').slice(0, GeneralServicesShowCardCount).show();

            // Check if all items are now shown
            if (GeneralServicesShowCardCount >= GeneralServicestotalcardcount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }
    });


    //Important Links View More ------------------------------------->Start
    var linkCardCount;
    var linkCardIncrement;
    var totalCardCount
    if (width < "768") {
        linkCardCount = 3;
    }
    else {
        linkCardCount = 6;
    }
    linkCardIncrement = 6;
    totalCardCount = $('#implinks .cards-wrapper .basic-card').length;

    if (totalCardCount <= linkCardCount) {
        $('#implinks .btn-wrap.flex.justify-center a').hide();
    }
    $('#implinks .cards-wrapper .basic-card').hide();
    $('#implinks .cards-wrapper .basic-card').slice(0, linkCardCount).show();
    $('#implinks .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        totalCardCount = $('#implinks .cards-wrapper .basic-card').length;
        var buttonText = $(this).text().trim();

        if (buttonText === "View Less") {
            const element = document.querySelector('#implinks');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            if (width < "768") {
                linkCardCount = 3;
            }
            else {
                linkCardCount = 6;
            }
            // Reset to the initial number of items to show
            $('#implinks .cards-wrapper .basic-card').hide();
            $('#implinks .cards-wrapper .basic-card').slice(0, linkCardCount).show();
            $(this).text('View More');
        } else {
            if (width < "768") {
                linkCardIncrement = 3;
            }
            else {
                linkCardIncrement = 6;
            }
            linkCardCount += linkCardIncrement;
            $('#implinks .cards-wrapper .basic-card').slice(0, linkCardCount).show();
            if (linkCardCount >= totalCardCount) {
                $(this).text('View Less');
            } else {
                $(this).text('View More');
            }
        }
    });
    //Important Links View More ------------------------------------->End


    var initialCardCount = 6;
    var loadMoreIncrement = 6;
    var $cards = $('#usacanada .cards-wrapper .basic-card');
    var totalCardCount = $cards.length;

    // Hide the "Load More" button if there are fewer cards than the initial count
    if (totalCardCount <= initialCardCount) {
        $('#usacanada .btn-wrap a').hide();
    }

    // Initially hide all cards except the first few
    $cards.hide();
    $cards.slice(0, initialCardCount).show();

    // Click event for the "Load More" / "Load Less" button
    $('#usacanada .btn-wrap a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        var buttonText = $(this).text().trim();

        if (buttonText === "Load Less") {
            const element = document.querySelector('#usacanada');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            // Reset to the initial number of items to show
            initialCardCount = 6;
            $cards.hide();
            $cards.slice(0, initialCardCount).show();
            $(this).text('Load More');
        } else {
            // Increment the number of items to show
            initialCardCount += loadMoreIncrement;

            // Show the new set of items
            $cards.slice(0, initialCardCount).show();

            // Check if all items are now shown
            if (initialCardCount >= totalCardCount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }
    });


    var VASShowCardCount = 6;
    var VASafterload = 6;
    var VAStotalcardcount = $('#vas .cards-wrapper .basic-card').length;

    if (VAStotalcardcount <= VASShowCardCount) {
        $('#vas .btn-wrap.flex.justify-center a').hide();
    }

    // Initially hide all items except the first few
    $('#vas .cards-wrapper .basic-card').hide();
    $('#vas .cards-wrapper .basic-card').slice(0, VASShowCardCount).show();

    // Click event for the Load More / Load Less button
    $('#vas .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        if ($(this).text().trim() === "View Less") {
            const element = document.querySelector('#vas');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            // Reset to the initial number of items to show
            VASShowCardCount = 6;
            $('#vas .cards-wrapper .basic-card').hide();
            $('#vas .cards-wrapper .basic-card').slice(0, VASShowCardCount).show();
            $(this).text('View More');
        } else {
            // Increment the number of items to show
            VASShowCardCount += VASafterload;

            // Show the new set of items
            $('#vas .cards-wrapper .basic-card').slice(0, VASShowCardCount).show();

            // Check if all items are now shown
            if (VASShowCardCount >= VAStotalcardcount) {
                $(this).text('View Less');
            } else {
                $(this).text('View More');
            }
        }
    });

    //Home Budget Loan View More--------------------------------------------->Start
    var HomeBudgetCount;  // Number of cards to show initially
    var HomeBudgetIncrement; // Number of cards to show with each "Load More"

    if (width < "768") {
        HomeBudgetCount = 3;
    }
    else {
        HomeBudgetCount = 6;
    }
    HomeBudgetIncrement = 6;
    var totalCardCount = $('#homeLoanBudget .cards-wrapper .basic-card').length;

    if (totalCardCount <= HomeBudgetCount) {
        $('#homeLoanBudget .btn-wrap.flex.justify-center a').hide();
    }

    $('#homeLoanBudget .cards-wrapper .basic-card').hide();
    $('#homeLoanBudget .cards-wrapper .basic-card').slice(0, HomeBudgetCount).show();

    $('#homeLoanBudget .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        var buttonText = $(this).text().trim();

        if (buttonText === "View Less") {
            const element = document.querySelector('#homeLoanBudget');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            if (width < "768") {
                HomeBudgetCount = 3;
            }
            else {
                HomeBudgetCount = 6;
            }
            $('#homeLoanBudget .cards-wrapper .basic-card').hide();
            $('#homeLoanBudget .cards-wrapper .basic-card').slice(0, HomeBudgetCount).show();
            $(this).text('View More');
        } else {
            if (width < "768") {
                HomeBudgetIncrement = 3;
            }
            else {
                HomeBudgetIncrement = 6;
            }
            HomeBudgetCount += HomeBudgetIncrement;
            $('#homeLoanBudget .cards-wrapper .basic-card').slice(0, HomeBudgetCount).show();

            // Check if all items are now shown
            if (HomeBudgetCount >= totalCardCount) {
                $(this).text('View Less');
            } else {
                $(this).text('View More');
            }
        }
    });
    //Home Budget Loan View More--------------------------------------------->End
    //Quick Downloads Loan View More--------------------------------------------->Start
    var downloadFormCount;  // Number of cards to show initially
    var downloadFormIncrement; // Number of cards to show with each "Load More"

    if (width < "768") {
        downloadFormCount = 3;
        downloadFormIncrement = 3;
    }
    else {
        downloadFormCount = 6;
        downloadFormIncrement = 6;
    }

    var totalCardsCount = $('.download-forms .cards-wrapper .basic-card').length;

    if (totalCardsCount <= downloadFormCount) {
        $('.download-forms .btn-wrap.flex.justify-center a').hide();
    }

    $('.download-forms .cards-wrapper .basic-card').hide();
    $('.download-forms .cards-wrapper .basic-card').slice(0, downloadFormCount).show();

    $('.download-forms .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        var buttonText = $(this).text().trim();

        if (buttonText === "View Less") {
            const element = document.querySelector('.download-forms');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            if (width < "768") {
                downloadFormCount = 3;
            }
            else {
                downloadFormCount = 6;
            }
            $('.download-forms .cards-wrapper .basic-card').hide();
            $('.download-forms .cards-wrapper .basic-card').slice(0, downloadFormCount).show();
            $(this).text('View More');
        } else {
            if (width < "768") {
                downloadFormIncrement = 3;
            }
            else {
                downloadFormIncrement = 6;
            }
            downloadFormCount += downloadFormIncrement;

            // Show the new set of items
            $('.download-forms .cards-wrapper .basic-card').slice(0, downloadFormCount).show();

            // Check if all items are now shown
            if (downloadFormCount >= totalCardsCount) {
                $(this).text('View Less');
            } else {
                $(this).text('View More');
            }
        }
    });
    //Quick Downloads Loan View More--------------------------------------------->End
    ///corporate/multinational-corporates View More--------------------------------------------->Start
    var balanceFormCount;  // Number of cards to show initially
    var balanceFormIncrement; // Number of cards to show with each "Load More"

    if (width < "768") {
        balanceFormCount = 3;
    }
    else {
        balanceFormCount = 6;
    }
    balanceFormIncrement = 6;
    var totalCardCount = $('.balance-transfer .justify-center .basic-card').length;

    if (totalCardCount <= balanceFormCount) {
        $('.balance-transfer .btn-wrap.flex.justify-center a').hide();
    }

    $('.balance-transfer .justify-center .basic-card').hide();
    $('.balance-transfer .justify-center .basic-card').slice(0, balanceFormCount).show();

    $('.download-forms .btn-wrap.flex.justify-center a').click(function (e) {
        e.preventDefault(); // Prevent the default action of the anchor tag
        e.stopImmediatePropagation();

        var buttonText = $(this).text().trim();

        if (buttonText === "View Less") {
            const element = document.querySelector('.download-forms');
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            if (width < "768") {
                balanceFormCount = 3;
            }
            else {
                balanceFormCount = 6;
            }
            $('.balance-transfer .justify-center .basic-card').hide();
            $('.balance-transfer .justify-center .basic-card').slice(0, balanceFormCount).show();
            $(this).text('View More');
        } else {
            if (width < "768") {
                balanceFormIncrement = 3;
            }
            else {
                balanceFormIncrement = 6;
            }
            balanceFormCount += balanceFormIncrement;

            // Show the new set of items
            $('.balance-transfer .justify-center .basic-card').slice(0, balanceFormCount).show();

            // Check if all items are now shown
            if (balanceFormCount >= totalCardCount) {
                $(this).text('View Less');
            } else {
                $(this).text('View More');
            }
        }
    });
    ///corporate/multinational-corporates Loan View More--------------------------------------------->End

    var element = document.querySelector(".header-container-main .sfContentBlock.sf-Long-text");
    if (element) {
        element.classList.remove("sfContentBlock", "sf-Long-text");
        element.classList.add("header-container-demo");
    }







    //Board Of Directors Load More
    var BODshowCardCount;
    var BODAfterLoad;

    BODshowCardCount = 4;

    var BODTotalCardCount = $('.boards-of-directors .team-card').length;

    if (BODTotalCardCount <= BODshowCardCount) {
        $('#BODLoadMore').hide();
    }
    if (window.location.href.includes("/teams")) {
        $('.boards-of-directors .team-card').hide();
        $('.boards-of-directors .team-card').slice(0, BODshowCardCount).show();
    }
    else {
        $('#BODLoadMore').hide();
    }



    $('#BODLoadMore').click(function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();

        var buttonText = $(this).text().trim();

        if (buttonText === "Load Less") {
            const element = document.querySelector('.boards-of-directors');
            const offsetTop = element.offsetTop
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            BODshowCardCount = 4;

            $('.boards-of-directors .team-card').hide();
            $('.boards-of-directors .team-card').slice(0, BODshowCardCount).show();
            $(this).text('Load More');
        } else {

            BODAfterLoad = 4;

            BODshowCardCount += BODAfterLoad;

            $('.boards-of-directors .team-card').slice(0, BODshowCardCount).show();

            if (BODshowCardCount >= BODTotalCardCount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }

    });



    //Senior Management Load More
    var SMshowCardCount;
    var SMAfterLoad;

    SMshowCardCount = 4;

    var SMTotalCardCount = $('.senior-management .team-card').length;

    if (SMTotalCardCount <= SMshowCardCount) {
        $('#senior-management-load-more').hide();
    }
    if (window.location.href.includes("/teams")) {
        $('.senior-management .team-card').hide();
        $('.senior-management .team-card').slice(0, SMshowCardCount).show();
    }
    else {
        $('#senior-management-load-more').hide();
        $('.senior-management').removeClass("card-light-bg");
    }

    $('#senior-management-load-more').click(function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();

        var buttonText = $(this).text().trim();

        if (buttonText === "Load Less") {
            const element = document.querySelector('.senior-management');
            const offsetTop = element.offsetTop
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            SMshowCardCount = 4;

            $('.senior-management .team-card').hide();
            $('.senior-management .team-card').slice(0, SMshowCardCount).show();
            $(this).text('Load More');
        } else {

            SMAfterLoad = 4;

            SMshowCardCount += SMAfterLoad;

            $('.senior-management .team-card').slice(0, SMshowCardCount).show();

            if (SMshowCardCount >= SMTotalCardCount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }

    });



    //Sparsh Board Load More
    var SBshowCardCount;
    var SBAfterLoad;

    SBshowCardCount = 4;

    var SBTotalCardCount = $('.sparsh-board .team-card').length;

    if (SBTotalCardCount <= SBshowCardCount) {
        $('#sparsh-board-load-more').hide();
    }
    if (window.location.href.includes("/teams")) {
        $('.sparsh-board .team-card').hide();
        $('.sparsh-board .team-card').slice(0, SBshowCardCount).show();
    }
    else {
        $('#sparsh-board-load-more').hide();
    }

    $('#sparsh-board-load-more').click(function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();

        var buttonText = $(this).text().trim();

        if (buttonText === "Load Less") {
            const element = document.querySelector('.sparsh-board');
            const offsetTop = element.offsetTop
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            SBshowCardCount = 4;

            $('.sparsh-board .team-card').hide();
            $('.sparsh-board .team-card').slice(0, SBshowCardCount).show();
            $(this).text('Load More');
        } else {

            SBAfterLoad = 4;

            SBshowCardCount += SBAfterLoad;

            $('.sparsh-board .team-card').slice(0, SBshowCardCount).show();

            if (SBshowCardCount >= SBTotalCardCount) {
                $(this).text('Load Less');
            } else {
                $(this).text('Load More');
            }
        }

    });
});

//DepositCard Load More--------------------------------------------->Start
var DepositshowCardCount;
var DepositafterLoad;
if (width < "768") {
    DepositshowCardCount = 3;
} else {
    DepositshowCardCount = 6;
}

var DeposittotalCardCount = $('.your-deposits-your-way .cards-wrapper .your-deposits-card').length; // Total number of cards

// Hide the load more button if there are fewer cards than the default number
if (DeposittotalCardCount <= DepositshowCardCount) {
    $('.your-deposits-your-way .btn-wrap.flex.justify-center a').hide();
}

// Initially hide all items except the first few
$('.your-deposits-your-way .cards-wrapper .your-deposits-card').hide();
$('.your-deposits-your-way .cards-wrapper .your-deposits-card').slice(0, DepositshowCardCount).show();

// Click event for the Load More button
$('.your-deposits-your-way .btn-wrap.flex.justify-center a').click(function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();

    var buttonText = $(this).text().trim();

    if (buttonText === "Load Less") {
        const element = document.querySelector('.your-deposits-your-way');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        if (width < "768") {
            DepositshowCardCount = 3;
        } else {
            DepositshowCardCount = 6;
        }
        $('.your-deposits-your-way .cards-wrapper .your-deposits-card').hide();
        $('.your-deposits-your-way .cards-wrapper .your-deposits-card').slice(0, DepositshowCardCount).show();
        $(this).text('Load More');
    }
    else {
        if (width < "768") {
            DepositafterLoad = 3;
        } else {
            DepositafterLoad = 6;
        }
        DepositshowCardCount += DepositafterLoad;

        $('.your-deposits-your-way .cards-wrapper .your-deposits-card').slice(0, DepositshowCardCount).show();

        if (DepositshowCardCount >= DeposittotalCardCount) {
            $(this).text('Load Less');
        } else {
            $(this).text('Load More');
        }
    }

});

//DepositCard Load Less--------------------------------------------->End

//FeaturesAndBenefitsLoadMore--------------------------------------------->Start
function FeaturesAndBenefitsLoadMoreFunc() {
    var $viewMoreButton = $('#feature-benefits .btn-wrap.flex.justify-center a');
    var totalItems = $('#feature-benefits .cards-wrapper .basic-card').length;  // Total number of cards
    var currentlyVisibleCount = $('#feature-benefits .cards-wrapper .basic-card:visible').length;  // Visible card count

    if ($viewMoreButton.text().trim() === "View Less") {
        // If the button says "View Less", reset to the initial card count
        $('#feature-benefits .cards-wrapper .basic-card').hide();
        $('#feature-benefits .cards-wrapper .basic-card').slice(0, intialCard).show();
        $viewMoreButton.text('View More');

        // Scroll to the section (optional)
        const element = document.querySelector('#feature-benefits');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        // Increase the number of visible cards based on the screen width
        var showcard = currentlyVisibleCount + incrementAmount;

        if (showcard >= totalItems) {
            showcard = totalItems;
            $viewMoreButton.text('View Less');
        } else {
            $viewMoreButton.text('View More');
        }

        // Show more cards
        $('#feature-benefits .cards-wrapper .basic-card').slice(0, showcard).show();
    }
}

// Event listener for the "View More" / "View Less" button
$('#feature-benefits .btn-wrap.flex.justify-center a').on('click', function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();

    // Call the function to load more cards or collapse
    FeaturesAndBenefitsLoadMoreFunc();
});

//FeaturesAndBenefitsLoadMore--------------------------------------------->End


//EligibilityLoadMore--------------------------------------------->Start
function EligibilityLoadMore() {
    var $viewMoreButton = $('#eligibility .btn-wrap.flex.justify-center a');
    var totalItems = $('#eligibility .cards-wrapper .basic-card').length;  // Total number of cards
    var currentlyVisibleCount = $('#eligibility .cards-wrapper .basic-card:visible').length;  // Visible card count

    if ($viewMoreButton.text().trim() === "View Less") {
        // If the button says "View Less", reset to the initial card count
        $('#eligibility .cards-wrapper .basic-card').hide();
        $('#eligibility .cards-wrapper .basic-card').slice(0, intialCard).show();
        $viewMoreButton.text('View More');

        // Scroll to the section (optional)
        const element = document.querySelector('#eligibility');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        // Increase the number of visible cards based on the screen width
        var showcard = currentlyVisibleCount + incrementAmount;

        if (showcard >= totalItems) {
            showcard = totalItems;
            $viewMoreButton.text('View Less');
        } else {
            $viewMoreButton.text('View More');
        }

        // Show more cards
        $('#eligibility .cards-wrapper .basic-card').slice(0, showcard).show();
    }
}

// Event listener for the "View More" / "View Less" button
$('#eligibility .btn-wrap.flex.justify-center a').on('click', function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();

    // Call the function to load more cards or collapse
    EligibilityLoadMore();
});

//EligibilityLoadMore--------------------------------------------->End



//Types ---> Start

function TypesLoadMoreFunc() {
    var $viewMoreButton = $('#types .btn-wrap.flex.justify-center a');
    var totalItems = $('#types .cards-wrapper .basic-card').length;  // Total number of cards
    var currentlyVisibleCount = $('#types .cards-wrapper .basic-card:visible').length;  // Visible card count

    if ($viewMoreButton.text().trim() === "View Less") {
        // If the button says "View Less", reset to the initial card count
        $('#types .cards-wrapper .basic-card').hide();
        $('#types .cards-wrapper .basic-card').slice(0, intialCard).show();
        $viewMoreButton.text('View More');

        // Scroll to the section (optional)
        const element = document.querySelector('#types');
        const offsetTop = element.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        // Increase the number of visible cards based on the screen width
        var showcard = currentlyVisibleCount + incrementAmount;

        if (showcard >= totalItems) {
            showcard = totalItems;
            $viewMoreButton.text('View Less');
        } else {
            $viewMoreButton.text('View More');
        }

        // Show more cards
        $('#types .cards-wrapper .basic-card').slice(0, showcard).show();
    }
}

// Event listener for the "View More" / "View Less" button
$('#types .btn-wrap.flex.justify-center a').on('click', function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();

    // Call the function to load more cards or collapse
    TypesLoadMoreFunc();
});


//Types ---> End

//Career Resume Functionality
var domainVal = "";
var stateName = "";
var newStateName = "";
$('.domainBoxes a').click(function (e) {
    // Toggle modal visibility and page layout
    $('.modal').toggleClass('is-visible');
    $('body').toggleClass('no-scroll');
    domainVal = $(this).text();
    stateName = $('#selectstate option:selected').val();
    if (stateName == "0") {
        alert("Please select State from dropdown list.")
        $("#exploreprofile").hide();
    }
    else {
        newStateName = stateName;
        var t = $(this).data("target");
        $(t).fadeIn(),
            setTimeout((function () {
                $(".nano").length > 0 && $(".nano").nanoScroller({
                    iOSNativeScrolling: !1,
                    preventPageScrolling: !0,
                    tabIndex: -1
                }),
                    lineTabs()
            }
            ), 10)
    }

});


$('#bestfit .explore-btn').click(function (e) {
    e.preventDefault();
    //stateName = $('#selectstate option:selected').val();
    window.open("https://axisbank.ripplehire.com/candidate/?token=WIXhCuz0XRZ7H0GZCwjJ&source=CAREERSITE#list/state=" + newStateName + "&function=" + domainVal, "_blank");


});

$('.careerMatch').on('click', () => {
    $('#selectstate').val('0');
    $('.popup-tab-1').addClass('show');
    $('.popup-tab-1').removeClass('hide');
    $('.popup-tab-2').addClass('hide');
    $('.popup-tab-2').removeClass('show');
});


//Stock Information

var StockPageName = $(".stock-info h2").text();
//var appendHTML = '<h1 class="section-heading text-center">'+StockPageName+'</h1>'
//$(".shareholder-corner-banner .heading-wrap .section-heading").text(StockPageName);

if ($(".shareholder-corner .calculator-banner").hasClass("shareholder-corner-banner")) {

    $(".stock-info h2").hide();
}


/* GA events function */
// function gotoLink(e) {
//     var t = $(e).data("eventcategory")
//         , o = $(e).data("eventaction")
//         , a = $(e).data("eventlabel")
//         , n = $(e).data("event");
//     (a.startsWith("/") || a.startsWith("http")) && (a.indexOf(window.location.host) > -1 || a.indexOf("www.axisbank.com") > -1 || a.indexOf("http") > -1 || (a = window.location.protocol + "//" + window.location.host + a)),
//         dataLayer.push({
//             eventCategory: t,
//             eventAction: o,
//             eventLabel: a,
//             event: n
//         })
// }
function gotoLink(e) {
    var t = $(e).data("eventcategory"),
        o = $(e).data("eventaction"),
        a = $(e).data("eventlabel"),
        n = $(e).data("event");

    if (a.startsWith("/") || a.startsWith("http")) {
        if (
            a.indexOf(window.location.host) > -1 ||
            a.indexOf("www.axisbank.com") > -1 ||
            a.indexOf("http") > -1
        ) {
            // no change
        } else {
            a = window.location.protocol + "//" + window.location.host + a;
        }
    }

    if (typeof dataLayer !== 'undefined') {
        dataLayer.push({
            eventCategory: t,
            eventAction: o,
            eventLabel: a,
            event: n
        });
    } else {
        console.warn('dataLayer is not defined.');
    }
}


// 3rd Party Redirections
document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('a[href]');

    links.forEach(function (link) {
        // Handle regular click
        link.addEventListener('click', function (event) {
            const href = link.getAttribute('href');

            // Ignore if link opens in a new tab or is a javascript: link
            if (link.target === '_blank') return;
            if (!href || href.trim().toLowerCase().startsWith('javascript:')) return;
            if (href.startsWith('#')) {

                return;
            }
            if (href.trim() === '') {
                event.preventDefault();
                return;
            }

            const url = link.href;
            const currentDomain = window.location.hostname;
            const targetDomain = new URL(url, window.location.origin).hostname;

            const isPdf = url.toLowerCase().endsWith('.pdf') || url.toLowerCase().includes('.pdf?');
            const isInternal = currentDomain === targetDomain;

            // Allow default behavior for Ctrl+Click, Cmd+Click, or Middle-click
            if (event.ctrlKey || event.metaKey || event.button === 1) return;

            if (isPdf || !isInternal) {
                link.setAttribute('target', '_blank');
                return; // Let browser handle it
            } else {
                // Internal link, open in same tab
                event.preventDefault();
                window.location.href = url;
            }
        });

        // Handle Ctrl + Right Click
        link.addEventListener('contextmenu', function (event) {
            if (event.ctrlKey) {
                // Allow browser to open in new tab via right-click menu
                link.setAttribute('target', '_blank');
            }
        });
    });
});

//Mega Menu Active Functionality
function MegaMenuActive() {
    let currentURL = window.location.pathname.toLowerCase();
    let count = 0;
    let subcount = 0;

    $('.nav-primary .nav-item').each(function () {
        
        // normalize URL once
        const url = currentURL.toLowerCase();

        if (url.includes("business-banking")) {
            $(".nav-primary .nav-item .nav-link").each(function () {
                if ($(this).attr("data-level")?.toLowerCase() === "sme") {
                    $(this).addClass("active");
                }
            });
        }
        else if (url.includes("corporate")) {
            $(".nav-primary .nav-item .nav-link").each(function () {
                if ($(this).attr("data-level")?.toLowerCase() === "corporate") {
                    $(this).addClass("active");
                }
            });
        }
        else if (url.includes("burgundy")) {
            $(".nav-primary .nav-item .nav-link").each(function () {
                if ($(this).attr("data-level")?.toLowerCase() === "burgundy") {
                    $(this).addClass("active");
                }
            });
        }
        else if (url.includes("priority-banking-program")) {
            $(".nav-primary .nav-item .nav-link").each(function () {
                if ($(this).attr("data-level")?.toLowerCase() === "priority") {
                    $(this).addClass("active");
                }
            });
        }
        else if (url.includes("nri")) {
            $(".nav-primary .nav-item .nav-link").each(function () {
                if ($(this).attr("data-level")?.toLowerCase() === "nri") {
                    $(this).addClass("active");
                }
            });
        }
        else if (url.includes("agri-and-rural")) {
            $(".nav-primary .nav-item .nav-link").each(function () {
                if ($(this).attr("data-level")?.toLowerCase() === "agri") {
                    $(this).addClass("active");
                }
            });
        }
        else if (url.includes("ibu-gift-city")) {
            $(".nav-primary .nav-item .nav-link").each(function () {
                if ($(this).attr("data-level")?.toLowerCase() === "gift city") {
                    $(this).addClass("active");
                }
            });
        }
        else {
            $(".nav-primary .nav-item .nav-link").each(function () {
                if ($(this).attr("data-level")?.toLowerCase() === "personal") {
                    $(this).addClass("active");
                }
            });
        }

        count++;
        return false;

    })

    $('.navigationmenu .mainLevelItem').each(function () {
        if (currentURL.includes("business-banking")) {
            $(".navigationmenu #sme").addClass("active");
        }
        else if (currentURL.includes("corporate")) {
            $(".navigationmenu #corporate").addClass("active");
        }
        else if (currentURL.includes("burgundy")) {
            $(".navigationmenu .mainLevelItem").removeClass("active");
        }
        else if (currentURL.includes("priority-banking-program")) {
            $(".navigationmenu .mainLevelItem").removeClass("active");
        }
        else if (currentURL.includes("nri")) {
            $(".navigationmenu #nri").addClass("active");
        }
        else if (currentURL.includes("agri-and-rural")) {
            $(".navigationmenu #agri").addClass("active");
        }
        else if (currentURL.includes("ibu-gift-city")) {
            $(".navigationmenu .mainLevelItem").removeClass("active");
        }
        else {
            $(".navigationmenu #personal:first").addClass("active");
        }
        subcount++;
        return false;

    })

    if (count == 0) {
        $(".nav-primary .nav-item:first").find(".nav-link").addClass("active");
    }
    if (subcount == 0) {
        $(".navigationmenu .mainLevelItem:first").addClass("active");
    }
     primaryNavCarousel();
}

//Void JS
$('a[role="button"]').on('click', function (e) {
    e.preventDefault();
});


