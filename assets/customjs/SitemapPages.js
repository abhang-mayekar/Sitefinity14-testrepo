$(document).ready(function () {
       
   
   
    $("#generatenow").click(function () {
        $.ajax({
            url: '/SitemapPagesController/InsertIntoSitemap',
            type: 'GET',
            dataType: 'json',
            success: function (result) {
                console.log(result.message); // Handle the response
            },
            error: function (error) {
                console.error('Error: ', error);
            }
        });
    });
  
  
    EncryptFunctionDeveloper = function (event) {
        try {
            var key = CryptoJS.enc.Utf8.parse('8632464532410986');
            var iv = CryptoJS.enc.Utf8.parse('8632464532410986');

            var encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(event.toString()), key, {
                keySize: 128 / 8,
                iv: iv,
                mode: CryptoJS.mode.CBC,
                padding: CryptoJS.pad.Pkcs7
            });
            return encrypted.toString();
        } catch (e) { }
    }
});


