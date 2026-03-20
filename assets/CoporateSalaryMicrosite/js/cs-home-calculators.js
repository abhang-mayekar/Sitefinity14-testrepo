$(document).ready(function () {
    calEMIvalHome();
    calEMIvalPl();
    carcalEMIval();
    rangesliders();

})

function rangesliders() {
    $("#emiloan .range-control").each(function () {
        parseFloat($(this).parents(".range-wrap").find(".range-control").attr("min")), parseFloat($(this).parents(".range-wrap").find(".range-control").attr("max"));
        $(this)
            .rangeslider({
                polyfill: !1,
                onSlideEnd: function () {
                    $(".form-wrap").find(".input-wrap").removeClass("focusState");
                    var errorsInTab = $(this).closest(".range-main-wrap").find(".error").length;
                    if (errorsInTab === 0) {
                        calEMIvalPl();
                        calEMIvalHome();
                        carcalEMIval();
                    }
                },
            })
            .on("input", function () {
                $(this).parents(".range-main-wrap").find(".form-control-input").val(this.value).trigger("change"),
                    $(this).parents(".form-wrap").find(".input-wrap").removeClass("focusState"),
                    $(this).parents(".range-main-wrap").find(".input-wrap").addClass("focusState"),
                    $(this).parents(".range-main-wrap").find(".input-wrap").removeClass("error");
            });
    }),

        $(document).on('keydown', '.form-control-input', function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
            }
        });
    $(".form-control-input").on("blur", function () {
        var amtMin = parseFloat($(this).parents(".range-main-wrap").find(".range-control").attr("min")),
            amtMax = parseFloat($(this).parents(".range-main-wrap").find(".range-control").attr("max")),
            trigVal = $(this).val().replace(/,/g, "");

        if (amtMin > trigVal) {
            $(this).val(amtMin).trigger("input");
            $(this).parents(".range-main-wrap").find(".range-control").val(amtMin).trigger("change")
        } else if (amtMax < trigVal) {
            $(this).val(amtMax).trigger("input");
            $(this).parents(".range-main-wrap").find(".range-control").val(amtMax).trigger("change")
        } else {
            $(this).parents(".range-main-wrap").find(".range-control").val(trigVal).trigger("change")
        }
        calEMIvalPl();
        calEMIvalHome();
        carcalEMIval();
    }),
        $(".form-control-input").on("focus", function () {
            $(this).parents(".form-wrap").find(".input-wrap").removeClass("focusState"), $(this).parents(".range-main-wrap").find(".input-wrap").addClass("focusState");
        }),
        $(".form-control-input").on("blur", function () {
            $(".form-wrap").find(".input-wrap").removeClass("focusState");
        });
}

/** Personal Loan Calculator ****/

function calEMIvalPl() {
    var loanAmt = $("#pl_loan_amount").val().replace(/,/g, "");
    var mon = $("#tenure").val();
    var int_rate = $("#interest_rate").val().replace("%", "");

    var v = calculate_emi1(loanAmt, int_rate, mon, 0);
    var totalPayable = v.emi * mon;
    var totalInterest = totalPayable - loanAmt;

    $('#prEMIAmt').text(dispNum(v.emi));
    $('#totalPayAmt2').text(dispNum(totalPayable));
    $('#intrAmt').text(dispNum(totalInterest));

    chartDonut(loanAmt, totalInterest);
}

$('#pl_loan_amount, #interest_rate, #tenure').on('change', function () {
    calEMIvalPl();
});

//Loan amount
$('#pl_loan_amount').on('change', function () {

    if ($('#pl_loan_amount').val() > 4000000) {
        $('#pl_loan_amount').val('40,00,000');
    }

    if ($('#pl_loan_amount').val() < 50000) {
        $('#pl_loan_amount').val('50,000');
    }
    calEMIvalPl();
});

//Rate of interest
$('#interest_rate').on('change', function () {

    if ($('#interest_rate').val() > 22) {
        $('#interest_rate').val('22');
    }

    if ($('#interest_rate').val() < 9.99) {
        $('#interest_rate').val('9.99');
    }
    calEMIvalPl();
});

//Tenure
$('#tenure').on('change', function () {

    if ($('#tenure').val() > 84) {
        $('#tenure').val('84');
    }

    if ($('#tenure').val() < 12) {
        $('#tenure').val('12');
    }
    calEMIvalPl();
});

function dispNum(n) {
    var nStr = Math.round(n);
    nStr += '';
    x = nStr.split('.');
    x1 = x[0];
    x2 = x.length > 1 ? '.' + x[1] : '';
    var rgx = /(\d+)(\d{3})/;
    var z = 0;
    var len = String(x1).length;
    var num = parseInt((len / 2) - 1);

    while (rgx.test(x1)) {
        if (z > 0) {
            x1 = x1.replace(rgx, '$1' + ',' + '$2');
        } else {
            x1 = x1.replace(rgx, '$1' + ',' + '$2');
            rgx = /(\d+)(\d{2})/;
        }
        z++;
        num--;
        if (num == 0) {
            break;
        }
    }
    return x1 + x2;
}

function calculate_emi1(princ, intr, months, procFee) {
    var i = intr / 12 / 100;
    var result = {};
    result.emi = princ * i / (1 - (Math.pow(1 / (1 + i), months)));
    result.processingFee = procFee * princ / 100;
    result.totalIntrest = result.emi * months - princ;
    result.totalPayment = result.emi * months;
    result.quaterAmt = princ / 4;
    result.q1 = 0;
    result.q2 = 0;
    result.q3 = 0;
    result.q4 = 0;
    var x = result.totalPayment;
    result.row = new Array();
    result.anual = new Array();
    result.row[0] = {};
    result.row[0].os = x;
    result.row[0].pb = princ;
    result.row[0].ip = princ * i;
    result.row[0].pp = result.emi - result.row[0].ip;
    var pos = 1;
    while (x > 0) {

        x = x - result.emi;
        result.row[pos] = {}
        result.row[pos].os = result.row[pos - 1].os - result.emi;
        result.row[pos].pb = result.row[pos - 1].pb - result.emi + result.row[pos - 1].ip;
        result.row[pos].ip = result.row[pos].pb * i;
        result.row[pos].pp = result.emi - result.row[pos].ip;

        if (result.q1 == 0 && result.row[pos].pb < result.quaterAmt * 3) {
            result.q1 = pos;
        }
        if (result.q2 == 0 && result.row[pos].pb < result.quaterAmt * 2) {
            result.q2 = pos - result.q1;
        }
        if (result.q3 == 0 && result.row[pos].pb < result.quaterAmt) {
            result.q3 = pos - result.q2 - result.q1;
        }
        if (result.q4 == 0 && result.row[pos].pb < 0) {
            result.q4 = pos - result.q3 - result.q2 - result.q1;
        }

        pos = pos + 1;

    }
    var tempIP = 0;
    var tempPP = 0;
    for (i = 0; i < result.row.length - 1; i++) {
        tempIP = tempIP + result.row[i].ip;
        tempPP = tempPP + result.row[i].pp;
        if ((i + 1) % 12 == 0) {
            var posYear = parseInt(i / 12);
            result.anual[posYear] = {};
            result.anual[posYear].ip = tempIP;
            result.anual[posYear].pb = result.row[posYear * 12].pb;

            result.anual[posYear].pp = tempPP;

            tempIP = 0;
            tempPP = 0;
        }
    }
    return result;
}

var myDonutChart = null;
let loanAmtGlobalPLEMI;
let intRateGlobalPLEMI;

function chartDonut(loanAmt, intRate) {
    // Store the values in global variables
    loanAmtGlobalPLEMI = loanAmt;
    intRateGlobalPLEMI = intRate;
    var htmlLegendPlugin = {
        id: "htmlLegend",
        afterUpdate(chart, args, options) {
            const ul = ((id) => {
                const legendContainer = document.getElementById(id);
                id = legendContainer.querySelector("ul");
                return id || (((id = document.createElement("ul"))), (id.classList.add("legend_list")), legendContainer.appendChild(id)), id;
            })(options.containerID);
            for (; ul.firstChild;) ul.firstChild.remove();
            const items = chart.options.plugins.legend.labels.generateLabels(chart);

            items.forEach((item, index) => {
                const li = document.createElement("li"),
                    boxSpan =
                        ((li.classList = "legends_li"),
                            (li.onclick = () => {
                                var type = chart.config["type"];
                                "pie" === type || "doughnut" === type ? chart.toggleDataVisibility(item.index) : chart.setDatasetVisibility(item.datasetIndex, !chart.isDatasetVisible(item.datasetIndex)),
                                    chart.update(); // Use chart.update() instead of myDonutChart.update()
                            }),
                            document.createElement("span")),
                    textContainer = ((boxSpan.style.background = item.fillStyle), (boxSpan.classList = "legend_box"), document.createElement("p")),
                    amountTextSpan = document.createElement("span"); // Create a new span element for amount text
                amountTextSpan.classList = "amounttext"; // Add the class name "amounttext" to the span element

                (textContainer.style.color = item.fontColor), (textContainer.classList = "legend_text"), (textContainer.style.textDecoration = item.hidden ? "line-through" : "");
                var text = document.createTextNode(item.text);

                textContainer.appendChild(amountTextSpan);
                textContainer.appendChild(text), li.appendChild(boxSpan), li.appendChild(textContainer), ul.appendChild(li);

                if (index === 0) {
                    amountTextSpan.textContent = dispNum(loanAmtGlobalPLEMI);
                    amountTextSpan.setAttribute('id', 'LoanAmountValuePLEMI');
                }
                if (index === 1) {
                    amountTextSpan.textContent = dispNum(intRateGlobalPLEMI);
                    amountTextSpan.setAttribute('id', 'intRateValuePLEMI');

                }
            });
        },
    };

    if (myDonutChart) {
        myDonutChart.data.datasets[0].data = [loanAmt, intRate];
        myDonutChart.update();
    } else {
        var ctx = document.getElementById('myDonutChart').getContext('2d');
        var data = {
            labels: ['Principal Amount', 'Interest Amount'],
            datasets: [{
                data: [loanAmt, intRate],
                backgroundColor: ['#C578D3', '#5CD6C8'],
                hoverBackgroundColor: ['#C578D3', '#5CD6C8'],
            }]
        };
        myDonutChart = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                cutout: "85%",
                locale: 'en-IN',
                tooltip: {
                    enabled: false,
                },
                plugins: {
                    legend: { display: false },
                    htmlLegend: { containerID: "legend" },
                    tooltip: {
                        backgroundColor: 'black', // Tooltip background color
                        borderColor: 'black',     // Border color
                        borderRadius: 10,       // Rounded corners
                        borderWidth: 1,         // Border width
                        bodyColor: 'white',     // Text color
                        displayColors: true,   // Hide color boxes inside tooltip
                        callbacks: {
                            label: function (tooltipItem) {
                                const label = tooltipItem.label || ''; // Get the label (e.g., 'Total Investment')
                                const value = Number(tooltipItem.raw); // Get the raw data value (e.g., amount)

                                // Format the value with Rupee symbol and Indian number format
                                return ` ${label}: ₹${Math.round(value).toLocaleString('en-IN')}`;
                            }
                        }
                    }
                }
            },
            plugins: [htmlLegendPlugin],
        });
    }
}
// ----------------------------------------------------------------------------------

/* Home loan alculator */
function calEMIvalHome() {
    var loanAmt_home = $("#loan_amountHome").val().replace(/,/g, "");
    var mon = $("#tenureHome").val() * 12;
    var int_rate = $("#interest_rateHome").val().replace("%", "");
    var presFee = "0";

    var v = calculate_emi(loanAmt_home, int_rate, mon, presFee);
    $('#homeEMIAmt').text(dispNum(v.emi));
    $('#homeEMIAmtHd').text(v.emi.toFixed(2));

    $('#princAmt').text(dispNum(v.emi * mon));
    $('#intrAmt').text(dispNum((v.emi * mon) - loanAmt_home));
    var e = ((v.emi * mon) - loanAmt_home).toFixed(0);
    var b = loanAmt_home;
    chartDonut_home(b, e);
}

//Loan amount
$('#loan_amountHome').on('change', function () {

    if ($('#loan_amountHome').val() > 50000000) {
        $('#loan_amountHome').val('5,00,00,000');
    }

    if ($('#loan_amountHome').val() < 300000) {
        $('#loan_amountHome').val('3,00,000');
    }
    calEMIvalHome();
});

//Rate of interest
$('#interest_rateHome').on('change', function () {

    if ($('#interest_rateHome').val() > 12) {
        $('#interest_rateHome').val('12');
    }

    if ($('#interest_rateHome').val() < 7.75) {
        $('#interest_rateHome').val('7.75');
    }
    calEMIvalHome();
});

//Tenure
$('#tenureHome').on('change', function () {

    if ($('#tenureHome').val() > 30) {
        $('#tenureHome').val('30');
    }

    if ($('#tenureHome').val() < 1) {
        $('#tenureHome').val('1');
    }
    calEMIvalHome();
});



function calculate_emi(princ, intr, months, procFee) {

    var i = intr / 12 / 100;
    var result = {};
    result.emi = princ * i / (1 - (Math.pow(1 / (1 + i), months)));
    result.processingFee = procFee * princ / 100;

    result.totalIntrest = result.emi * months - princ;
    result.totalPayment = result.emi * months;
    result.quaterAmt = princ / 4;

    result.q1 = 0;
    result.q2 = 0;
    result.q3 = 0;
    result.q4 = 0;

    var x = result.totalPayment;

    result.row = new Array();
    result.anual = new Array();
    result.row[0] = {};

    result.row[0].os = x;
    result.row[0].pb = princ;
    result.row[0].ip = princ * i;
    result.row[0].pp = result.emi - result.row[0].ip;

    var pos = 1;
    while (x > 0) {

        x = x - result.emi;
        result.row[pos] = {}
        result.row[pos].os = result.row[pos - 1].os - result.emi;
        result.row[pos].pb = result.row[pos - 1].pb - result.emi + result.row[pos - 1].ip;
        result.row[pos].ip = result.row[pos].pb * i;
        result.row[pos].pp = result.emi - result.row[pos].ip;

        if (result.q1 == 0 && result.row[pos].pb < result.quaterAmt * 3) {
            result.q1 = pos;
        }
        if (result.q2 == 0 && result.row[pos].pb < result.quaterAmt * 2) {
            result.q2 = pos - result.q1;
        }
        if (result.q3 == 0 && result.row[pos].pb < result.quaterAmt) {
            result.q3 = pos - result.q2 - result.q1;
        }
        if (result.q4 == 0 && result.row[pos].pb < 0) {
            result.q4 = pos - result.q3 - result.q2 - result.q1;
        }

        pos = pos + 1;

    }
    var tempIP = 0;
    var tempPP = 0;
    for (i = 0; i < result.row.length - 1; i++) {
        tempIP = tempIP + result.row[i].ip;
        tempPP = tempPP + result.row[i].pp;
        if ((i + 1) % 12 == 0) {
            var posYear = parseInt(i / 12);
            result.anual[posYear] = {};
            result.anual[posYear].ip = tempIP;
            result.anual[posYear].pb = result.row[posYear * 12].pb;

            result.anual[posYear].pp = tempPP;

            tempIP = 0;
            tempPP = 0;
        }

    }

    return result;

}

var myDonutChartHome = null;
let loanAmtGlobalHLEMI;
let intRateGlobalHLEMI;

function chartDonut_home(loanAmt_home, int_rate) {
    // Store the values in global variables
    loanAmtGlobalHLEMI = loanAmt_home;
    intRateGlobalHLEMI = int_rate;
    var htmlLegendPlugin = {
        id: "htmlLegend",
        afterUpdate(chart, args, options) {
            const ul = ((id) => {
                const legendContainer = document.getElementById(id);
                id = legendContainer.querySelector("ul");
                return id || (((id = document.createElement("ul"))), (id.classList.add("legend_list")), legendContainer.appendChild(id)), id;
            })(options.containerID);

            for (; ul.firstChild;) ul.firstChild.remove();
            const items = chart.options.plugins.legend.labels.generateLabels(chart);

            items.forEach((item, index) => {
                const li = document.createElement("li"),
                    boxSpan =
                        ((li.classList = "legends_li"),
                            (li.onclick = () => {
                                var type = chart.config["type"];
                                "pie" === type || "doughnut" === type ? chart.toggleDataVisibility(item.index) : chart.setDatasetVisibility(item.datasetIndex, !chart.isDatasetVisible(item.datasetIndex)),
                                    chart.update(); // Use chart.update() instead of myDonutChart.update()
                            }),
                            document.createElement("span")),
                    textContainer = ((boxSpan.style.background = item.fillStyle), (boxSpan.classList = "legend_box"), document.createElement("p")),
                    amountTextSpan = document.createElement("span"); // Create a new span element for amount text
                amountTextSpan.classList = "amounttext"; // Add the class name "amounttext" to the span element

                (textContainer.style.color = item.fontColor), (textContainer.classList = "legend_text"), (textContainer.style.textDecoration = item.hidden ? "line-through" : "");
                var text = document.createTextNode(item.text);

                // Append the amountTextSpan to the textContainer
                textContainer.appendChild(amountTextSpan);
                textContainer.appendChild(text), li.appendChild(boxSpan), li.appendChild(textContainer), ul.appendChild(li);

                if (index == 0) {
                    amountTextSpan.textContent = dispNum(loanAmtGlobalHLEMI);
                    amountTextSpan.setAttribute('id', 'LoanAmountValueHLEMI');
                }
                if (index == 1) {
                    amountTextSpan.textContent = dispNum(intRateGlobalHLEMI);
                    amountTextSpan.setAttribute('id', 'intRateValueHLEMI');
                }
            });
        },
    };

    // If the chart instance exists
    if (myDonutChartHome) {
        myDonutChartHome.data.datasets[0].data = [loanAmt_home, int_rate];
        myDonutChartHome.update();
    } else {
        var ctx = document.getElementById('myDonutChartHome').getContext('2d');
        var data = {
            labels: ['Principal Amount', 'Interest Amount'],
            datasets: [{
                data: [loanAmt_home, int_rate],
                backgroundColor: ['#C578D3', '#5CD6C8'],
                hoverBackgroundColor: ['#C578D3', '#5CD6C8'],
            }]
        };


        // Create the donut chart
        myDonutChartHome = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                cutout: "85%",
                animation: { duration: 0 },
                tooltip: {
                    enabled: false,
                },
                plugins: {
                    legend: { display: false },
                    htmlLegend: { containerID: "legendhome" },
                    tooltip: {
                        backgroundColor: 'black', // Tooltip background color
                        borderColor: 'black',     // Border color
                        borderRadius: 10,       // Rounded corners
                        borderWidth: 1,         // Border width
                        bodyColor: 'white',     // Text color
                        displayColors: true,   // Hide color boxes inside tooltip
                        callbacks: {
                            label: function (tooltipItem) {
                                const label = tooltipItem.label || ''; // Get the label (e.g., 'Total Investment')
                                const value = Number(tooltipItem.raw); // Get the raw data value (e.g., amount)

                                // Format the value with Rupee symbol and Indian number format
                                return ` ${label}: ₹${Math.round(value).toLocaleString('en-IN')}`;
                            }
                        }
                    }
                }
            },
            plugins: [htmlLegendPlugin],
        });
    }
}

// --------------------------------------------------------------------------------------
/** Car loan Calculator**/

function carcalEMIval() {

    var loanAmt_car = $("#carloan_amount").val().replace(/,/g, "");
    var mon = $("#cartenure").val() * 12;
    var int_rate = $("#carinterest_rate").val().replace("%", "");
    var presFee = "0";

    var v = carcalculate_emi(loanAmt_car, int_rate, mon, presFee);
    $('#carEMIAmt').text(dispNum(v.emi));
    $('#carEMIAmtHd').text(v.emi.toFixed(2));
    $('#princAmtcar').text(dispNum(v.emi * mon));
    $('#intrAmt').text(dispNum((v.emi * mon) - loanAmt_car));
    var e = ((v.emi * mon) - loanAmt_car).toFixed(0);
    var b = loanAmt_car;
    chartDonut_car(b, e);
}

//Loan amount
$('#carloan_amount').on('change', function () {

    if ($('#carloan_amount').val() > 10000000) {
        $('#carloan_amount').val('1,00,00,000');
    }

    if ($('#carloan_amount').val() < 100000) {
        $('#carloan_amount').val('1,00,000');
    }
    carcalEMIval();
});

//Rate of interest
$('#carinterest_rate').on('change', function () {

    if (parseFloat($('#carinterest_rate').val()) > 17.5) {
        ($('#carinterest_rate').val('17.5%'));
    }

    if (parseFloat($('#carinterest_rate').val()) < 7) {
        ($('#carinterest_rate').val('7%'));
    }
    carcalEMIval();
});

//Tenure
$('#cartenure').on('change', function () {

    if ($('#cartenure').val() > 7) {
        $('#cartenure').val('7');
    }

    if ($('#cartenure').val() < 1) {
        $('#cartenure').val('1');
    }
    carcalEMIval();
});

function carcalculate_emi(princ, intr, months, procFee) {

    var i = intr / 12 / 100;
    var result = {};
    result.emi = princ * i / (1 - (Math.pow(1 / (1 + i), months)));
    result.processingFee = procFee * princ / 100;

    result.totalIntrest = result.emi * months - princ;
    result.totalPayment = result.emi * months;
    result.quaterAmt = princ / 4;

    result.q1 = 0;
    result.q2 = 0;
    result.q3 = 0;
    result.q4 = 0;

    var x = result.totalPayment;

    result.row = new Array();
    result.anual = new Array();
    result.row[0] = {};

    result.row[0].os = x;
    result.row[0].pb = princ;
    result.row[0].ip = princ * i;
    result.row[0].pp = result.emi - result.row[0].ip;

    var pos = 1;
    while (x > 0) {

        x = x - result.emi;
        result.row[pos] = {}
        result.row[pos].os = result.row[pos - 1].os - result.emi;
        result.row[pos].pb = result.row[pos - 1].pb - result.emi + result.row[pos - 1].ip;
        result.row[pos].ip = result.row[pos].pb * i;
        result.row[pos].pp = result.emi - result.row[pos].ip;

        if (result.q1 == 0 && result.row[pos].pb < result.quaterAmt * 3) {
            result.q1 = pos;
        }
        if (result.q2 == 0 && result.row[pos].pb < result.quaterAmt * 2) {
            result.q2 = pos - result.q1;
        }
        if (result.q3 == 0 && result.row[pos].pb < result.quaterAmt) {
            result.q3 = pos - result.q2 - result.q1;
        }
        if (result.q4 == 0 && result.row[pos].pb < 0) {
            result.q4 = pos - result.q3 - result.q2 - result.q1;
        }

        pos = pos + 1;

    }
    var tempIP = 0;
    var tempPP = 0;
    for (i = 0; i < result.row.length - 1; i++) {
        tempIP = tempIP + result.row[i].ip;
        tempPP = tempPP + result.row[i].pp;
        if ((i + 1) % 12 == 0) {
            var posYear = parseInt(i / 12);
            result.anual[posYear] = {};
            result.anual[posYear].ip = tempIP;
            result.anual[posYear].pb = result.row[posYear * 12].pb;

            result.anual[posYear].pp = tempPP;

            tempIP = 0;
            tempPP = 0;
        }

    }

    return result;

}


var myDonutChartcar = null;
let loanAmtGlobalCLEMI ;
let intRateGlobalCLEMI ;

function chartDonut_car(loanAmt_car, int_rate) {
    // Store the values in global variables
    loanAmtGlobalCLEMI = loanAmt_car;
    intRateGlobalCLEMI = int_rate;
    var htmlLegendPlugin = {
        id: "htmlLegend",
        afterUpdate(chart, args, options) {
            const ul = ((id) => {
                const legendContainer = document.getElementById(id);
                id = legendContainer.querySelector("ul");
                return id || (((id = document.createElement("ul"))), (id.classList.add("legend_list")), legendContainer.appendChild(id)), id;
            })(options.containerID);

            for (; ul.firstChild;) ul.firstChild.remove();
            const items = chart.options.plugins.legend.labels.generateLabels(chart);

            items.forEach((item, index) => {
                const li = document.createElement("li"),
                    boxSpan =
                        ((li.classList = "legends_li"),
                            (li.onclick = () => {
                                var type = chart.config["type"];
                                "pie" === type || "doughnut" === type ? chart.toggleDataVisibility(item.index) : chart.setDatasetVisibility(item.datasetIndex, !chart.isDatasetVisible(item.datasetIndex)),
                                    chart.update(); // Use chart.update() instead of myDonutChart.update()
                            }),
                            document.createElement("span")),
                    textContainer = ((boxSpan.style.background = item.fillStyle), (boxSpan.classList = "legend_box"), document.createElement("p")),
                    amountTextSpan = document.createElement("span"); // Create a new span element for amount text
                amountTextSpan.classList = "amounttext"; // Add the class name "amounttext" to the span element

                (textContainer.style.color = item.fontColor), (textContainer.classList = "legend_text"), (textContainer.style.textDecoration = item.hidden ? "line-through" : "");
                var text = document.createTextNode(item.text);

                // Append the amountTextSpan to the textContainer
                textContainer.appendChild(amountTextSpan);
                textContainer.appendChild(text), li.appendChild(boxSpan), li.appendChild(textContainer), ul.appendChild(li);

                if (index == 0) {
                    amountTextSpan.textContent = dispNum(loanAmtGlobalCLEMI);
                    amountTextSpan.setAttribute('id', 'LoanAmountValueCLEMI');
                }
                if (index == 1) {
                    amountTextSpan.textContent = dispNum(intRateGlobalCLEMI);
                    amountTextSpan.setAttribute('id', 'intRateValueCLEMI');
                }
            });
        },
    };

    // If the chart instance exists
    if (myDonutChartcar) {
        myDonutChartcar.data.datasets[0].data = [loanAmt_car, int_rate];
        myDonutChartcar.update();
    } else {
        var ctx = document.getElementById('myDonutChartcar').getContext('2d');
        var data = {
            labels: ['Principal Amount', 'Interest Amount'],
            datasets: [{
                data: [loanAmt_car, int_rate],
                backgroundColor: ['#C578D3', '#5CD6C8'],
                hoverBackgroundColor: ['#C578D3', '#5CD6C8'],
            }]
        };

        // Create the donut chart
        myDonutChartcar = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                cutout: "85%",
                animation: { duration: 0 },
                tooltip: {
                    enabled: false,
                },
                plugins: {
                    legend: { display: false },
                    htmlLegend: { containerID: "legendcar" },
                    tooltip: {
                        backgroundColor: 'black', // Tooltip background color
                        borderColor: 'black',     // Border color
                        borderRadius: 10,       // Rounded corners
                        borderWidth: 1,         // Border width
                        bodyColor: 'white',     // Text color
                        displayColors: true,   // Hide color boxes inside tooltip
                        callbacks: {
                            label: function (tooltipItem) {
                                const label = tooltipItem.label || ''; // Get the label (e.g., 'Total Investment')
                                const value = Number(tooltipItem.raw); // Get the raw data value (e.g., amount)

                                // Format the value with Rupee symbol and Indian number format
                                return ` ${label}: ₹${Math.round(value).toLocaleString('en-IN')}`;
                            }
                        }
                    }
                }
            },
            plugins: [htmlLegendPlugin],
        });
    }
}


// -------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------
//                                             FD CALCULATOR CODE START
// -------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------