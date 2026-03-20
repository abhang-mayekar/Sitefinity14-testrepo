let cardName = "";
let addToCompare = "";
let removeCard = "";
let checkedCardLength = 0;
let dataURL = "";
let Title = [];
let MainTitle = [];
let cardTitles = [];
let checkedCards = [];
let uncheckedCards = [];
let replaceMode = false;
let replaceTitle = "";


// Close Compare Drawer
$(".compare-close-icon").on("click", (function () {
	$("#compare-card-section").removeClass("active");
	$('[name="compareCardCheckboxCat"]').prop("checked", false);
	$(".item.card").each(function () {
		$(this).empty().append(removeCard);
	});
}
));

removeCard = `<a href ="#cardFinder" class="card-compare-add flex flex-col items-center"><span
								class="icon compare-icon icon-plus-circle-fill"></span>
							<p class="section-desc text-center add-compare-text">Add Card to Compare</p>
						</a>`;

// Compare Functionality on Listing Page
$(document).on("change", '[name="compareCardCheckboxCat"]', function () {
	checkedCardLength = $('[name="compareCardCheckboxCat"]:checked').length;
	if ($(this).is(":checked")) {
		let allHaveClass = $(".item.card").toArray().every(card =>
			$(card).find(".card-container").hasClass("card-compare-new")
		);

		if (allHaveClass) {
			$("#modal_compare4thCard").css({ display: "block" });
			$(this).prop("checked", false);
			return; // Stop execution if modal is shown
		}
	}
	// If checked value is more than 4
	// if (checkedCardLength > 3) {
	// 	$("#modal_compare4thCard").css({
	// 		display: "block"

	// 	})
	// 	$(this).prop("checked", false);
	// }
	cardName = $(this).closest(".compare-card").find(".category-title").clone().children().remove().end().text().trim();
	imagePath = $(this).closest(".compare-card").find(".card-img-wrap img").attr("src");

	addToCompare = `<div class="card-container card-compare-new">
							<div class="remove-card"><span class="icon icon-close compare-close-icon-item"></span></div>
							<div class="category-list-wrap category-list-wrap-card">
								<div class="compare-list-wrap">
									<h3 class="category-title">${cardName} 
									</h3>
								</div>
								<div class="card-img-section">
									<picture>
										<source srcset="${imagePath}" type="image/webp"><img
											src="data:image/png;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
											data-src="${imagePath}" alt="${cardName}" class="lazy">
									</picture>
								</div>
							</div>
						</div>`;



	// If Checkbox is Checked
	if ($(this).is(":checked")) {
		if (checkedCardLength == 1) {
			$("#compare-card-section").addClass("active");
		}
		$(".item.card").each(function () {
			if ($(this).find(".card-compare-add").length) {
				$(this).empty().append(addToCompare);
				return false;
			}
		});
	}

	// If Checkbox is NOT Checked
	else {
		$(".card-compare-new").each(function () {
			if ($(this).find(".category-title").clone().children().remove().end().text().trim() == cardName) {
				$(this).closest(".item.card").empty().append(removeCard);
			}
		});
		if (checkedCardLength == 0) {
			$("#compare-card-section").removeClass("active");
			$(".item.card").each(function () {
				$(this).empty().append(removeCard);
			});
		}
	}

	// Activate or Deactivate Compare Button
	if (checkedCardLength > 1) {
		$("#compareNowBtn").removeClass("disabled");
		$("#compareNowBtn").removeClass("popup-compare-btn");
		$('#compareNowBtn').prop('disabled', true);
	}
	else {
		$("#compareNowBtn").addClass("disabled");
		$("#compareNowBtn").addClass("popup-compare-btn");
		$('#compareNowBtn').prop('disabled', false);

	}
	RemoveCardFromDrawer();

});


// Close Warning Modal
$(".modal-ok-btn").on("click", (function () {
	$("#modal_compare4thCard").css({
		display: "none"
	})
}
));

// Remove card from compare drawer on click of close
function RemoveCardFromDrawer() {

	$(".compare-close-icon-item").on("click", (function () {
		cardName = $(this).closest(".item.card").find(".category-title").clone().children().remove().end().text().trim();
		$('[name="compareCardCheckboxCat"]:checked').each(function () {
			if ($(this).closest(".compare-card").find(".category-title").clone().children().remove().end().text().trim() == cardName) {
				$(this).prop("checked", false);
			}
		});
		$(this).closest(".item.card").empty().append(removeCard);

		// Activate or Deactivate Compare Button
		checkedCardLength = $('[name="compareCardCheckboxCat"]:checked').length;
		if (checkedCardLength > 1) {
			$("#compareNowBtn").removeClass("disabled");
			$("#compareNowBtn").removeClass("popup-compare-btn");
			$('#compareNowBtn').prop('disabled', true);
		}
		else {
			$("#compareNowBtn").addClass("disabled");
			$("#compareNowBtn").addClass("popup-compare-btn");
			$('#compareNowBtn').prop('disabled', false);
		}
		if (checkedCardLength == 0) {
			$("#compare-card-section").removeClass("active");
			$(".item.card").each(function () {
				$(this).empty().append(removeCard);
			});
		}
	}
	));
}


// Pass data to conttroller
$("#compareNowBtn").on("click", (function () {
	if (!($(this).hasClass("disabled"))) {
		cardName = "";
		Title = [];
		// Title = ["SpiceJet Axis Bank Voyage Black Credit Card", "Neo Credit Card", "Axis bank magnus credit card"];

		$(".select-card-to-compare .item.card").each(function () {
			cardName = $(this).find(".category-title").text().trim().replace(/\s+/g, ' ');
			Title.push(cardName);
		});

		//For Safari
		let newTab = window.open("about:blank");

		$.ajax({
			type: "POST",
			url: window.location.pathname.replace(/\/+$/, '') + '/StoreData',
			data: { 'ComparedTitles': Title },
			async: true,
			success: function () {
				// For Safari
				newTab.location.href = "/cards/credit-card/compare-credit-cards#cardToCompare";
			},
			error: function () {
				alert("Error while sending data.");
				setTimeout(function () {

					window.open("/cards/credit-card/compare-credit-cards#cardToCompare", "_blank");
				}, 150
				)
			}
		});

	}
}
));


// Closing the Modal on Compare Page
$("#modal_compareCard .close-button").click((function () {
	// $('.compare-card-flex').animate({ scrollTop: 0 }, 500);

	//For Replace Modal - Selected card will be replaced in the same position 
	if ($(".compare-card-flex.scroll-slider").hasClass("Replace-Section")) {
		MainTitle = [];

		$(".select-card-to-compare .item.card").each(function () {
			let slotTitle = $(this).find(".category-title").text().trim().replace(/\s+/g, ' ');
			MainTitle.push(slotTitle);
		});
		$("input[name='compareCardsCheckbox']").each(function () {
			let cardTitle = $(this).closest(".compare-card").find(".category-title").text().trim();
			if (MainTitle.includes(cardTitle)) {
				$(this).prop("checked", true);
			}

		});
	}


	$(this).closest(".modalWrapper").hide()

	// On click of replace and then close modal without selecting new card for replacement
	cardTitles = [];
	let allHaveClass = $(".item.card").toArray().every(card =>
		$(card).find(".card-container").hasClass("card-compare")
	);

	if (!allHaveClass) {
		$(".compare-card-flex .compare-card").find("input[type='checkbox']").prop("checked", false);
		// return; // Stop execution if modal is shown
	}


	//Clear All Filters
	$("#search").val(""); // Clear search input
	$("#selectCategory").val([]); // Clear category selection
	$("#selectCategory")[0].sumo.unSelectAll();
	$("#selectCategory")[0].sumo.reload();
	$(".pills-list").empty();



	checkedCardLength = $('[name="compareCardsCheckbox"]:checked').length;
	filterCards();

	// Enable / Disable Compare Button
	if (checkedCardLength > 1) {
		$("#modal_compareCard .CompareCards").removeClass("disabled");
		$("#modal_compareCard .CompareCards").removeClass("popup-compare-btn");
		$('#modal_compareCard .CompareCards').prop('disabled', true);
	}
	else {
		$("#modal_compareCard .CompareCards").addClass("disabled");
		$("#modal_compareCard .CompareCards").addClass("popup-compare-btn");
		$('#modal_compareCard .CompareCards').prop('disabled', false);

	}

}));



// MAIN Functionality for Adding Card or Replacing Card
function ModalToggles() {
	$(".modal-toggles").on("click", (function (e) {
		e.preventDefault();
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


		//Check if Add Or Replace is clicked
		var buttonText = $(this).text().trim();


		//Replace Button Functionality
		if (buttonText == "Replace") {

			$(".compare-card-flex.scroll-slider").addClass("Replace-Section");
			$('.modal-pills-btn').hide();

			replaceTitle = $(this).closest(".item.card").find(".category-title").text().trim().replace(/\s+/g, ' ');

			cardTitles = [];

			// For Mobile - Replace
			if ($(window).width() < 1024) {
				$('.select-card-to-compare .owl-item .category-title').each(function () {
					let $item = $(this).closest('.owl-item'); // Get the closest .owl-item

					if (!$item.hasClass("cloned")) { // Check if this specific item is not cloned
						let selectedTitle = $(this).text().trim().replace(/\s+/g, ' ');

						if (!cardTitles.includes(selectedTitle)) {
							cardTitles.push(selectedTitle);
						}
					}
				});
			}
			else {

				// For Desktop - Replace
				$('.select-card-to-compare .category-title').each(function () {
					let selectedTitle = $(this).text().trim().replace(/\s+/g, ' ');
					if (!cardTitles.includes(selectedTitle)) {
						cardTitles.push(selectedTitle);
					}
				});
			}

			//Add Card Checked on first load in the modal
			$(".compare-card-flex .compare-card").each(function () {
				let listCardTitle = $(this).find(".category-title").text().trim().replace(/\s+/g, ' ');
				let checkbox = $(this).find("input[type='checkbox']");

				if (cardTitles.includes(listCardTitle)) {
					checkbox.prop("checked", true);
					checkedCards.push({ title: listCardTitle, element: $(this) });
				} else {
					checkbox.prop("checked", false);
					uncheckedCards.push($(this));
				}
			});

			// Sort checked cards based on cardTitles order
			checkedCards.sort((a, b) => cardTitles.indexOf(a.title) - cardTitles.indexOf(b.title));

			var CheckedLength = $("input[name='compareCardsCheckbox']:checked").length;

			// hide the card that needs to be replaced, also hide checked cards
			$("input[name='compareCardsCheckbox']:checked").each(function () {
				let cardTitle = $(this).closest(".compare-card").find(".category-title").text().trim().replace(/\s+/g, ' ');
				$(this).closest(".compare-card").css("display", "none");
				if (cardTitle === replaceTitle) {
					$(this).closest(".compare-card").addClass("hideCard")
					$(this).prop("checked", false);
				}
				else {
					$(this).closest(".compare-card").removeClass("hideCard")
				}

			});


			// Hide checked cards while keeping the replaced card hidden

			// replaceMode = true; // Activate replace mode
			// filterCards();

		}
		else {

			//ADD CARD FUNCTIONALITY

			cardTitles = [];
			$(".compare-card-flex.scroll-slider").removeClass("Replace-Section");
			$('.modal-pills-btn').show();

			$(".compare-card-flex .compare-card").each(function () {
				$(this).css({
					display: "flex"
				})
			});


			// For Mobile - Add Card
			if ($(window).width() < 1024) {
				$('.select-card-to-compare .owl-item .category-title').each(function () {
					let $item = $(this).closest('.owl-item'); // Get the closest .owl-item

					if (!$item.hasClass("cloned")) { // Check if this specific item is not cloned
						let selectedTitle = $(this).text().trim().replace(/\s+/g, ' ');

						if (!cardTitles.includes(selectedTitle)) {
							cardTitles.push(selectedTitle);
						}
					}
				});
			}
			else {

				// for Desktop - Add Card
				$('.select-card-to-compare .category-title').each(function () {
					let selectedTitle = $(this).text().trim().replace(/\s+/g, ' ');
					if (!cardTitles.includes(selectedTitle)) {
						cardTitles.push(selectedTitle);
					}
				});
			}

			// Show checked cards in Modal
			$(".compare-card-flex .compare-card").each(function () {
				let listCardTitle = $(this).find(".category-title").text().trim().replace(/\s+/g, ' ');
				let checkbox = $(this).find("input[type='checkbox']");

				if (cardTitles.includes(listCardTitle)) {
					checkbox.prop("checked", true);
					checkedCards.push({ title: listCardTitle, element: $(this) });
				} else {
					checkbox.prop("checked", false);
					uncheckedCards.push($(this));
				}
			});

			// Sort checked cards based on cardTitles order
			checkedCards.sort((a, b) => cardTitles.indexOf(a.title) - cardTitles.indexOf(b.title));

			// Append sorted checked cards first, then unchecked cards
			$(".compare-card-flex").append(checkedCards.map(card => card.element)).append(uncheckedCards);
			checkedCardLength = $('[name="compareCardsCheckbox"]:checked').length;
			if (checkedCardLength > 1) {
				$("#modal_compareCard .CompareCards").removeClass("disabled");
				$("#modal_compareCard .CompareCards").removeClass("popup-compare-btn");
				$('#modal_compareCard .CompareCards').prop('disabled', true);
			}
			else {
				$("#modal_compareCard .CompareCards").addClass("disabled");
				$("#modal_compareCard .CompareCards").addClass("popup-compare-btn");
				$('#modal_compareCard .CompareCards').prop('disabled', false);

			}
			updatePills();
		}

	}
	))
}
ModalToggles();


$(window).click((function (e) {
	$(e.target).hasClass("modalWrapper") && $(".modalWrapper").fadeOut()
}
)),
	$(document).keydown((function (e) {
		27 == e.keyCode && $(".close-button").trigger("click")
	}
	))




// Uncheck the card when "icon-close" is clicked
$(document).on("click", ".select-card-to-compare .icon-close", function () {
	let cardContainer = $(this).closest(".card-container");
	// let mobOwl = $(this).closest(".owl-item.cloned");
	// let mobCardContainer = mobOwl.find(".card-container");
	let cardItem = cardContainer.closest(".item.card");
	let removedTitle = cardContainer.find(".category-title").text().trim().replace(/\s+/g, ' ');



	// Remove Content on removing the card
	if (cardItem.hasClass("content-1")) {
		$(".compare-card-table-slider .content-1 .item-content").empty();
	} else if (cardItem.hasClass("content-2")) {
		$(".compare-card-table-slider .content-2 .item-content").empty();

	} else if (cardItem.hasClass("content-3")) {
		$(".compare-card-table-slider .content-3 .item-content").empty();
	}

	// Find the matching checkbox in .compare-card-flex and uncheck it
	$("input[name='compareCardsCheckbox']:checked").each(function () {
		let listCardTitle = $(this).closest(".compare-card").find(".category-title").text().trim().replace(/\s+/g, ' ');
		if (listCardTitle === removedTitle) {
			$(this).prop("checked", false);
		}
	});

	MainTitle = [];
	if ($(window).width() < 1024) {
		$('.select-card-to-compare .owl-item .category-title').each(function () {
			let slotTitle = $(this).text().trim().replace(/\s+/g, ' ');
			if(slotTitle == removedTitle){
				$(this).closest(".card-container").remove();
			}

		});


	}
	else {

		// For Desktop - Replace
		$('.select-card-to-compare .category-title').each(function () {
			let slotTitle = $(this).text().trim().replace(/\s+/g, ' ');
			if (!MainTitle.includes(slotTitle)) {
				MainTitle.push(slotTitle);
			}
		});
		cardContainer.remove();
	}

	// Remove the card visually
	// mobCardContainer.remove();
	//compareCardSlider();
	customAccordHandler();

	//clearItemContent();

});

function clearItemContent() {
	// Clear the original item
	//$('.owl-item:not(.cloned)').eq(itemIndex).empty();
	// Refresh clones to match
	$('.compare-card-slider').trigger('refresh.owl.carousel');
	refreshClonesContent();
}
function updatePills() {
	let $pillsList = $(".pills-list");
	$pillsList.empty(); // Clear existing pills

	$("input[name='compareCardsCheckbox']:checked").each(function () {
		let cardTitle = $(this).closest(".compare-card").find(".category-title").text().trim();

		let pill = `<li class="pills-item" data-title="${cardTitle}">
						${cardTitle} <span class="icon icon-close"></span>
					</li>`;
		$pillsList.append(pill);
		if ($("input[name='compareCardsCheckbox']:checked").length > 3) {
			return false;
		}
	});
	checkedCardLength = $('[name="compareCardsCheckbox"]:checked').length;
	if (checkedCardLength > 1) {
		$("#modal_compareCard .CompareCards").removeClass("disabled");
		$("#modal_compareCard .CompareCards").removeClass("popup-compare-btn");
		$('#modal_compareCard .CompareCards').prop('disabled', true);
	}
	else {
		$("#modal_compareCard .CompareCards").addClass("disabled");
		$("#modal_compareCard .CompareCards").addClass("popup-compare-btn");
		$('#modal_compareCard .CompareCards').prop('disabled', false);

	}
}


//Filter Function in Modal
function filterCards() {
	// $('.compare-card-flex').animate({ scrollTop: 0 }, 500);
	let searchText = $("#search").val().toLowerCase();
	let selectedCategories = $("#selectCategory").val() || []; // Get selected categories
	let hasCategoryFilter = selectedCategories.length > 0;
	let visibleCards = 0; // Track how many cards match the criteria
	let checkedCards = [];
	let otherCards = [];

	$(".compare-card").each(function () {
		let card = $(this);
		let cardTitle = card.find(".category-title").text().trim().replace(/\s+/g, ' ').toLowerCase();
		let categories = card.find(".category-link").text().trim().replace(/\s+/g, ' ').split("|").map(c => c.trim());
		let isChecked = card.find('[name="compareCardsCheckbox"]').is(":checked");

		let matchesSearch = cardTitle.includes(searchText);
		let matchesCategory = !hasCategoryFilter || categories.some(category => selectedCategories.includes(category));


		if (isChecked) {
			checkedCards.push(card); // Always show checked cards first
		} else if (matchesSearch && matchesCategory && !isChecked) {
			$(".hideCard").css("display", "none");
			otherCards.push(card);
			visibleCards++;
		}
	});
	$(".compare-card").css("display", "none");

	// Show checked cards first
	if ($(".compare-card-flex.scroll-slider").hasClass("Replace-Section")) {
		checkedCards.forEach(card => card.css("display", "none"));
	}
	else {
		checkedCards.forEach(card => card.css("display", "flex"));
	}

	// Show filtered cards after checked ones
	otherCards.forEach(card => card.css("display", "flex"));
	//$(".hideCard").css("display", "none");

	// Remove existing "No Matches" message
	$(".no-matches-found").remove();

	// Show message if no cards match
	if (visibleCards === 0) {
		let appendHTML = `
            <section class="no-matches-found">
                <div class="container">
                    <div class="content-wrapp mb-8">
                        <div class="flex img-wrapp justify-center">
                            <img alt="No Matches Found" class="lazy" 
                                data-src="/images/default-source/faq/no-matches-found.png" 
                                height="72" loading="lazy" 
                                src="/images/default-source/faq/no-matches-found.png" 
                                title="No Matches Found" width="72">
                        </div>
                        <div class="content text-center">
                            <h2 class="content-heading">No cards available for the selected category</h2>
                        </div>
                    </div>
                </div>
            </section>
        `;
		$(".compare-card-flex").after(appendHTML);
		sumoselectColor();
		setTimeout((function () {
			sumoselectColor();
		}
		), 50)
	}
}

// Trigger filtering when search input or category selection changes
$("#search").on("keyup", function () {
	filterCards();
	$('.compare-card-flex').animate({ scrollTop: 0 }, 500);
});

// Trigger when category is selected
$("#selectCategory").on("change", function () {
	filterCards();
	$('.compare-card-flex').animate({ scrollTop: 0 }, 500);
	sumoselectColor();
	setTimeout((function () {
		sumoselectColor();
	}
	), 50)
});


// Remove pill on click and uncheck the checkbox
$(document).on("click", ".pills-item .icon-close", function () {
	let titleToRemove = $(this).parent().attr("data-title");

	// Uncheck the corresponding checkbox
	$("input[name='compareCardsCheckbox']").each(function () {
		let cardTitle = $(this).closest(".compare-card").find(".category-title").text().trim();
		if (cardTitle === titleToRemove) {
			$(this).prop("checked", false);
		}
	});

	updatePills(); // Refresh pills
});


//Clear Filters
$(document).on("click", ".clearFilters", function () {
	//if ($(".checkbox1").length) {
	//	$(".checkbox1").removeClass("checkbox1");

	//}//added by Srujan 1 email bug
	//$(".pills-list .pills-item").empty();//added by Srujan 1 email bug
	//$(".card-container.card-compare").remove();//added by Srujan 1 email bug
	$("#search").val(""); // Clear search input
	$("#selectCategory").val([]); // Clear category selection
	$("#selectCategory")[0].sumo.unSelectAll();
	$("#selectCategory")[0].sumo.reload();
	filterCards();
});

$(window).click(function (event) {
	if ($(event.target).hasClass('modalWrapper')) {
		closeAction();
	}
});


$(document).on("change", '[name="compareCardsCheckbox"]', function () {

	// Replace the card after selecting new card from modal
	if ($(".compare-card-flex.scroll-slider").hasClass("Replace-Section")) {
		const element = document.querySelector('#cardToCompare');
		const offsetTop = element.offsetTop;
		window.scrollTo({
			top: offsetTop,
			behavior: 'smooth'
		});
		Title = [];
		MainTitle = [];

		// For Mobile - Replace
		if ($(window).width() < 1024) {
			$('.select-card-to-compare .owl-item .category-title').each(function () {
				let $item = $(this).closest('.owl-item'); // Get the closest .owl-item

				if (!$item.hasClass("cloned")) { // Check if this specific item is not cloned
					let slotTitle = $(this).text().trim().replace(/\s+/g, ' ');

					if (!MainTitle.includes(slotTitle)) {
						MainTitle.push(slotTitle);
					}
				}
			});
		}
		else {

			// For Desktop - Replace
			$('.select-card-to-compare .category-title').each(function () {
				let slotTitle = $(this).text().trim().replace(/\s+/g, ' ');
				if (!MainTitle.includes(slotTitle)) {
					MainTitle.push(slotTitle);
				}
			});
		}

		// $(".select-card-to-compare .item.card").each(function () {
		// 	let slotTitle = $(this).find(".category-title").text().trim().replace(/\s+/g, ' ');
		// 	MainTitle.push(slotTitle);
		// });
		$('[name="compareCardsCheckbox"]:checked').each(function () {
			cardName = $(this).closest(".compare-card").find(".category-title").text().trim().replace(/\s+/g, ' ');
			Title.push(cardName);

		});
		$('[name="compareCardsCheckbox"]').each(function () {
			$(this).closest(".compare-card").removeClass("hideCard")
		});

		MainTitle = MainTitle.map(title => title === replaceTitle ? null : title);

		Title = MainTitle.map(title => title === null ? (Title.find(t => !MainTitle.includes(t)) || null) : title);


		AjaxFunction(Title);
		// Mob Owl Carousel
		// compareCardSlider();
		// customAccordHandler();

	}
	// If checked value is more than 4
	checkedCardLength = $('[name="compareCardsCheckbox"]:checked').length;

	if (checkedCardLength > 3) {
		$("#modal_compare4thCard").css({
			display: "block"
		})
		$(this).prop("checked", false);
	}
	if (checkedCardLength <= 3) {
		updatePills();
	}
	if (checkedCardLength > 1) {
		$("#modal_compareCard .CompareCards").removeClass("disabled");
		$("#modal_compareCard .CompareCards").removeClass("popup-compare-btn");
		$('#modal_compareCard .CompareCards').prop('disabled', true);
	}
	else {
		$("#modal_compareCard .CompareCards").addClass("disabled");
		$("#modal_compareCard .CompareCards").addClass("popup-compare-btn");
		$('#modal_compareCard .CompareCards').prop('disabled', false);

	}
	filterCards();




});

function closeAction() {

	//$('.modal-content').hide();
	$("#search").val(""); // Clear search input
	$("#selectCategory").val([]); // Clear category selection
	$("#selectCategory")[0].sumo.unSelectAll();
	$("#selectCategory")[0].sumo.reload();
	filterCards();
	checkedCardLength = $('[name="compareCardsCheckbox"]:checked').length;
	if (checkedCardLength > 1) {
		$("#modal_compareCard .CompareCards").removeClass("disabled");
		$("#modal_compareCard .CompareCards").removeClass("popup-compare-btn");
		$('#modal_compareCard .CompareCards').prop('disabled', true);
	}
	else {
		$("#modal_compareCard .CompareCards").addClass("disabled");
		$("#modal_compareCard .CompareCards").addClass("popup-compare-btn");
		$('#modal_compareCard .CompareCards').prop('disabled', false);

	}

	$('#modal_compareCard').hide();
	compareCardSlider();
}

// Compare Functionality on Modal
$("#modal_compareCard .CompareCards").on("click", (function () {
	if (!($(this).hasClass("disabled"))) {

		$('.compare-card-flex').animate({ scrollTop: 0 }, 500);

		// setTimeout((function () {
		// }
		// ), 2000)

		const element = document.querySelector('#cardToCompare');
		const offsetTop = element.offsetTop;
		window.scrollTo({
			top: offsetTop,
			behavior: 'smooth'
		});
		cardName = "";
		Title = [];
		// Title = ["SpiceJet Axis Bank Voyage Black Credit Card", "Neo Credit Card", "Axis bank magnus credit card"];

		$('[name="compareCardsCheckbox"]:checked').each(function () {
			cardName = $(this).closest(".compare-card").find(".category-title").text().trim().replace(/\s+/g, ' ');
			Title.push(cardName);
		});


		AjaxFunction(Title);

		// Mob Owl Carousel
		//compareCardSlider();
		// customAccordHandler();
		//sumoselectColor();
	}
}


));

// Ajax Functionality for appending data to cards
function AjaxFunction(Title) {
	$.ajax({
		type: "POST",
		url: window.location.pathname.replace(/\/+$/, '') + '/GetComparedData',
		data: { Title: Title },
		async: false,
		success: function (response) {
			console.log(response);
			var compareData = response.data;
			var appendHtml = "";
			closeAction();


			//1st Card
			appendHtml += ` 
			<div class="item card content-1">
							   <a href="#" title="Select card to compare" data-target="#modal_compareCard" class="card-compare flex flex-col items-center modal-toggles">
								   <span class="icon icon-plus-circle-fill"></span>
								   <p class="section-desc text-center">Add Card to Compare</p>
							   </a>`

			if (compareData[0] != null) {
				let title = compareData[0].Title // Example: "Kwik Axis Bank Credit Card"
				let parts = title.split(" Credit Card");
				let cardMainName = parts[0]; // Always "Credit Card"
				appendHtml += ` 
			
			<div class="card-container card-compare">
					<button class="remove-card"><span class="icon icon-close"></span></button>
					<div class="category-list-wrap">
					
					<h3 class="category-title">
					${cardMainName}
					<p class="category-title-inner">Credit Card</p>
					</h3>
					<a href="#" rel="nofollow" title="" class="card-img-wrap">
							<picture>
								<source data-srcset="${compareData[0].Logo_Webp_Image}" type="image/webp">
								<img src="${compareData[0].Logo_Webp_Image}" alt="" title="" width="124" height="78">
							</picture>
						</a>
					</div>
					<div class="btn-wrap">
						<button class="btn btn-secondary modal-toggles" data-target="#modal_compareCard">Replace</button>
						<a href="${compareData[0].Button1.href}" class="btn btn-primary">Apply Now</a>
					</div>
				</div>
				     `
			}
			appendHtml += '</div>'

			//2nd Card
			appendHtml += ` 
			<div class="item card content-2">
							   <a href="#" title="Select card to compare" data-target="#modal_compareCard" class="card-compare flex flex-col items-center modal-toggles">
								   <span class="icon icon-plus-circle-fill"></span>
								   <p class="section-desc text-center">Add Card to Compare</p>
							   </a>`
			if (compareData[1] != null) {
				let title = compareData[1].Title // Example: "Kwik Axis Bank Credit Card"
				let parts = title.split(" Credit Card");
				let cardMainName = parts[0];
				appendHtml += `
				  <div class="card-container card-compare">
					<button class="remove-card"><span class="icon icon-close"></span></button>
					<div class="category-list-wrap">
					
					<h3 class="category-title">
					${cardMainName}
					<p class="category-title-inner">Credit Card</p>
					</h3>

					   
						<a href="#" rel="nofollow" title="" class="card-img-wrap">
							<picture>
								<source data-srcset="${compareData[1].Logo_Webp_Image}" type="image/webp">
								<img src="${compareData[1].Logo_Webp_Image}" alt="" title="" width="124" height="78">
							</picture>
						</a>
					</div>
					<div class="btn-wrap">
						<button class="btn btn-secondary modal-toggles" data-target="#modal_compareCard">Replace</button>
						<a href="${compareData[1].Button1.href}" class="btn btn-primary">Apply Now</a>
					</div>
				</div>`
			}
			appendHtml += '</div>'



			//3rd Card
			appendHtml += ` 
			<div class="item card content-3">
							   <a href="#" title="Select card to compare" data-target="#modal_compareCard" class="card-compare flex flex-col items-center modal-toggles">
								   <span class="icon icon-plus-circle-fill"></span>
								   <p class="section-desc text-center">Add Card to Compare</p>
							   </a>`
			if (compareData[2] != null) {
				let title = compareData[2].Title // Example: "Kwik Axis Bank Credit Card"
				let parts = title.split(" Credit Card");
				let cardMainName = parts[0];
				appendHtml += `	 
			<div class="card-container card-compare ">
					<button class="remove-card"><span class="icon icon-close"></span></button>
					<div class="category-list-wrap">
					
					<h3 class="category-title">
					${cardMainName}
					<p class="category-title-inner">Credit Card</p>
					</h3>
						<a href="#" rel="nofollow" title="" class="card-img-wrap">
							<picture>
								<source data-srcset="${compareData[2].Logo_Webp_Image}" type="image/webp">
								<img src="${compareData[2].Logo_Webp_Image}" alt="" title="" width="124" height="78">
							</picture>
						</a>
					</div>
					<div class="btn-wrap">
						<button class="btn btn-secondary modal-toggles" data-target="#modal_compareCard">Replace</button>
						<a href="${compareData[2].Button1.href}" class="btn btn-primary">Apply Now</a>
					</div>
				</div>`
			}
			appendHtml += '</div>'

			$(".select-card-to-compare").empty().append(appendHtml);



			appendHtml = "";
			appendHtml += `
 
             <div class="py-6 bg-white px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 activeaccord">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Joining Fee</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content active">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
							 ${compareData[0] != null ? compareData[0].JoiningFeesContent : ""}
                             </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
							 ${compareData[1] != null ? compareData[1].JoiningFeesContent : ""}
                             </div>
                         </div>
                         <div class="item content-3">
                             <div class="item-content">
							 ${compareData[2] != null ? compareData[2].JoiningFeesContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
             <div class="py-6 bg-light-pink px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 activeaccord">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Annual Fee</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content active">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
							 ${compareData[0] != null ? compareData[0].AnnualFeesContent : ""}
                                 </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
                                    ${compareData[1] != null ? compareData[1].AnnualFeesContent : ""}
                             </div>
                         </div>
                         <div class="item content-3">
                             <div class="item-content">
                                     ${compareData[2] != null ? compareData[2].AnnualFeesContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
             <div class="py-6 bg-white px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 activeaccord">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Annual Fee Waiver</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content active">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
							 ${compareData[0] != null ? compareData[0].AnnualFeeWaiverContent : ""}
                             </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
                                  ${compareData[1] != null ? compareData[1].AnnualFeeWaiverContent : ""}
                             </div>
                         </div>
                         <div class="item content-3">
                             <div class="item-content">
							 ${compareData[2] != null ? compareData[2].AnnualFeeWaiverContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
             <div class="py-6 bg-light-pink px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 activeaccord">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Welcome Benefits</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content active">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
							 ${compareData[0] != null ? compareData[0].WelcomeBenefitsContent : ""}
                             </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
                                   ${compareData[1] != null ? compareData[1].WelcomeBenefitsContent : ""}
                             </div>
                         </div>
                         <div class="item content-3">
                             <div class="item-content">
                                  ${compareData[2] != null ? compareData[2].WelcomeBenefitsContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
             <div class="py-6 bg-white px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 activeaccord ">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Reward structure</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content active">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
                                   ${compareData[0] != null ? compareData[0].RewardStructureContent : ""}
                             </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
							 ${compareData[1] != null ? compareData[1].RewardStructureContent : ""}
                             </div>
                         </div>
                         <div class="item content-3">
                             <div class="item-content">
							 ${compareData[2] != null ? compareData[2].RewardStructureContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
             <div class="py-6 bg-light-pink px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 ">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Fuel Surcharge</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
                               ${compareData[0] != null ? compareData[0].FuelSurchargeContent : ""}
                             </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
                              ${compareData[1] != null ? compareData[1].FuelSurchargeContent : ""}
                             </div>
                         </div>
                         <div class="item content-3">
                             <div class="item-content">
							 ${compareData[2] != null ? compareData[2].FuelSurchargeContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
             <div class="py-6 bg-white px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 ">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Airport lounge access</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
							 ${compareData[0] != null ? compareData[0].LoungeAccessContent : ""}
                             </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
							 ${compareData[1] != null ? compareData[1].LoungeAccessContent : ""}
                             </div>
                         </div>
                         <div class="item content-3">
                             <div class="item-content">
							 ${compareData[2] != null ? compareData[2].LoungeAccessContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
             <div class="py-6 bg-light-pink px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 ">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Entertainment</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
							 ${compareData[0] != null ? compareData[0].EntertainmentContent : ""}
                             </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
                             ${compareData[1] != null ? compareData[1].EntertainmentContent : ""}
                             </div>
                         </div>
                         <div class="item content-3">
                             <div class="item-content">
                             ${compareData[2] != null ? compareData[2].EntertainmentContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
             <div class="py-6 bg-white px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 ">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Dining delight</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
							 ${compareData[0] != null ? compareData[0].DiningDelightContent : ""}
                             </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
							 ${compareData[1] != null ? compareData[1].DiningDelightContent : ""}
                             </div>
                         </div>
                         <div class="item content-3">
                             <div class="item-content">
							 ${compareData[2] != null ? compareData[2].DiningDelightContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
             <div class="py-6 bg-light-pink px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 ">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Insurance benefits</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
                             ${compareData[0] != null ? compareData[0].InsuranceBenefitsContent : ""}
                             </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
                             ${compareData[1] != null ? compareData[1].InsuranceBenefitsContent : ""}
                             </div>
                         </div>
                         <div class="item">
                             <div class="item-content content-3">
							 ${compareData[2] != null ? compareData[2].InsuranceBenefitsContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
             <div class="py-6 bg-white px-7 accord-item dark:bg-dark-2 md:py-8 md:px-10 ">
                 <button class="flex justify-between w-full text-left faq-btn md:items-center">
                     <h3 class="mr-2 text-base font-semibold text-dark accord-title dark:text-white sm:text-lg md:text-xl lg:text-2xl">Other benefits</h3><span class="accord-arrow-icon icon icon-accord-arrow border-primary text-primary inline-flex h-8 w-full items-center justify-center rounded-full border-2 text-lg font-semibold max-w-[32px]"></span>
                 </button>
                 <div class="faq-content">
                     <div class="compare-card-table-slider">
                         <div class="item content-1">
                             <div class="item-content">
							 ${compareData[0] != null ? compareData[0].OtherBenefitsContent : ""}
                             </div>
                         </div>
                         <div class="item bx-light-pink content-2">
                             <div class="item-content">
                               ${compareData[1] != null ? compareData[1].OtherBenefitsContent : ""}
                             </div>
                         </div>
                         <div class="item content-3">
                             <div class="item-content">
                               ${compareData[2] != null ? compareData[2].OtherBenefitsContent : ""}
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
        `

			$(".new-accord-wrap .accord-list").empty().append(appendHtml);

			compareCardSlider();
			customAccordHandler();
			sumoselectColor();
			setTimeout((function () {
				compareCardSlider();
				customAccordHandler();
				sumoselectColor();
			}
			), 1000)

			ModalToggles();
		},
		error: function (response) {
			alert("Error while sending data." + response.data);
		}
	});
} 
