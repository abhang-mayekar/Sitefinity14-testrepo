$(() => {
	jumpScrollTechUp();
	panelAccordion();

	if (winWidth <= 991) {
		$('.navselect').on('click', () => $('.navMobHide').slideToggle());
		$('.js-scroll-trigger').on('click', () => $('.navMobHide').hide());
	} else {
		$('.navMobHide').show();
	}

    $('.tieredTable .list-benefits li').css({
        'height':'auto',
        'min-height':'auto',
    });
});

const jumpScrollTechUp = () => {
    const $nav = $('.mgcrd-nav');
    const navOffsetTop = $nav.offset().top; // Capture initial position only once
    const navHeight = $nav.outerHeight();
    const $links = $('.js-scroll-trigger');
    let scrollEnabled = true;
    let scrollTarget = null;

    // Helper to check if element is in viewport
    const isElementInViewport = ($el) => {
        const elTop = $el.offset().top;
        const elBottom = elTop + $el.outerHeight();
        const scrollTop = $(window).scrollTop();
        const windowBottom = scrollTop + $(window).height();

        return elBottom > scrollTop && elTop < windowBottom;
    };

    // Click scroll
    $links.on('click', function (e) {
        e.preventDefault();
        const $this = $(this);
        scrollTarget = $($this.attr('href'));

        if (scrollTarget.length) {
            scrollEnabled = false;
            $('html, body').animate({
                scrollTop: scrollTarget.offset().top - navHeight
            }, 200);
        }

        $links.parent().removeClass('active');
        $this.parent().addClass('active');
        $this.add($this.parent()).blur();
    });

    // Scroll event
    $(window).on('scroll', () => {
        const scrollTop = $(window).scrollTop();
        // Toggle .nav-fixed using static navOffsetTop (not dynamic offset)
        if (scrollTop >= navOffsetTop) {
            $nav.addClass('nav-fixed');
        } else {
            $nav.removeClass('nav-fixed');
        }
        // Re-enable scroll detection after section appears
        if (!scrollEnabled && scrollTarget && isElementInViewport(scrollTarget)) {
            scrollEnabled = true;
            scrollTarget = null;
        }
        // Highlight active nav item
        if (scrollEnabled) {
            $links.each(function () {
                const $this = $(this);
                const $target = $($this.attr('href'));

                if ($target.length && scrollTop >= $target.offset().top - navHeight - 5) {
                    $links.parent().removeClass('active');
                    $this.parent().addClass('active');
                    $this.add($this.parent()).blur();
                }
            });
        }
    });
}

const panelAccordion = () => {
	$('.panel-heading a').on('click', function(e) {
		e.preventDefault(); // prevent default anchor behavior

		let $this = $(this);
		let target = $this.attr('href'); // get target panel ID
		let $targetPanel = $(target);

		if ($targetPanel.is(':visible')) {
			$targetPanel.slideUp();
			$this.addClass('collapsed');
		} else {
			// Close other open panels (optional accordion behavior)
			$('.panel-collapse').slideUp();
			$('.panel-heading a').addClass('collapsed');

			$targetPanel.slideDown();
			$this.removeClass('collapsed');
		}
	});

	// Initialize panels: hide all and mark all as collapsed
	$('.panel-collapse').hide();
	$('.panel-heading a').addClass('collapsed');
}