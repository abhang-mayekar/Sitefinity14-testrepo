using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.UI;
using Telerik.Sitefinity.Web;

namespace AxisBank_Revamp.Common
{
    public static class HtmlScriptHelper
    {
        public static IHtmlString ScriptWithNonce(this HtmlHelper helper, string scriptPath)
        {
            var nonce = HttpContext.Current.Items["CSPNonce"] as string ?? "";
            var tag = $"<script src=\"{scriptPath}\" nonce=\"{nonce}\" type=\"text/javascript\"></script>";
            return new HtmlString(tag);
        }

        public static IHtmlString InlineScriptWithNonce(this HtmlHelper helper, string scriptContent)
        {
            var nonce = HttpContext.Current.Items["CSPNonce"] as string ?? "";
            var tag = $"<script nonce=\"{nonce}\" type=\"text/javascript\">{scriptContent}</script>";
            return new HtmlString(tag);
        }
    }


}