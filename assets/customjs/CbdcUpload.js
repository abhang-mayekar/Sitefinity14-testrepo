
    $('#btnCBDCupload').on('click', function () {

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
    url: '/CBDCMarchantDetails/Upload',
    async: true,
    contentType: false, // Not to set any content header
    processData: false, // Not to process data
    cache: false,
    data: fileData,
    success: function (data) {
        $('#fail_success_msg').text('');
    var msg = '';
    if (data.Message.includes('[') == true) {
        msg = data.successCount + " records successfully uploaded\n" + "List of rows which are not inserted\n"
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

