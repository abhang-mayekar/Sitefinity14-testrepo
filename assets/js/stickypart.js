if($(window).width() > 991){
    $(function() {
    var tmpWindow = $(window),
    wrapper = parseFloat($('.progressUsBox .sf_colsIn.row').height()),
    header = parseFloat($('.headerSection').height()),
    rightpanel = $('.rightpanel'),
    offsetTop = parseFloat(rightpanel.offset().top),
    offsetBottom;
    
    tmpWindow.scroll(function(){
        offsetBottom = (wrapper + header) - parseFloat(rightpanel.height());
    
        if (tmpWindow.scrollTop() < offsetTop) {
          rightpanel.removeClass('fixed bottom');
        } else if ($('.footerUpSec').offset().top < (tmpWindow.height() + tmpWindow.scrollTop())) {
          rightpanel.removeClass('fixed').addClass('bottom');
        } else {
          rightpanel.addClass('fixed').removeClass('bottom');
        }
      });
    });
    }