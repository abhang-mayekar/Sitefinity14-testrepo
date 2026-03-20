$('#btnupload').click(function (e) {
    //Check validations for other inputs on the page

    //Get the excel file same as above
    $('#fail_success_msg').text("Uploading.....");
    var fileUpload = $("#ExcelFile").get(0);
    var files = fileUpload.files;
    if (files.length > 0) {
        // Create FormData object  
        var fileData = new FormData();
        fileData.append(files[0].name, files[0]);

        $.ajax({
            type: 'POST',
            url: '/RmContactDetails/Upload',
            async: true,
            contentType: false, // Not to set any content header  
            processData: false, // Not to process data 
            cache: false,
            data: fileData,
            success: function (data) {
                $('#fail_success_msg').text('');
                var msg = '';
                if (data.Message.includes('[') == true) {
                    $.each(JSON.parse(data.Message), function (index, value) {
                        msg += index + 1 + ') ' + value + '\n';
                    });
                }
                else {
                    msg = data.Message;
                }
                alert(msg);
                $('#ExcelFile').val('');
            },
            error: function (data) {
                $('#fail_success_msg').text('');
                alert(data.Message);
                $('#ExcelFile').val('');
            }
        });
    }
    else {
        $('#fail_success_msg').text('');
        alert("Please select file for upload.");
    }
    return false;
});


$("#ddlRmCity").change(function () {
    var city = this.value;
    var label = $('#label_code').val();
    var data = {
        'labelCode': label, 'rmCity': city
    }

    $.ajax
        ({
            url: '/RmContactDetails/RmContactDetail',
            type: 'POST',
            async: true,
            data: data,
            success: function (result) {
                if (result.Status == '0') {
                    $.each(result.Data, function (i, result) {
                        $('#name').text(result[0].Value);
                        $('#email').html('');
                        $('#email').append('<a href="' + result[1].Value + '">' + result[1].Value + '</a>');
                        $('#phone').html('');
                        $('#phone').append('<a href="tel:' + result[2].Value + '">' + result[2].Value + '</a>')
                    });
                }
                else {
                    alert("Data not found.")
                    $('#name').text('');
                    $('#email').html('');
                    $('#phone').html('');
                }
            },
            error: function () {
                alert("Something went wrong..")
            },
        });
});