$(document).ready(function () {
    const $lists = $(".tiered-tables ul.list-benefits");
    let maxItems = 0;

    // Determine the maximum number of <li> items in any <ul>
    $lists.each(function () {
        const itemCount = $(this).children("li").length;
        if (itemCount > maxItems) {
            maxItems = itemCount;
        }
    });

    // Loop through each <li> index
    for (let i = 0; i < maxItems; i++) {
        let maxHeight = 0;

        // Find the max height at index i
        $lists.each(function () {
            const $li = $(this).children("li").eq(i);
            $li.css("height", "auto"); // Reset height
            if ($li.length) {
                const height = $li.outerHeight();
                if (height > maxHeight) {
                    maxHeight = height;
                }
            }
        });

        // Set max height to all <li> at index i
        $lists.each(function () {
            const $li = $(this).children("li").eq(i);
            if ($li.length) {
                $li.css("height", `${maxHeight}px`);
            }
        });
    }
});
