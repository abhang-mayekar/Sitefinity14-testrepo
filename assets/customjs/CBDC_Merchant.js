
var count = 0;
var dataList = []
var selectedMerchantValue;
$(document).ready(function () {

    $.ajax
        ({
            url: '/CBDCMarchantDetails/GetCBDC_Dropdownlist',
            type: 'POST',
            async: true,
            dataType: 'json',
            data: {'cmd':'state'},
            success: function (result) {
                if (result.Status == '0') {
                    $(".stateBox").html('');
                   // localStorage.setItem("data", JSON.stringify(result.Data))
                    var newSelect = $("<select id='dropdownState'>");
                    newSelect.append('<option value="" disabled selected>- Select State -</option>')
                    $.each(result.Data, function (i, result) {
                        newSelect.append("<option value='" + result[0].Value + "'>" + result[0].Value + "</option>");
                        });
                        // Append the new <select> to the container
                    $(".stateBox").append(newSelect);
                    
                }
                else {
                    alert("Data not found.")
                }
            },
            error: function () {
                alert("Something went wrong..")
            },
        });


});
$(document).on("change", "#dropdownState", function () {
    dataList=[]
    $('#serchMerchant').val('')
    selectedMerchantValue = '';
    $('#serchMerchant').prop('disabled', true)
    $('#dropdownPin').prop('disabled',true)
    $('#dropdownPin').val('')
    $('#dataContainer').html('');
    $('#loadMore').prop('hidden', true)
    $('.noMore').hide();
    $('#goBtn').prop('disabled', true)
    var state = $(this).val();
    var data = { 'state': state,'cmd':'city' }
    $.ajax
        ({
            url: '/CBDCMarchantDetails/GetCBDC_Dropdownlist',
            type: 'POST',
            async: true,
            dataType: 'json',
            data: data,
            success: function (result) {
                if (result.Status == '0') {
                    $(".cityBox").html('');
                    // localStorage.setItem("data", JSON.stringify(result.Data))
                    var newSelect = $("<select id='dropdownCity'>");
                    newSelect.append('<option value="" disabled selected>- Select City -</option>')
                    $.each(result.Data, function (i, result) {
                        newSelect.append("<option value='" + result[0].Value + "'>" + result[0].Value + "</option>");
                    });
                    // Append the new <select> to the container
                    $(".cityBox").append(newSelect);

                }
                else {
                    alert("Data not found.")
                }
            },
            error: function () {
                alert("Something went wrong..")
            },
        });
})

$(document).on("change", "#dropdownCity", function () {
    dataList = []
    $('#serchMerchant').val('')
    selectedMerchantValue = '';
    $('#dataContainer').html('');
    $('#loadMore').prop('hidden', true)
    $('.noMore').hide();
    $('#goBtn').prop('disabled', true)
    var city = $(this).val();
    var state = $('#dropdownState').val();
    var data = { 'city': city,'cmd':'pincode','state': state}
    $.ajax
        ({
            url: '/CBDCMarchantDetails/GetCBDC_Dropdownlist',
            type: 'POST',
            async: true,
            dataType: 'json',
            data: data,
            success: function (result) {
                if (result.Status == '0') {
                    dataList = []
                    $(".pinBox").html('');
                    // localStorage.setItem("data", JSON.stringify(result.Data))
                    var newSelect = $("<select id='dropdownPin'>");
                    newSelect.append('<option value="" disabled selected>- Select Pincode -</option>')
                    $.each(result.Data, function (i, result) {
                        newSelect.append("<option value='" + result[0].Value + "'>" + result[0].Value + "</option>");
                       // serchOption.push(result[1].Value);
                    });
                    // Append the new <select> to the container
                    $(".pinBox").append(newSelect);

                    $.each(result.Data2, function (i, result) {
                        templist = {
                            name: result[0].Value,
                            address: result[1].Value
                        }
                        dataList.push(templist);
                    });
                    
                    $('#serchMerchant').prop('disabled', false)
                    var options = {
                        data: dataList,
                        getValue: function (dataList) {
                            return dataList.name + ' (' + dataList.address + ')'; // Return the value of the data item as is

                        },
                        list: {
                            onSelectItemEvent: function () {
                                selectedMerchantValue = '';
                                const selectedItem = $("#serchMerchant").getSelectedItemData();
                                if (selectedItem) {
                                    $("#serchMerchant").val(selectedItem.name);
                                    selectedMerchantValue = $("#serchMerchant").getSelectedItemData().name;
                                }
                            },
                            onChooseEvent: function () {
                                // Remove the highlight from other suggestions
                                //$('.easy-autocomplete-container ul li').removeClass('selected');

                                // Highlight the selected suggestion
                                //$(this).addClass('selected');
                               // selectedMerchantValue = $("#serchMerchant").getSelectedItemData().name;
                                const selectedItem = $("#serchMerchant").getSelectedItemData();
                                if (selectedItem) {
                                    $("#serchMerchant").val(selectedItem.name);
                                    selectedMerchantValue = $("#serchMerchant").getSelectedItemData().name;
                                }
                                if (event.keyCode === 13) {
                                  //  selectedMerchantValue = $("#serchMerchant").getSelectedItemData().name;
                                    // Trigger search or result selection action
                                    $("#eac-container-serchMerchant>ul").css('display', 'none');
                                    $("#goBtn").click();
                                    event.preventDefault(); // Prevent form submission
                                }
                               
                            },
                            match: {
                                enabled: true
                            },
                            maxNumberOfElements: 200,
                            scroll: true
                        },
                        
                        template: {
                            type: "custom", // Use custom template function
                            method: function (value, item) {
                                return value; // Display the value as is
                            },
                        },
                    };
                    // Initialize the autocomplete
                    $("#serchMerchant").easyAutocomplete(options);
                    //$("#serchMerchant").on("input", function () {
                    //    var maxLength = 200; // Set the maximum length you want to allow
                    //    var inputValue = $(this).val();

                    //    if (inputValue.length > maxLength) {
                    //        $(this).val(inputValue.substring(0, maxLength));
                    //    }
                    //});
                    // Disable typing once the maximum character limit is reached
                    $("#serchMerchant").on("keypress", function (event) {
                        selectedMerchantValue = '';

                        var maxLength = 200; // Set the maximum length you want to allow
                        var inputValue = $(this).val();
                        var key = event.keyCode || event.charCode;

                        // Check if the key pressed will exceed the maximum length
                        if (inputValue.length >= maxLength) {
                            // Allow navigation keys (e.g., arrow keys, backspace) and prevent typing
                            if (
                                key !== 8 && // Backspace
                                key !== 9 && // Tab
                                key !== 35 && // End
                                key !== 36 && // Home
                                key !== 37 && // Left arrow
                                key !== 39 // Right arrow
                            ) {
                                event.preventDefault();
                            }
                        }

                        //if (event.keyCode === 13) {
                        //    // Trigger search or result selection action
                        //    $("#eac-container-serchMerchant>ul").css('display', 'none');
                        //    $("#goBtn").click();
                        //    event.preventDefault(); // Prevent form submission
                        //}
                    });

                }
                else {
                    alert("Data not found.")
                }
            },
            error: function () {
                alert("Something went wrong..")
            },
        });
})
var mainresult = 0;
$(document).on("change", "#dropdownPin", function () {
    $('.noMore').text('No More To View');
    dataList = []
    $('#serchMerchant').val('')
    selectedMerchantValue = '';
    $('#dataContainer').html('');
    $('#loadMore').prop('hidden', true)
    $('.noMore').hide();
    $('#goBtn').prop('disabled', true)
    var city = $('#dropdownCity').val();
    var state = $('#dropdownState').val();
    var pincode = $(this).val();
    var data = { 'city': city, 'state': state, 'pincode': pincode, 'cmd': 'merchantname' }
    
    $.ajax
        ({
            url: '/CBDCMarchantDetails/GetCBDC_Dropdownlist',
            type: 'POST',
            async: true,
            dataType: 'json',
            data: data,
            success: function (result) {
                if (result.Status == '0') {
                    dataList=[]
                    $.each(result.Data, function (i, result) {
                        templist = {
                            name: result[0].Value,
                            address: result[1].Value
                        }
                        dataList.push(templist);
                    });

                    var options = {
                        data: dataList,
                        getValue: function (dataList) {
                            return `${dataList.name} ( ${dataList.address})`; // Return the value of the data item as is
                        },
                        list: {
                            onSelectItemEvent: function () {
                                selectedMerchantValue = ''
                                const selectedItem = $("#serchMerchant").getSelectedItemData();
                                if (selectedItem) {
                                    $("#serchMerchant").val(selectedItem.name);
                                    selectedMerchantValue = $("#serchMerchant").getSelectedItemData().name;
                                }
                            },
                            onChooseEvent: function () {
                                const selectedItem = $("#serchMerchant").getSelectedItemData();
                                if (selectedItem) {
                                    $("#serchMerchant").val(selectedItem.name);
                                    selectedMerchantValue = $("#serchMerchant").getSelectedItemData().name;
                                }
                                //selectedMerchantValue = $("#serchMerchant").getSelectedItemData().name;
                                if (event.keyCode === 13) {
                                    // Trigger search or result selection action
                                    //selectedMerchantValue = $("#serchMerchant").getSelectedItemData().name;
                                    $("#eac-container-serchMerchant>ul").css('display', 'none');
                                    $("#goBtn").click();
                                    event.preventDefault(); // Prevent form submission
                                }
                                
                            },
                            match: {
                                enabled: true
                            },
                            maxNumberOfElements: 200
                        },
                       
                        template: {
                            type: "custom", // Use custom template function
                            method: function (value, item) {
                                return value; // Display the value as is
                            },
                        },
                    };
                    // Initialize the autocomplete
                    $("#serchMerchant").easyAutocomplete(options);
                    //$("#serchMerchant").on("input", function () {
                    //    var maxLength = 200; // Set the maximum length you want to allow
                    //    var inputValue = $(this).val();

                    //    if (inputValue.length > maxLength) {
                    //        $(this).val(inputValue.substring(0, maxLength));
                    //    }
                    //});
                    // Disable typing once the maximum character limit is reached
                    $("#serchMerchant").on("keypress", function (event) {
                        selectedMerchantValue = '';
                        var maxLength = 200; // Set the maximum length you want to allow
                        var inputValue = $(this).val();
                        var key = event.keyCode || event.charCode;

                        // Check if the key pressed will exceed the maximum length
                        if (inputValue.length >= maxLength) {
                            // Allow navigation keys (e.g., arrow keys, backspace) and prevent typing
                            if (
                                key !== 8 && // Backspace
                                key !== 9 && // Tab
                                key !== 35 && // End
                                key !== 36 && // Home
                                key !== 37 && // Left arrow
                                key !== 39 // Right arrow
                            ) {
                                event.preventDefault();
                            }
                        }

                        //if (event.keyCode === 13) {
                        //    // Trigger search or result selection action
                        //    $("#eac-container-serchMerchant>ul").css('display', 'none');
                        //    $("#goBtn").click();
                        //    event.preventDefault(); // Prevent form submission
                        //}
                    });
                }
                else {
                    alert("Data not found.")
                    dataList = []
                    $('#dataContainer').html('');
                    $('#loadMore').prop('hidden', true)
                }
            },
            error: function () {
                alert("Something went wrong..")
            },
        });

    pageNumber = 1;
    $('.noMore').hide();
    $('#dataContainer').html('');
    loadData();
    //if (mainresult >= 20) {
    //    $('#loadMore').prop('hidden', false)
    //}
})

$(document).on("input", "#serchMerchant", function () {
    $('.noMore').text('No Data Found');
    if ($('#serchMerchant').val() != '' && $('#serchMerchant').val() != null) {
        $('#goBtn').prop('disabled', false)
        $('.noMore').hide();
    }
    else if ($('#dropdownPin').val() != '' && $('#dropdownPin').val() != undefined && $('#dropdownPin').val() != null)
    {
        selectedMerchantValue = '';
        $('.noMore').text('No More To View');
        pageNumber = 1;
        $('.noMore').hide();
        $('#dataContainer').html('');
        loadData();
        $('#goBtn').prop('disabled', true)
        $('.noMore').hide();
    }
    else {

        $('#goBtn').prop('disabled', true)
        $('.noMore').hide();
    }
});


var pageNumber = 1, pageSize = 20;
$(document).on("click", "#goBtn", function () {
    $('#loadMore').prop('hidden', true)
    if ($('#serchMerchant').val() != '' && $('#serchMerchant').val() != null) {
        selectedMerchantValue = $('#serchMerchant').val();
    pageNumber = 1;
    $('.noMore').hide();
    $('#dataContainer').html('');
    
     loadData();
     //if (mainresult >= 20) {
     //    $('#loadMore').prop('hidden', false)
     //}
    }
    return false;
});

function loadData() {
    var city = $('#dropdownCity').val();
    var state = $('#dropdownState').val();
    var pincode = $('#dropdownPin').val();
    var merchant = selectedMerchantValue != '' ? selectedMerchantValue : $('#serchMerchant').val();
    mainresult = 0;
    var data = { 'city': city, 'state': state, 'pincode': pincode, 'merchantName': merchant, 'pageNumber': pageNumber, 'pageSize': pageSize }
    $.ajax
        ({
            url: '/CBDCMarchantDetails/GetCBDC_Merchantlist',
            type: 'POST',
            async: true,
            dataType: 'json',
            data: data, 
            success: function (result) {
                var merchantList = ''
                mainresult = result.Data.length;
                if (parseInt(result.Status) == 0) {
                // Append the new data to the container
                    $.each(result.Data, function (i, result) {
                        merchantList += '<div class="branchData" style="display: block"><table cellspacing="0" cellpadding="0" width="100%"><tr><th>Merchant Name</th><td>' + result[2].Value + '</td></tr>'
                        merchantList += '<tr><th>Address</th><td>' + result[3].Value + '</td></tr>'
                        merchantList += '<tr><th>Post Code</th><td>' + result[4].Value + '</td></tr>'
                        merchantList += '<tr><th>State</th><td>' + result[0].Value + '</td></tr>'
                        merchantList += '<tr><th>City</th><td>' + result[1].Value + '</td></tr></table></div>'
                });
                    $('#dataContainer').append(merchantList);
                // Increment the page number for the next request
                    pageNumber++;
                    if (mainresult >= 20) {
                        $('#loadMore').prop('hidden', false)

                    }
            } else {
                    // No more data to load, hide the "Load More" button
                    $('#loadMore').prop('hidden', true)
                   
                    $('.noMore').show();

            }
        },
        error: function () {
            console.log('Error occurred while loading more data.');
        }
    });
}

// Load more data when the "Load More" button is clicked
$('#loadMore').on('click', function () {
    loadData();
});



