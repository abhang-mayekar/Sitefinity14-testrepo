// fd-rd
// fd logic
$(document).ready(function () {
    rangesliders();
    calEMIval();
})


$(document).scroll(function () {
    if (window.innerWidth < 860) {
        var y = $(this).scrollTop();
        if (y > 900) {
            $('.mob-apply').fadeIn();
        } else {
            $('.mob-apply').fadeOut();
        }
    }
});

var fdDonutChart = null;
let fdLoanAmtGlobal = 0;
let fdintRateGlobal = 0;

function chartDonut(loanAmt, intRate) {
    // Store the values in global variables
    fdLoanAmtGlobal = loanAmt;
    fdintRateGlobal = intRate;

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
                                    chart.update(); // Use chart.update() instead of fdDonutChart.update()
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
                    amountTextSpan.textContent = dispNum(fdLoanAmtGlobal);
                    amountTextSpan.setAttribute('id', 'fdLoanAmountValue');
                }
                if (index == 1) {
                    amountTextSpan.textContent = dispNum(fdintRateGlobal);
                    amountTextSpan.classList.add('fdInterestAmount');

                }
            });
        },
    };

    // If the chart instance exists
    if (fdDonutChart) {
        fdDonutChart.data.datasets[0].data = [Math.round(loanAmt), Math.round(intRate)];
        fdDonutChart.update();
    } else {
        // Get the canvas element
        var ctx = document.getElementById('fdDonutChart').getContext('2d');
        var data = {
            labels: ['Principal Amount', 'Aggregate Interest Amount'],
            datasets: [{
                data: [loanAmt, intRate],
                backgroundColor: ['#C578D3', '#5CD6C8'],
                hoverBackgroundColor: ['#C578D3', '#5CD6C8'],
            }]
        };
        fdDonutChart = new Chart(ctx, {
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
                        containerID: "fdLegend"
                    },
                    tooltip: {
                        callbacks: {
                            label: function (tooltipItem) {
                                const label = tooltipItem.label || ''; // Get the label (e.g., 'Total Investment')
                                const value = Number(tooltipItem.raw); // Get the raw data value (e.g., amount)

                                // Format the value with Rupee symbol and Indian number format
                                return ` ${label}: ₹ ${Math.round(value).toLocaleString('en-IN')}`;
                            }
                        }
                    }
                }
            },
            plugins: [htmlLegendPlugin],
        });
    }
}

function rangesliders() {
    $(".range-control").each(function () {
        parseFloat($(this).parents(".range-wrap").find(".range-control").attr("min")), parseFloat($(this).parents(".range-wrap").find(".range-control").attr("max"));
        $(this)
            .rangeslider({
                polyfill: !1,
                onSlideEnd: function () {
                    $(".form-wrap").find(".input-wrap").removeClass("focusState");
                    var errorsInTab = $(this).closest(".range-main-wrap").find(".error").length;
                    if (errorsInTab === 0) {
                        calEMIval();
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
            var amtMin = parseFloat($(this).parents(".range-main-wrap").find(".range-control").attr("min")),
                amtMax = parseFloat($(this).parents(".range-main-wrap").find(".range-control").attr("max")),
                trigVal = $(this).val().replace(/,/g, "");

            if (amtMin > trigVal) {
                $(this).val(amtMin).trigger("input");
                $(this).parents(".range-main-wrap").find(".range-control").val(amtMin).trigger("change")
            }
            else if (amtMax < trigVal) {
                $(this).val(amtMax).trigger("input");
                $(this).parents(".range-main-wrap").find(".range-control").val(amtMax).trigger("change")
            }
            else {
                $(this).parents(".range-main-wrap").find(".range-control").val(trigVal).trigger("change")
            }
            calEMIval();
        }),
        $(".form-control-input").on("focus", function () {
            $(this).parents(".form-wrap").find(".input-wrap").removeClass("focusState"), $(this).parents(".range-main-wrap").find(".input-wrap").addClass("focusState");
        }),
        $(".form-control-input").on("blur", function () {
            $(".form-wrap").find(".input-wrap").removeClass("focusState");
        });
}

function diffChangeVal() {
    $("#fdTenureDays").val(0);
    var e = new Date;
    fullYear = e.getFullYear();
    var t = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"]
        , r = e.getDate() + " " + t[e.getMonth()] + " " + fullYear;
    $("#fdCurrentDate").text(r),
        e.getDate(),
        t[e.getMonth()],
        e.getMonth(),
        e.getFullYear();
    var n = new Date;
    n.setMonth(n.getMonth() + parseInt($("#fdTenureMon").val()));
    var i = n.getDate()
        , o = t[n.getMonth()];
    n.getMonth();
    var l, s = n.getFullYear();
    $("#fdMaturityDate").text(i + " " + o + " " + s),
        getRates(DaysCount())
}

var RemainingDays = 365;
function numberFormatter(e) {
    e = e.toString();
    var t = "";
    e.indexOf(".") > 0 && (t = e.substring(e.indexOf("."), e.length));
    var r = (e = (e = Math.floor(e)).toString()).substring(e.length - 3)
        , n = e.substring(0, e.length - 3);
    return "" != n && (r = "," + r),
        n.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + r + t
}
function rangenumDifferentiation(e) {
    var t = ["K", "L", "Cr"];
    return e >= 1e7 ? (e /= 1e7).toFixed(0) + "" + t[2] : e >= 1e5 ? (e /= 1e5).toFixed(0) + "" + t[1] : (e < 1e5 ? (e /= 1e3,
        e = e.toFixed(0) + "" + t[0]) : e = 0,
        e)
}
function calValidation() {
    $(".numbersOnly").keypress(function (e) {
        var t = $(this).parent().find(".error_message");
        if (8 != e.which && 0 != e.which && (e.which < 48 || e.which > 57))
            return t.html("Number only."),
                t.css("display", "block"),
                !1;
        t.html(""),
            t.css("display", "none")
    }),
        $(".inputBox input").keyup(function (e) {
            13 == e.which && $(this).blur();
            var t = $(this).val().replace(/[,]/g, "");
            t >= $(this).data("minval") && t <= $(this).data("maxval") ? ($(this).parents(".inpt-statement").find(".clssErrorMsg").css("visibility", "hidden"),
                $(this).parent().removeClass("errorBorder")) : ($(this).parents(".inpt-statement").find(".clssErrorMsg").css("visibility", "visible"),
                    $(this).parent().addClass("errorBorder"))
        }),
        $(".numbersDecimal").on("input", function (e) {
            var t = $(this);
            t.val(t.val().replace(/[^0-9\.]/g, "")),
                (46 != e.which || -1 != t.val().indexOf(".")) && (e.which < 48 || e.which > 57) && e.preventDefault()
        })
}
$(document).ready(function () {
    function e() {
        var e = new Date
            , t = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"];
        e.getDate(),
            t[e.getMonth()],
            e.getMonth(),
            e.getFullYear();
        var r = new Date
            , n = parseInt($("#fdTenureDays").val());
        r.setDate(r.getDate() + n);
        var i = r.getDate()
            , o = t[r.getMonth()];
        r.getMonth();
        var l, s = r.getFullYear();
        $("#fdMaturityDate").text(i + " " + o + " " + s),
            getRates(DaysCount())
    }
    calValidation(),
        // $('input[name="slider"]').length && (calculatorRangeSlider($("#loanAmtSlider"), 5e3, 19999999, 5e3, 1e4, !0, !1, !1, "loanAmtSlider"),
        //     calculatorRangeSlider($("#tensureSlider"), 1, 5, 1, 1, !0, !0, !1, "tensureSlider"),
        //     calculatorRangeSlider($("#intrRateSlider"), 15.5, 24, 13, .01, !0, !1, !0, "intrRateSlider")),
        rangesliders(),
        $(".inpt").each(function () {
            $(this).on("focus", function () {
                $(this).val($(this).val().replace(/[,]/g, ""))
            }),
                calEMIval()
        }),
        $(document).on("blur change", ".txtBox", function () {
            validateNetWeight($(this))
        }),
        $(".inpt").each(function () {
            $(this).focusout(function () {
                $(this).val($(this).val().replace(/[,]/g, "")),
                    $(this).val(numberFormatter($(this).val()))
            }),
                calEMIval()
        }),
        $("#fdTenureMon").val(6),
        diffChangeVal(),
        Cumulative(),
        $("#radioDays").click(function () {
            $(".tenureSel.selArrow").addClass("hideY")
            $("#fdTenureYear").parent().hide();
            $("#fdTenureMon").parent().hide();
            $("#fdTenureYear").val(0);
            $("#fdTenureMon").val(0);
        }),
        $("#radioYMD").on("change", function () {
            $(".tenureSel.selArrow").removeClass("hideY")
            $("#fdTenureYear").parent().show();
            $("#fdTenureMon").parent().show();
        }),
        $("#fdTenureYear").change(function () {
            $("#fdTenureDays").val("0"),
                0 == $("#fdTenureYear").val() && $("#fdTenureMon").val(6);
            var e = !0;
            10 == $("#fdTenureYear").val() && ($("#fdTenureMon").val("0"),
                $("#fdTenureDays").val("0"),
                $("#fdTenureMon").prop("disabled", !0),
                $("#fdTenureDays").prop("disabled", !0),
                e = !1),
                9 == $("#fdTenureYear").val() && 12 == $("#fdTenureMon").val() && ($("#fdTenureDays").val("0"),
                    $("#fdTenureDays").prop("disabled", !0),
                    e = !1),
                9 == $("#fdTenureYear").val() && 12 == $("#fdTenureMon").val() && ($("#fdTenureDays").val("0"),
                    $("#fdTenureDays").prop("disabled", !0),
                    e = !1),
                !0 == e && ($("#fdTenureMon").prop("disabled", !1),
                    $("#fdTenureDays").prop("disabled", !1)),
                RemainingDays = 3654 - DaysCount(),

                $(document).ready(function () {
                    $("#fdTenureDays").attr({
                        max: RemainingDays
                    })
                }),
                Dates(),
                "Quarterly Payout" == $("#FdepType").val() && MaturityQP(),
                "Monthly Payout" == $("#FdepType").val() && MaturityMP(),
                "Short Term FD" == $("#FdepType").val() && MaturityQP(),
                "Cumulative" == $("#FdepType").val() && Cumulative()
        }),
        $("#fdTenureMon").change(function () {
            $("#fdTenureDays").val("0"),
                "0" == $("#fdTenureYear").val() && 6 > $("#fdTenureMon").val() && $("#fdTenureMon").val(6);
            var e = !0;
            9 == $("#fdTenureYear").val() && 12 == $("#fdTenureMon").val() && ($("#fdTenureDays").val("0"),
                $("#fdTenureDays").prop("disabled", !0),
                e = !1),
                !0 == e && ($("#fdTenureMon").prop("disabled", !1),
                    $("#fdTenureDays").prop("disabled", !1)),
                RemainingDays = 3654 - DaysCount(),

                $(document).ready(function () {
                    $("#fdTenureDays").attr({
                        max: RemainingDays
                    })
                }),
                Dates(),
                "Quarterly Payout" == $("#FdepType").val() && MaturityQP(),
                "Monthly Payout" == $("#FdepType").val() && MaturityMP(),
                "Short Term FD" == $("#FdepType").val() && MaturityQP(),
                "Cumulative" == $("#FdepType").val() && Cumulative()
        }),
        $("#fdTenureDays").on("keyup keydown", function (e) {

            $("#radioDays").is(":checked") && $(this).val() > 3654 && 46 != e.keyCode && 8 != e.keyCode && (e.preventDefault(),
                $(this).val(0)),
                $("#radioYMD").is(":checked") && $(this).val() > RemainingDays && 46 != e.keyCode && 8 != e.keyCode && (e.preventDefault(),
                    $(this).val(RemainingDays))
        }),
        $("#fdTenureDays").change(function () {
            var e = $("#fdTenureDays").val();
            $("#radioYMD").is(":checked") ? (Dates(),
                "Quarterly Payout" == $("#FdepType").val() && MaturityQP(),
                "Monthly Payout" == $("#FdepType").val() && MaturityMP(),
                "Short Term FD" == $("#FdepType").val() && MaturityQP(),
                "Cumulative" == $("#FdepType").val() && Cumulative()) : $("#radioDays").is(":checked") && e >= 7 && ($("#fdTenureMon").val(0),
                    $("#fdTenureYear").val(0),
                    OnlyDates(),
                    "Quarterly Payout" == $("#FdepType").val() && MaturityQP(),
                    "Monthly Payout" == $("#FdepType").val() && MaturityMP(),
                    "Short Term FD" == $("#FdepType").val() && MaturityQP(),
                    "Cumulative" == $("#FdepType").val() && Cumulative())
        }),
        $("#fdAmtDeposit").change(function () {
            Dates(),
                "Quarterly Payout" == $("#FdepType").val() && MaturityQP(),
                "Monthly Payout" == $("#FdepType").val() && MaturityMP(),
                "Short Term FD" == $("#FdepType").val() && MaturityQP(),
                "Cumulative" == $("#FdepType").val() && Cumulative()
        }),
        $("#loanAmtSlider").change(function () {
            Dates(),
                "Quarterly Payout" == $("#FdepType").val() && MaturityQP(),
                "Monthly Payout" == $("#FdepType").val() && MaturityMP(),
                "Short Term FD" == $("#FdepType").val() && MaturityQP(),
                "Cumulative" == $("#FdepType").val() && Cumulative()
        }),
        $("#FdepType").change(function () {
            Dates(),
                $(".perMPCol,.perQuaterCol").hide(),
                "Quarterly Payout" == $("#FdepType").val() && ($("#fdTenureMon").val(6),
                    $("#fdTenureDays").val(0),
                    $("#fdTenureYear").prop("disabled", !1),
                    10 == $("#fdTenureYear").val() && ($("#fdTenureMon").val(0),
                        $("#fdTenureDays").val(0),
                        "#fdTenureMon".prop("disabled", !0)),
                    $("#fdTenureMon").prop("disabled", !1),
                    diffChangeVal(),
                    MaturityQP()),
                "Monthly Payout" == $("#FdepType").val() && ($("#fdTenureMon").val(6),
                    $("#fdTenureDays").val(0),
                    $("#fdTenureYear").prop("disabled", !1),
                    10 == $("#fdTenureYear").val() && ($("#fdTenureMon").val(0),
                        $("#fdTenureDays").val(0),
                        "#fdTenureMon".prop("disabled", !0)),
                    $("#fdTenureMon").prop("disabled", !1),
                    diffChangeVal(),
                    MaturityMP()),
                "Short Term FD" == $("#FdepType").val() && (alert("Tenure upto 180 days"),
                    $("#fdTenureDays").val(7),
                    $("#fdTenureYear").val(0),
                    $("#fdTenureYear").prop("disabled", !0),
                    $("#fdTenureMon").val(0),
                    $("#fdTenureMon").prop("disabled", !0),
                    proceed = !1,
                    $("#fdTenureDays").prop("disabled", !1),
                    e(),
                    MaturityQP()),
                "Cumulative" == $("#FdepType").val() && ($("#fdTenureMon").val(6),
                    $("#fdTenureYear").prop("disabled", !1),
                    10 == $("#fdTenureYear").val() && ($("#fdTenureMon").val(0),
                        $("#fdTenureDays").val(0),
                        "#fdTenureMon".prop("disabled", !0)),
                    $("#fdTenureMon").prop("disabled", !1),
                    diffChangeVal(),
                    Cumulative())
        }),
        $("#fdTenureDays").change(function () {
            "Short Term FD" == $("#FdepType").val() && ($("#fdTenureDays").prop("disabled", !1),
                $("#fdTenureDays").val() > 180 && $("#fdTenureDays").val(180),
                7 > $("#fdTenureDays").val() && $("#fdTenureDays").val(7),
                e(),
                MaturityQP())
        }),
        $("#fdCategory").change(function () {
            Dates(),
                e(),
                "Quarterly Payout" == $("#FdepType").val() && MaturityQP(),
                "Monthly Payout" == $("#FdepType").val() && MaturityMP(),
                "Short Term FD" == $("#FdepType").val() && (e(),
                    MaturityQP()),
                "Cumulative" == $("#FdepType").val() && Cumulative()
        }),
        $("#Tenure").change(function () {
            $("#fdTenureDays").val(0)
        })
});
var flag = !1;
function validateNetWeight(e) {
    return "" == e.val() || 0 == e.val() ? (e.parents(".inputBox").addClass("errorBr"),
        flag = !1) : (e.parents(".inputBox").removeClass("errorBr"),
            flag = !0),
        flag
}
function calEMIval() {
    // debugger;
    var e = $("#fdAmtDeposit").val().replace(/,/g, "")
        , t = 12 * $("#tenure").val()
        , r = calculate_emi(e, t, "0");
    $("#lblEMIAmt").text(dispNum(r.emi)),
        $("#princAmt").text($("#fdAmtDeposit").val()),
        $("#totalPayAmt").text(dispNum(r.emi * t)),
        $("#intrAmt").text(dispNum(r.emi * t - e));
    var n = (r.emi * t - e) * 100 / e;
    // chartDonut(100 - n, n)
}
function dispNum(e) {
    var t = Math.round(e);
    t += "",
        x1 = (x = t.split("."))[0],
        x2 = x.length > 1 ? "." + x[1] : "";
    for (var r = /(\d+)(\d{3})/, n = 0, i = parseInt(String(x1).length / 2 - 1); r.test(x1) && (n > 0 ? x1 = x1.replace(r, "$1,$2") : (x1 = x1.replace(r, "$1,$2"),
        r = /(\d+)(\d{2})/),
        n++,
        0 != --i);)
        ;
    return x1 + x2
}
function calculate_emi(e, t, r, n) {
    var i = t / 12 / 100
        , o = {};
    o.emi = e * i / (1 - Math.pow(1 / (1 + i), r)),
        o.processingFee = n * e / 100,
        o.totalIntrest = o.emi * r - e,
        o.totalPayment = o.emi * r,
        o.quaterAmt = e / 4,
        o.q1 = 0,
        o.q2 = 0,
        o.q3 = 0,
        o.q4 = 0;
    var l = o.totalPayment;
    o.row = [],
        o.anual = [],
        o.row[0] = {},
        o.row[0].os = l,
        o.row[0].pb = e,
        o.row[0].ip = e * i,
        o.row[0].pp = o.emi - o.row[0].ip;
    for (var s = 1; l > 0;)
        l -= o.emi,
            o.row[s] = {},
            o.row[s].os = o.row[s - 1].os - o.emi,
            o.row[s].pb = o.row[s - 1].pb - o.emi + o.row[s - 1].ip,
            o.row[s].ip = o.row[s].pb * i,
            o.row[s].pp = o.emi - o.row[s].ip,
            0 == o.q1 && o.row[s].pb < 3 * o.quaterAmt && (o.q1 = s),
            0 == o.q2 && o.row[s].pb < 2 * o.quaterAmt && (o.q2 = s - o.q1),
            0 == o.q3 && o.row[s].pb < o.quaterAmt && (o.q3 = s - o.q2 - o.q1),
            0 == o.q4 && o.row[s].pb < 0 && (o.q4 = s - o.q3 - o.q2 - o.q1),
            s += 1;
    var u = 0
        , p = 0;
    for (i = 0; i < o.row.length - 1; i++)
        if (u += o.row[i].ip,
            p += o.row[i].pp,
            (i + 1) % 12 == 0) {
            var y = parseInt(i / 12);
            o.anual[y] = {},
                o.anual[y].ip = u,
                o.anual[y].pb = o.row[12 * y].pb,
                o.anual[y].pp = p,
                u = 0,
                p = 0
        }
    return o
}
function Getdecimal(e) {
    return a = e.keyCode || e.which,
        b = $("#interest_rate").val().replace("%", ""),
        !(46 === a && b.indexOf(".") >= 0) && (!(8 != a && 0 != a && (a < 48 || a > 57)) || 46 == a) && void 0
}
function digits(e) {
    return String(e).replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")
}
function getRates(e) {
    var t = `[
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
    {"SDay":"457","EDay":"546","Deposits":"6.60","Deposits1to5":"7.10"},
    {"SDay":"547","EDay":"730","Deposits":"6.60","Deposits1to5":"7.10"},
    {"SDay":"731","EDay":"1094","Deposits":"6.50","Deposits1to5":"7.00"},
    {"SDay":"1095","EDay":"1825","Deposits":"6.50","Deposits1to5":"7.00"},
    {"SDay":"1826","EDay":"3654","Deposits":"6.50","Deposits1to5":"7.25"}]`
        , r = ""
        , n = ""
        , i = $.parseJSON(t);
    $.each(i, function (t, i) {
        (matDtl = parseInt(e) >= parseInt(i.SDay) && parseInt(e) <= parseInt(i.EDay)) && (r = " SDay : " + i.SDay + " EDay : " + i.EDay + " Rate of Interest(Normal) : " + i.Deposits + "% Rate of Interest(Senior Citizen) : " + i.Deposits1to5 + "%",
            $("#fdCategory #radio1").is(":checked") && (n = i.Deposits + "%"),
            $("#fdCategory #radio2").is(":checked") && (n = i.Deposits1to5 + "%"))
    }),
        $("#fdResIntRate").html(n)
}
function MaturityQP() {
    var e = 0
        , t = 12 * parseInt($("#fdTenureYear").val()) + parseInt($("#fdTenureMon").val());
    "" != $("#fdTenureDays").val() && (e = parseInt($("#fdTenureDays").val()));
    var r = $("#fdAmtDeposit").val().replace(/\,/g, "")
        , n = parseFloat($("#fdResIntRate").text()) / 100
        , i = parseFloat($("#fdResIntRate").text()) / 100;

    var o = Math.round(r * (1 + n * t / 12) + r * e * i / 365);
    if (console.log(o),
        "Short Term FD" == $("#FdepType").val())
        $(".MatureAmount").text(digits(o));
    else {
        $(".MatureAmount").text(o.toLocaleString('en-IN')),
            $(".perQuaterCol").show();
        var l = parseFloat(r * n * 3 / 12);
        $(".perQuaterAmt").text(digits(l.toFixed(0)))
    }
    $(".InterestAmount").text(digits(o - r))
    chartDonut(r, o - r)
}
function MaturityMP() {
    var e = 0
        , t = 12 * parseInt($("#fdTenureYear").val()) + parseInt($("#fdTenureMon").val());
    "" != $("#fdTenureDays").val() && (e = parseInt($("#fdTenureDays").val()));
    var r = $("#fdAmtDeposit").val().replace(/\,/g, "")
        , n = parseFloat($("#fdResIntRate").text()) / 100
        , i = parseFloat($("#fdResIntRate").text()) / 100;

    var o = i / 4 / (Math.pow(1 + i / 12, 2) + (1 + i / 12) + 1) * 12;

    var l = r * o / 12 * t + r * o * e / 365 + r;

    $(".MatureAmount").text((Number(r)+Math.round(l)).toLocaleString('en-IN')),
        $(".InterestAmount").text(digits(Math.round(l))),
        $(".perMPCol").show();
    var s = parseFloat(r * o / 12);
    $(".perMPAmt").text(digits(s.toFixed(0)))
    chartDonut(r, Math.round(l))
    
}
function Cumulative() {
    var e = 0
        , t = 12 * parseInt($("#fdTenureYear").val()) + parseInt($("#fdTenureMon").val());
    "" != $("#fdTenureDays").val() && (e = parseInt($("#fdTenureDays").val()));
    var r = $("#fdAmtDeposit").val().replace(/\,/g, "")
        , n = parseFloat($("#fdResIntRate").text()) / 100
        , i = parseFloat($("#fdResIntRate").text()) / 100;

    var o = Math.round(Math.pow(1 + i / 4, Math.floor(t / 3)) * r);

    var l = Math.round(e * i * o / 365 + (t - 3 * Math.floor(t / 3)) * 30.5 * (i / 365) * o);

    var s = Math.round(o + l);

    $(".MatureAmount").text(s.toLocaleString('en-IN')),
        $(".InterestAmount").text(digits(s - r))
    chartDonut(r, s - r);
}
function Dates() {
    var e = 0
        , t = 0
        , r = 0
        , n = new Date;
    "" != $("#fdTenureYear").val() && (e = parseInt($("#fdTenureYear").val()),
        n.setFullYear(n.getFullYear() + e)),
        "" != $("#fdTenureMon").val() && (t = parseInt($("#fdTenureMon").val()),
            n.setMonth(n.getMonth() + t)),
        "" != $("#fdTenureDays").val() && (r = parseInt($("#fdTenureDays").val()),
            n.setDate(n.getDate() + r));
    var i = n.getDate()
        , o = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"][n.getMonth()]
        , l = n.getMonth()
        , s = n.getFullYear();
    $("#fdMaturityDate").text(i + " " + o + " " + s);
    var u = new Date
        , p = new Date(s, l, i)
        , y = Math.round(new Date(p - u) / 1e3 / 60 / 60 / 24);
    getRates(y + 1)
}
function DaysCount() {
    var e = 0
        , t = 0
        , r = 0
        , n = new Date;
    "" != $("#fdTenureYear").val() && (e = parseInt($("#fdTenureYear").val()),
        n.setFullYear(n.getFullYear() + e)),
        "" != $("#fdTenureMon").val() && (t = parseInt($("#fdTenureMon").val()),
            n.setMonth(n.getMonth() + t)),
        "" != $("#fdTenureDays").val() && (r = parseInt($("#fdTenureDays").val()),
            n.setDate(n.getDate() + r));
    var i, o = n.getDate(), l = n.getMonth(), s = n.getFullYear(), u = new Date, p = new Date(s, l, o);
    return Math.round(new Date(p - u) / 1e3 / 60 / 60 / 24) + 1
}
function OnlyDates() {
    var e = 0
        , t = new Date;
    "" != $("#fdTenureDays").val() && (e = parseInt($("#fdTenureDays").val()),
        t.setDate(t.getDate() + e));
    var r = t.getDate()
        , n = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"][t.getMonth()]
        , i = t.getMonth()
        , o = t.getFullYear();
    $("#fdMaturityDate").text(r + " " + n + " " + o);
    var l = new Date
        , s = new Date(o, i, r)
        , u = Math.round(new Date(s - l) / 1e3 / 60 / 60 / 24);
    getRates(u + 1)
}
$(".inpt").change(function () {
    calEMIval()
});