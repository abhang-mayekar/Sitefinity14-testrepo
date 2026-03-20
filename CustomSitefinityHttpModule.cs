using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Web;
using System.Web.Hosting;
using Telerik.Sitefinity.Abstractions;
using Telerik.Sitefinity.Web;

namespace AxisBank_Revamp
{
    public class CustomSitefinityHttpModule : SitefinityHttpModule
    {
        private readonly static string systemRestartingHtml;

        private readonly static string systemUpgradingHtml;

        private readonly static string redirectToUrlScript;

        static CustomSitefinityHttpModule()
        {
            CustomSitefinityHttpModule.systemRestartingHtml = "\r\n<html>\r\n  <head>\r\n    <script src=\"https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js\"></script>\r\n  </head>\r\n  <body>\r\n    <div align=\"center\">\r\n      <section>\r\n<img src=\"https://www.axis.bank.in/assets/images/logo.png\" />\r\n      \t<h1>Please wait the website is loading...</h1>\r\n      \t  <div>\r\n\t      \t  <progress></progress>\r\n\t      \t  <br/><br/>\r\n      \t  </div>\r\n\t  </section>\r\n    </div>\r\n    <input type=\"hidden\" id=\"applicationVirtualPath\" value=\"{0}\" />\r\n    <script type=\"text/javascript\">{1}</script>\r\n  </body>\r\n</html>";
            CustomSitefinityHttpModule.systemUpgradingHtml = "\r\n<html>\r\n  <head>\r\n    <script src=\"https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js\"></script>\r\n  </head>\r\n  <body>\r\n    <div align=\"center\">\r\n      <section>\r\n      \t<h1>Please wait the website is loading...</h1>\r\n      \t  <div>\r\n\t      \t  <progress></progress>\r\n\t      \t  <br/><br/>\r\n      \t  </div>\r\n\t  </section>\r\n    </div>\r\n    <input type=\"hidden\" id=\"applicationVirtualPath\" value=\"{0}\" />\r\n    <script type=\"text/javascript\">{1}</script>\r\n  </body>\r\n</html>";
            CustomSitefinityHttpModule.redirectToUrlScript = "\r\n; (function () {\r\nvar appVirtualPath = document.getElementById('applicationVirtualPath') ? document.getElementById('applicationVirtualPath').value : '';\r\nvar getURLParameter = function (name) {\r\n    return decodeURIComponent((new RegExp('[?|&]' + name + '=' + '([^&;]+?)(&|#|;|$)').exec(location.search) || [, \"\"])[1].replace(/\\+/g, '%20')) || null\r\n};\r\nvar redirectToReturnUrl = function () {\r\n    var returnUrl = getURLParameter('ReturnUrl');\r\n    window.location = returnUrl ? returnUrl : location.protocol() + '://' + location.host();\r\n};\r\nvar getAppStatus = function () {\r\n    var request = new XMLHttpRequest();\r\n    request.open('GET', appVirtualPath + '/appstatus', false);\r\n    request.send();\r\n    if (request.status === 404) {\r\n        redirectToReturnUrl();\r\n    }\r\n};\r\nvar getAppStatusInterval = function () {\r\n    setInterval(function () {\r\n        getAppStatus();\r\n    }, 3000);\r\n};\r\ngetAppStatus();\r\ngetAppStatusInterval();\r\n})();\r\n";
        }

        //        private static readonly string systemRestartingHtml = @"
        //        <html>
        //          <head>
        //            <script src=""https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js""></script>
        //            <script>
        //    window.onload = function() {
        //        setTimeout((function() {
        //            var i = document.getElementById(""loader"");
        //            i.style.WebkitTransition = ""visibility .5s, opacity .5s"",
        //            i.style.opacity = ""0"",
        //            i.style.visibility = ""hidden""
        //        }), 10)};
        //</script>


        //          </head>
        //          <body>

        //            <div id=""loader"">
        //<div class=""loaderContent"">
        //             <section>
        //            <img src=""/assets/images/loader.gif"" alt=""loader"" width=""220"" height=""145"" data-sf-ec-immutable="""" /> 
        //        	  </section>
        //            </div>
        //</div>
        //            <input type=""hidden"" id=""applicationVirtualPath"" value=""{0}"" />
        //            <script type=""text/javascript"">{1}</script>
        //          </body>
        //        </html>";
        //        // private static readonly string systemRestartingHtml = "\r\n<html>\r\n  <head>\r\n    <script src=\"https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js\"></script>\r\n  </head>\r\n  <body>\r\n\n\n\n\n\n\n    <div align=\"center\">\r\n      <section>\r\n<img style=\"width: 16.66666667%;height 63.8906px\" src=\"https://ltfs-sf.idealake.com/assets/images/logo.svg\" />\r\n\n\n\n\n\n\n      \t\r\n      \t  	<br/><br/>  <div>	 <img src = \"https://ltfs-sf.idealake.com/assets/images/loader.gif\" /><span class=\"siteloader\" ></span><br/><br/></div>\r\n\t  </section>\r\n    </div>\r\n    <input type=\"hidden\" id=\"applicationVirtualPath\" value=\"{0}\" />\r\n    <script type=\"text/javascript\">{1}</script>\r\n  </body>\r\n</html>";

        //        private static readonly string systemUpgradingHtml = @"
        //<html>
        //  <head>
        //    <script src=""https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js""></script>
        //  </head>
        //  <body>
        //    <div align=""center"">
        //      <section>
        //      	<h1>Please wait the website is loading...</h1>
        //      	  <div>
        //	      	  <progress></progress>
        //	      	  <br/><br/>
        //      	  </div>
        //	  <section>
        //    </div>
        //    <input type=""hidden"" id=""applicationVirtualPath"" value=""{0}"" />
        //    <script type=""text/javascript"">{1}</script>
        //  </body>
        //</html>";

        //        private static readonly string redirectToUrlScript = @"
        //; (function () {
        //var appVirtualPath = document.getElementById('applicationVirtualPath') ? document.getElementById('applicationVirtualPath').value : '';
        //var getURLParameter = function (name) {
        //    return decodeURIComponent((new RegExp('[?|&]' + name + '=' + '([^&;]+?)(&|#|;|$)').exec(location.search) || [, """"])[1].replace(/\+/g, '%20')) || null
        //};
        //var redirectToReturnUrl = function () {
        //    var returnUrl = getURLParameter('ReturnUrl');
        //    window.location = returnUrl ? returnUrl : location.protocol() + '://' + location.host();
        //};
        //var getAppStatus = function () {
        //    var request = new XMLHttpRequest();
        //    request.open('GET', appVirtualPath + '/appstatus', false);
        //    request.send();
        //    if (request.status === 404) {
        //        redirectToReturnUrl();
        //    }
        //};
        //var getAppStatusInterval = function () {
        //    setInterval(function () {
        //        getAppStatus();
        //    }, 3000);
        //};
        //getAppStatus();
        //getAppStatusInterval();
        //})();
        //";

        //        protected override void OnSystemRestarting(HttpContext context, string html = null, string scriptUrl = null)
        //        {
        //            CustomSitefinityHttpModule.DisplayPage(context, CustomSitefinityHttpModule.systemRestartingHtml);

        //        }

        //        protected override void OnSystemUpgrading(HttpContext context, string html = null, string scriptUrl = null)
        //        {
        //            CustomSitefinityHttpModule.DisplayPage(context, CustomSitefinityHttpModule.systemUpgradingHtml);
        //        }

        //        private static void DisplayPage(HttpContext context, string html)
        //        {
        //            var applicationVirtualPath = HostingEnvironment.ApplicationVirtualPath.TrimEnd('/') ?? string.Empty;

        //            context.Response.AddHeader("Content-Type", "text/html; charset=" + context.Response.Charset);
        //            context.Response.StatusCode = 200;

        //            context.Response.Write(string.Format(html, applicationVirtualPath, CustomSitefinityHttpModule.redirectToUrlScript));

        //            context.ApplicationInstance.CompleteRequest();
        //        }
        private static void DisplayPage(HttpContext context, string html)
        {
            string applicationVirtualPath = HostingEnvironment.ApplicationVirtualPath;

            Log.Write("ApplicationVirtualPath: {0}".Arrange(applicationVirtualPath), ConfigurationPolicy.Trace);

            char[] chrArray = new char[] { '/' };
            string str = applicationVirtualPath.TrimEnd(chrArray) ?? string.Empty;
            context.Response.AddHeader("Content-Type", string.Concat("text/html; charset=", context.Response.Charset));
            context.Response.StatusCode = 503;
            context.Response.TrySkipIisCustomErrors = true;

            var markup = string.Format(html, str, CustomSitefinityHttpModule.redirectToUrlScript);
            Log.Write("Markup {0}".Arrange(markup), ConfigurationPolicy.Trace);

            context.Response.Write(markup);
            context.ApplicationInstance.CompleteRequest();
        }

        protected override void OnSystemRestarting(HttpContext context, string html = null, string scriptUrl = null)
        {
            Log.Write("OnSystemRestarting called", ConfigurationPolicy.Trace);
            string imageUrl = ConfigurationManager.AppSettings["SystemRestartImageUrl"] ?? "/lt-logo.png"; // Fallback image

            string updatedHtml = CustomSitefinityHttpModule.systemRestartingHtml.Replace("{ImageUrl}", imageUrl);

            CustomSitefinityHttpModule.DisplayPage(context, updatedHtml);
           // CustomSitefinityHttpModule.DisplayPage(context, CustomSitefinityHttpModule.systemRestartingHtml);
        }

        protected override void OnSystemUpgrading(HttpContext context, string html = null, string scriptUrl = null)
        {
            Log.Write("OnSystemUpgrading called", ConfigurationPolicy.Trace);

            CustomSitefinityHttpModule.DisplayPage(context, CustomSitefinityHttpModule.systemUpgradingHtml);
        }
    }
}