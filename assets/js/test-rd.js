let RDCalcRemainingDays = 365;
$(document).ready(function () {
    rdRangesliders();
    $('.inpt').each(function () {
        $(this).on("focus", function () {
            $(this).val($(this).val().replace(/[,]/g, ''));
        });
        rdCumulative();
    });

    $('.inpt').each(function () {
        $(this).focusout(function () {
            $(this).val($(this).val().replace(/[,]/g, ''));
            $(this).val(rdThousandSeparate($(this).val()));
        });
    });

    $(document).on('blur change', '.txtBox', function () {
        validateNetWeight($(this));
    });
    $('#rdTenureMon').val(6);
    rdDiffChangeVal();
    rdCumulative();

    $('#tnrDays').click(function () {
        $('.tenureSel.selArrow').addClass('hideY');
    });

    $('#tnrDate').on('change', function () {
        $('.tenureSel.selArrow').removeClass('hideY');
    });

    $("#rdTenureYear").change(function () {
        if ($("#rdTenureYear").val() == 0) {
            $("#rdTenureMon").val(6);
        }

        let proceed = true;
        if ($("#rdTenureYear").val() == 10) {
            $("#rdTenureMon").val('0');
            $("#rdTenureMon").prop('disabled', true);
            proceed = false;
        }
        if (proceed == true) {
            $("#rdTenureMon").prop('disabled', false);
        }
        const CalculatedDays = RDDaysCount();
        //RDCalcRemainingDays = 3654 - CalculatedDays;
        // console.log("RDCalcRemainingDays")
        // console.log(RDCalcRemainingDays)
        /*$(document).ready(function () {
            $("#tenureDays").attr({
                "max": RDCalcRemainingDays
            });
        });*/

        rdDates();
        rdCumulative();
    });

    $("#rdTenureMon").change(function () {

        if ($('#rdTenureYear').val() == '0') {
            if ($('#rdTenureMon').val() < 6) {
                $("#rdTenureMon").val(6);
            }
        }
        let proceed = true;

        if (proceed == true) {
            $("#rdTenureMon").prop('disabled', false);
        }
        const CalculatedDays = RDDaysCount();
        rdDates();
        rdCumulative();

    });

    $("#rdLoan_amount").change(function () {
        rdDates();
        rdCumulative();
    });

    $("#rdLoan_amount").change(function () {
        rdDates();
        rdCumulative();

    });

    $('#rdRadioButton').change(function () {
        rdDates();
        const date = new Date();
        const fullYear = date.getFullYear();
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July",
            "Aug", "Sep", "Oct", "Nov", "Dec"
        ];
        const val = date.getDate() + " " + months[date.getMonth()] + " " + fullYear;
        $(".currentDate").text(val);
        const dd = date.getDate();
        const mm = months[date.getMonth()];
        const m = date.getMonth();
        const y = date.getFullYear();
        const NewVal = dd + " " + mm + " " + y;

        const date1 = new Date();
        date1.setMonth(date1.getMonth() + parseInt($("#rdTenureMon").val()));

        const dd1 = date1.getDate();
        const mm1 = months[date1.getMonth()];
        const m1 = date1.getMonth();
        const y1 = date1.getFullYear();
        const NewVal1 = dd1 + " " + mm1 + " " + y1;

        $("#rdMatDate").text(NewVal1);

        const CalculatedDays = RDDaysCount();
        // var TotalDays = 3654 - CalculatedDays;
        rdGetRates(CalculatedDays);
        rdCumulative();
    });
});

function rdDiffChangeVal() {
    $('#tenureDays').val(0);
    const date = new Date();
    const fullYear = date.getFullYear();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July",
        "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    const val = date.getDate() + " " + months[date.getMonth()] + " " + fullYear;
    $(".currentDate").text(val);
    const dd = date.getDate();
    const mm = months[date.getMonth()];
    const m = date.getMonth();
    const y = date.getFullYear();
    const NewVal = dd + " " + mm + " " + y;

    const date1 = new Date();
    date1.setMonth(date1.getMonth() + parseInt($("#rdTenureMon").val()));

    const dd1 = date1.getDate();
    const mm1 = months[date1.getMonth()];
    const m1 = date1.getMonth();
    const y1 = date1.getFullYear();
    const NewVal1 = dd1 + " " + mm1 + " " + y1;

    $("#rdMatDate").text(NewVal1);

    const CalculatedDays = RDDaysCount();
    // var TotalDays = 3654 - CalculatedDays;
    rdGetRates(CalculatedDays);
}

function rdNumberFormatter(x) {
    x = x.toString();
    let afterPoint = '';
    if (x.indexOf('.') > 0)
        afterPoint = x.substring(x.indexOf('.'), x.length);
    x = Math.floor(x);
    x = x.toString();
    let lastThree = x.substring(x.length - 3);
    let otherNumbers = x.substring(0, x.length - 3);
    if (otherNumbers != '')
        lastThree = ',' + lastThree;
    const res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree + afterPoint;
    return res;
}

$(".inpt").change(function () {
    rdCumulative();
});

function rdDispNum(n) {
    let nStr = Math.round(n);
    nStr += '';
    let x = nStr.split('.');
    let x1 = x[0];
    let x2 = x.length > 1 ? '.' + x[1] : '';
    let rgx = /(\d+)(\d{3})/;
    let z = 0;
    let len = String(x1).length;
    let num = parseInt((len / 2) - 1);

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

function rdCalculate_emi(princ, intr, months, procFee) {

    const i = intr / 12 / 100;
    const result = {};
    result.emi = princ * i / (1 - (Math.pow(1 / (1 + i), months)));
    result.processingFee = procFee * princ / 100;

    result.totalIntrest = result.emi * months - princ;
    result.totalPayment = result.emi * months;
    result.quaterAmt = princ / 4;

    result.q1 = 0;
    result.q2 = 0;
    result.q3 = 0;
    result.q4 = 0;

    let x = result.totalPayment;

    result.row = new Array();
    result.anual = new Array();
    result.row[0] = {};

    result.row[0].os = x;
    result.row[0].pb = princ;
    result.row[0].ip = princ * i;
    result.row[0].pp = result.emi - result.row[0].ip;

    let pos = 1;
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
    let tempIP = 0;
    let tempPP = 0;
    for (let i = 0; i < result.row.length - 1; i++) {
        tempIP = tempIP + result.row[i].ip;
        tempPP = tempPP + result.row[i].pp;
        if ((i + 1) % 12 == 0) {
            const posYear = parseInt(i / 12);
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

function rdGetdecimal(e) {
    const a = e.keyCode || e.which;
    const b = $('#interest_rate').val().replace("%", "");

    if (a === 46 && b.indexOf(".") >= 0) {
        return false;
    } else if (a != 8 && a != 0 && (a < 48 || a > 57) && a != 46) {
        return false;
    }
}

$.fn.digits = function () {
    return this.each(function () {
        $(this).text($(this).text().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,"));
    })
}

function rdThousandSeparate(x) {
    x = x.toString();
    let lastThree = x.substring(x.length - 3);
    let otherNumbers = x.substring(0, x.length - 3);
    if (otherNumbers != '')
        lastThree = ',' + lastThree;
    const res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
    return res;
}

function rdGetRates(totalDays) {
    /* updated on 07-02-2024 */
    // var RDJSONP = `[ ... ]`;
    const RDJSONP = `[
    {"SDay":"7","EDay":"14","Deposits":"3.00","Deposits1to5":"3.50"},
    {"SDay":"15","EDay":"29","Deposits":"3.00","Deposits1to5":"3.50"},
    {"SDay":"30","EDay":"45","Deposits":"3.25","Deposits1to5":"3.75"},
    {"SDay":"46","EDay":"60","Deposits":"4.00","Deposits1to5":"4.50"},
    {"SDay":"61","EDay":"87","Deposits":"4.00","Deposits1to5":"4.50"},
    {"SDay":"88","EDay":"115","Deposits":"4.50","Deposits1to5":"5.00"},
    {"SDay":"116","EDay":"120","Deposits":"4.50","Deposits1to5":"5.00"},
    {"SDay":"121","EDay":"179","Deposits":"4.50","Deposits1to5":"5.00"},
    {"SDay":"180","EDay":"272","Deposits":"5.50","Deposits1to5":"6.00"},
    {"SDay":"273","EDay":"364","Deposits":"5.75","Deposits1to5":"6.25"},
    {"SDay":"365","EDay":"375","Deposits":"6.25","Deposits1to5":"6.75"},
    {"SDay":"376","EDay":"395","Deposits":"6.25","Deposits1to5":"6.75"},
    {"SDay":"396","EDay":"456","Deposits":"6.25","Deposits1to5":"6.75"},
    {"SDay":"457","EDay":"546","Deposits":"6.50","Deposits1to5":"7.00"},
    {"SDay":"547","EDay":"730","Deposits":"6.60","Deposits1to5":"7.10"},
    {"SDay":"731","EDay":"1094","Deposits":"6.60","Deposits1to5":"7.10"},
    {"SDay":"1095","EDay":"1825","Deposits":"6.60","Deposits1to5":"7.10"},
    {"SDay":"1826","EDay":"3654","Deposits":"6.60","Deposits1to5":"7.35"}]`;
    let text = '';
    let text1 = '';
    const obj = $.parseJSON(RDJSONP);
    $.each(obj, function (key, value) {
        const matDtl = (parseInt(totalDays) >= parseInt(value['SDay'])) && (parseInt(totalDays) <= parseInt(value['EDay']));
        if (matDtl) {
            text = " SDay : " + value['SDay'] + " EDay : " + value['EDay'] + " Rate of Interest(Normal) : " + value['Deposits'] + "%" + " Rate of Interest(Senior Citizen) : " + value['Deposits1to5'] + "%";
            if ($('#rdradio1').is(':checked')) {
                // alert("Normal"); 
                text1 = value['Deposits'] + "%";
            }
            if ($('#rdradio2').is(':checked')) {
                // alert("Senior citizen"); 
                text1 = value['Deposits1to5'] + "%";
            }
        }
    });
    $("#rdMatIntRate").html(text1);
}

function rdDates() {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July",
        "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    let Year = 0;
    let Month = 0;
    let Days = 0;
    const CurrentDate = new Date();
    if ($("#rdTenureYear").val() != "") {
        Year = parseInt($("#rdTenureYear").val());
        CurrentDate.setFullYear(CurrentDate.getFullYear() + Year);
    }
    if ($("#rdTenureMon").val() != "") {
        Month = parseInt($("#rdTenureMon").val());
        CurrentDate.setMonth(CurrentDate.getMonth() + Month);
    }
    const dd = CurrentDate.getDate();
    const mm = months[CurrentDate.getMonth()];
    const m = CurrentDate.getMonth();
    const y = CurrentDate.getFullYear();

    // var DateToSub = dd + '-'+ m + '-'+ y;
    const someFormattedDate = dd + ' ' + mm + ' ' + y;
    $('#rdMatDate').text(someFormattedDate);

    //====================Number of Days===============
    const start = new Date();
    const end = new Date(y, m, dd);
    const diff = new Date(end - start);
    const TotalDays = Math.round(diff / 1000 / 60 / 60 / 24);
    // console.log("Total number of days calculated are " + TotalDays);
    rdGetRates(TotalDays + 1);
}

function RDDaysCount() {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July",
        "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    let Year = 0;
    let Month = 0;
    let Days = 0;
    const CurrentDate = new Date();
    if ($("#rdTenureYear").val() != "") {
        Year = parseInt($("#rdTenureYear").val());
        CurrentDate.setFullYear(CurrentDate.getFullYear() + Year);
    }
    if ($("#rdTenureMon").val() != "") {
        Month = parseInt($("#rdTenureMon").val());
        CurrentDate.setMonth(CurrentDate.getMonth() + Month);
    }
    const dd = CurrentDate.getDate();
    // var mm = months[CurrentDate.getMonth()];
    const m = CurrentDate.getMonth();
    const y = CurrentDate.getFullYear();
    //====================Number of Days===============
    const start = new Date();
    const end = new Date(y, m, dd);
    const diff = new Date(end - start);
    const TotalDays = Math.round(diff / 1000 / 60 / 60 / 24);
    return TotalDays + 1;
}

function RDOnlyDates() {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July",
        "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    let Days = 0;
    const CurrentDate = new Date();

    const dd = CurrentDate.getDate();
    const mm = months[CurrentDate.getMonth()];
    const m = CurrentDate.getMonth();
    const y = CurrentDate.getFullYear();

    // var DateToSub = dd + '-'+ m + '-'+ y;
    const someFormattedDate = dd + ' ' + mm + ' ' + y;
    $('#rdMatDate').text(someFormattedDate);

    //====================Number of Days===============
    const start = new Date();
    const end = new Date(y, m, dd);
    const diff = new Date(end - start);
    const TotalDays = Math.round(diff / 1000 / 60 / 60 / 24);
    // console.log("Total number of days calculated are " + TotalDays + 1);
    rdGetRates(TotalDays + 1);
}

function rdRangesliders() {
    $(".range-control").each(function () {
            parseFloat($(this).parents(".range-wrap").find(".range-control").attr("min")), parseFloat($(this).parents(".range-wrap").find(".range-control").attr("max"));
            $(this)
                .rangeslider({
                    polyfill: !1,
                    onSlideEnd: function () {
                        $(".form-wrap").find(".input-wrap").removeClass("focusState");
                        const errorsInTab = $(this).closest(".range-main-wrap").find(".error").length;
                        if (errorsInTab === 0) {
                            rdCumulative();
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
        $(".form-control-input").on("blur", function () {
            const amtMin = parseFloat($(this).parents(".range-main-wrap").find(".range-control").attr("min")),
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
            rdCumulative();
        }),
        $(".form-control-input").on("focus", function () {
            $(this).parents(".form-wrap").find(".input-wrap").removeClass("focusState"), $(this).parents(".range-main-wrap").find(".input-wrap").addClass("focusState");
        }),
        $(".form-control-input").on("blur", function () {
            $(".form-wrap").find(".input-wrap").removeClass("focusState");
        });
}

function rdCumulative() {
    const Year = parseInt($("#rdTenureYear").val());
    const Month = parseInt($("#rdTenureMon").val());
    const TotalMonths = Year * 12 + Month; // Total months calculation

    const Rate = parseFloat($('#rdMatIntRate').text()) / 100;
    const Yield = 1 - Math.pow((1 + (Rate / 4)), -1 / 3);
    // console.log("Get Rate : " + Yield);

    const TempMature = (Math.pow((1 + (Rate / 4)), Math.round(TotalMonths / 3, 0) * 3 / 3));
    // console.log(TempMature);

    const minusMon = TempMature - 1;
    // console.log(minusMon);

    const temp = parseFloat($('#rdLoan_amount').val().replace(/[,]/g, ''));

    const Amtres = minusMon * temp;
    // console.log(Amtres);

    const Maturity = Amtres / Yield;
    // console.log(Maturity);

    const Interest = Maturity - (temp * TotalMonths);
    // console.log(Interest);

    // Set and format the Maturity and Interest amounts for display
    $(".rdMatureAmount").text(rdDispNum(Maturity));
    // $(".MatureAmount").digits();
    $(".InterestAmount").text(rdDispNum(Interest));
    // $(".InterestAmount").digits();

    const PrincipalAmount = temp * TotalMonths;
    // console.log(PrincipalAmount);
    rdChartDonut(PrincipalAmount, Interest); // Now passing Principal Amount instead of Maturity
}

let rdDonutChart = null;
let RDCLoanAmtGlobal;
let RDCIntRateGlobal;

function rdChartDonut(loanAmt, intRate) {
    // Store the values in global variables
    // console.log("loan amt", loanAmt);
    RDCLoanAmtGlobal = loanAmt;
    RDCIntRateGlobal = intRate;

    const htmlLegendPlugin = {
        id: "htmlLegend",
        afterUpdate(chart, args, options) {
            // console.log('dd')
            const ul = ((id) => {
                const legendContainer = document.getElementById(id);
                id = legendContainer.querySelector("ul");
                //   console.log(id)
                return id || (((id = document.createElement("ul"))), (id.classList.add("legend_list")), legendContainer.appendChild(id)), id;
            })(options.containerID);

            for (; ul.firstChild;) ul.firstChild.remove();
            const items = chart.options.plugins.legend.labels.generateLabels(chart);

            items.forEach((item, index) => {
                const li = document.createElement("li"),
                    boxSpan =
                    ((li.classList = "legends_li"),
                        (li.onclick = () => {
                            const type = chart.config["type"];
                            "pie" === type || "doughnut" === type ? chart.toggleDataVisibility(item.index) : chart.setDatasetVisibility(item.datasetIndex, !chart.isDatasetVisible(item.datasetIndex)),
                                chart.update(); // Use chart.update() instead of rdDonutChart.update()
                        }),
                        document.createElement("span")),
                    textContainer = ((boxSpan.style.background = item.fillStyle), (boxSpan.classList = "legend_box"), document.createElement("p")),
                    amountTextSpan = document.createElement("span"); // Create a new span element for amount text
                amountTextSpan.classList = "amounttext"; // Add the class name "amounttext" to the span element

                (textContainer.style.color = item.fontColor), (textContainer.classList = "legend_text"), (textContainer.style.textDecoration = item.hidden ? "line-through" : "");
                const text = document.createTextNode(item.text);

                // Append the amountTextSpan to the textContainer
                textContainer.appendChild(amountTextSpan);
                textContainer.appendChild(text), li.appendChild(boxSpan), li.appendChild(textContainer), ul.appendChild(li);

                if (index == 0) {
                    amountTextSpan.textContent = rdDispNum(RDCLoanAmtGlobal);
                    amountTextSpan.classList.add('RDMatureAmount');
                }
                if (index == 1) {
                    amountTextSpan.textContent = rdDispNum(RDCIntRateGlobal);
                    amountTextSpan.classList.add('RDInterestAmount');
                }
            });
        },
    };

    // If the chart instance exists
    if (rdDonutChart) {
        // Update chart data
        rdDonutChart.data.datasets[0].data = [Math.round(loanAmt), Math.round(intRate)];
        // Trigger chart update
        rdDonutChart.update();
    } else {
        // Get the canvas element
        const ctx = document.getElementById('rdDonutChart').getContext('2d');
        // Data for the donut chart
        const data = {
            labels: ['Principal Amount', 'Aggregate Interest Amount'],
            datasets: [{
                data: [loanAmt, intRate],
                backgroundColor: ['#C578D3', '#5CD6C8'],
                hoverBackgroundColor: ['#C578D3', '#5CD6C8'],
            }]
        };

        // Create the donut chart
        rdDonutChart = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                cutout: "85%",
                locale: 'en-IN',
                // tooltip: {
                //     enabled: false,
                // },
                plugins: {
                    legend: {
                        display: false
                    },
                    htmlLegend: {
                        containerID: "rdLegend"
                    },
                    tooltip: {
                        backgroundColor: 'black', // Tooltip background color
                        borderColor: 'black',     // Border color
                        borderRadius: 10,       // Rounded corners
                        borderWidth: 1,         // Border width
                        bodyColor: 'white',     // Text color
                        displayColors: true,   // Hide color boxes inside tooltip
                        callbacks: {
                            label: function(tooltipItem) {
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