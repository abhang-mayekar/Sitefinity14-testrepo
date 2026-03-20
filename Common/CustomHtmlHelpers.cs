using Microsoft.Http.Headers;
using Newtonsoft.Json;
using ServiceStack.Script;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Hosting;
using System.Web.Mvc;
using System.Web.Optimization;


namespace AxisBank_Revamp.Common
{
    public static class CustomHtmlHelpers
    {
        private static Dictionary<string, List<string>> _templates;
        public static MvcHtmlString Js(this HtmlHelper helper, string src, bool refreshOnChange, bool async, bool includeInBackend)
        {
            if (HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/action/edit") || HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/template"))
            {
                if (!includeInBackend)
                {
                    return null;
                }
            }

            TagBuilder tb = new TagBuilder("script");

            string finalSrc = VirtualPathUtility.ToAbsolute(src);

            if (refreshOnChange)
            {
                string key = src;
                if (!HttpContext.Current.Cache.Exists(key))
                {
                    var serverPath = HttpContext.Current.Server.MapPath(src);
                    finalSrc = finalSrc + "?t=" + File.GetLastWriteTime(serverPath).Ticks;
                    HttpContext.Current.Cache.AddFileDependentCache(key, finalSrc, serverPath);
                }
                else
                {
                    finalSrc = (string)HttpContext.Current.Cache[key];
                }
            }

            tb.Attributes.Add("type", "text/javascript");
            tb.Attributes.Add("src", finalSrc);
            if (async)
            {
                tb.Attributes.Add("async", "true");
            }
            return new MvcHtmlString(tb.ToString());
        }
        public static MvcHtmlString JsFromCdn(this HtmlHelper<dynamic> helper, string src, bool async, bool includeInBackend)
        {
            if (HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/action/edit") || HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/template"))
            {
                if (!includeInBackend)
                {
                    return null;
                }
            }

            TagBuilder tb = new TagBuilder("script");

            tb.Attributes.Add("type", "text/javascript");
            tb.Attributes.Add("src", src);
            if (async)
            {
                tb.Attributes.Add("async", "true");
            }
            return new MvcHtmlString(tb.ToString());
        }
        public static MvcHtmlString Css(this HtmlHelper helper, string src, bool refreshOnChange, bool includeInBackend)
        {
            if (HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/action/edit") || HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/template"))
            {
                if (!includeInBackend)
                {
                    return null;
                }
            }

            TagBuilder tb = new TagBuilder("link");

            string finalSrc = VirtualPathUtility.ToAbsolute(src);

            if (refreshOnChange)
            {
                string Key = src;
                if (!HttpContext.Current.Cache.Exists(Key))
                {
                    string serverPath = HttpContext.Current.Server.MapPath(src);
                    finalSrc = finalSrc + "?t=" + File.GetLastWriteTime(serverPath).Ticks;
                    HttpContext.Current.Cache.AddFileDependentCache(Key, finalSrc, serverPath);
                }
                else
                {
                    finalSrc = (string)HttpContext.Current.Cache[Key];
                }
            }
            tb.Attributes.Add("type", "text/css");
            tb.Attributes.Add("rel", "stylesheet");
            tb.Attributes.Add("src", finalSrc);

            return new MvcHtmlString(tb.ToString(TagRenderMode.SelfClosing));
        }
        public static MvcHtmlString CssFromCdn(this HtmlHelper helper, string src, bool includeInBackend)
        {
            if (HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/action/edit") || HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/template"))
            {
                if (!includeInBackend)
                {
                    return null;
                }
            }
            TagBuilder tb = new TagBuilder("link");

            tb.Attributes.Add("type", "text/css");
            tb.Attributes.Add("rel", "stylesheet");
            tb.Attributes.Add("src", src);

            return new MvcHtmlString(tb.ToString(TagRenderMode.SelfClosing));
        }
        /// <summary>
        /// Renders the &lt;img&gt; tag.
        /// </summary>
        /// <param name="htmlHelper"><c>HtmlHelper</c> instance.</param>
        /// <param name="src">Image file location.</param>
        /// <returns>Returns the &lt;img&gt; tag in HTML format.</returns>
        public static MvcHtmlString Image(this System.Web.Mvc.HtmlHelper htmlHelper, string src)
        {
            if (String.IsNullOrWhiteSpace(src))
            {
                throw new ArgumentNullException("src");
            }

            return Image(htmlHelper, src, null);
        }

        /// <summary>
        /// Renders the &lt;img&gt; tag.
        /// </summary>
        /// <param name="htmlHelper"><c>HtmlHelper</c> instance.</param>
        /// <param name="src">Image file location.</param>
        /// <param name="imageAttributes">List of attributes for the {img} tag.</param>
        /// <returns>Returns the &lt;img&gt; tag in HTML format.</returns>
        public static MvcHtmlString Image(this System.Web.Mvc.HtmlHelper htmlHelper, string src, object imageAttributes)
        {
            if (String.IsNullOrWhiteSpace(src))
            {
                throw new ArgumentNullException("src");
            }

            return Image(htmlHelper, src, System.Web.Mvc.HtmlHelper.AnonymousObjectToHtmlAttributes(imageAttributes));
        }

        /// <summary>
        /// Renders the &lt;img&gt; tag.
        /// </summary>
        /// <param name="htmlHelper"><c>HtmlHelper</c> instance.</param>
        /// <param name="src">Image file location.</param>
        /// <param name="imageAttributes">List of attributes for the {img} tag.</param>
        /// <returns>Returns the &lt;img&gt; tag in HTML format.</returns>
        public static MvcHtmlString Image(this System.Web.Mvc.HtmlHelper htmlHelper, string src, IDictionary<string, object> imageAttributes)
        {
            if (String.IsNullOrWhiteSpace(src))
            {
                throw new ArgumentNullException("src");
            }

            var tagBuilder = new TagBuilder("img");
            tagBuilder.MergeAttribute("src", src);
            tagBuilder.MergeAttributes(imageAttributes);

            return tagBuilder.ToMvcHtmlString(TagRenderMode.SelfClosing);
        }
        public static IHtmlString RenderAllScripts(this HtmlHelper helper, string virtualPath, bool? merge, bool includeInBackend)
        {
            if (HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/action/edit") || HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/template"))
            {
                if (!includeInBackend)
                {
                    return null;
                }
            }

            if (merge == true)
            {
               // return Scripts.Render(Scripts.Url(virtualPath).ToString());
                //return Styles.RenderFormat("<script href='{0}' type='text/javascript' async='true'></script>", new string[] { Scripts.Url(virtualPath).ToString() });
                return Scripts.RenderFormat(@"<script src='{0}' defer></script>", Scripts.Url(virtualPath).ToString());
            }
            else
            {
                var bundle = BundleTable.Bundles.FirstOrDefault(b => b.Path == virtualPath);
                var context = new BundleContext(new HttpContextWrapper(HttpContext.Current), BundleTable.Bundles, virtualPath);
                var files = bundle.EnumerateFiles(context);
                var paths = files.Select(f => Scripts.Url(f.VirtualFile.VirtualPath).ToString()).ToArray();
                return Scripts.Render(paths);
            }
        }

        public static IHtmlString RenderAllScript(string virtualPath, bool? merge, bool includeInBackend)
        {
            if (HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/action/edit") || HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/template"))
            {
                if (!includeInBackend)
                {
                    return null;
                }
            }

            if (merge == true)
            {
                //return Scripts.Render(Scripts.Url(virtualPath).ToString());
               //return Styles.RenderFormat("<script href='{0}' type='text/javascript' async='true'></script>", new string[] { Scripts.Url(virtualPath).ToString() });
                return Scripts.RenderFormat(@"<script src='{0}' defer></script>", Scripts.Url(virtualPath).ToString());
            }
            else
            {
                var bundle = BundleTable.Bundles.FirstOrDefault(b => b.Path == virtualPath);
                var context = new BundleContext(new HttpContextWrapper(HttpContext.Current), BundleTable.Bundles, virtualPath);
                var files = bundle.EnumerateFiles(context);
                var paths = files.Select(f => Scripts.Url(f.VirtualFile.VirtualPath).ToString()).ToArray();
                return Scripts.Render(paths);
            }
        }

        public static IHtmlString RenderAllStyles(this HtmlHelper helper, string virtualPath, bool? merge, bool includeInBackend)
        {
            if (HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/action/edit") || HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/template"))
            {
                if (!includeInBackend)
                {
                    return null;
                }
            }

            if (merge == true)
            {
                //return Styles.Render(Styles.Url(virtualPath).ToString());
#if DEBUG
                //return Styles.RenderFormat("<link href='{0}' type='text/css' rel='stylesheet' media='none' onload='this.media = \"all\"' />", new string[] { Styles.Url(virtualPath).ToString() });
                return Styles.RenderFormat("<link href='{0}' type='text/css' rel='stylesheet' />", new string[] { Styles.Url(virtualPath).ToString() });
#else
                 return Styles.RenderFormat("<link href='{0}' type='text/css' rel='stylesheet' />", new string[] { Styles.Url(virtualPath).ToString() });
#endif
            }
            else
            {
                var bundle = BundleTable.Bundles.FirstOrDefault(b => b.Path == virtualPath);
                var context = new BundleContext(new HttpContextWrapper(HttpContext.Current), BundleTable.Bundles, virtualPath);
                var files = bundle.EnumerateFiles(context);
                var paths = files.Select(f => Styles.Url(f.VirtualFile.VirtualPath).ToString()).ToArray();
                return Styles.Render(paths);
            }
        }

        public static IHtmlString RenderAllStyle(string virtualPath, bool? merge, bool includeInBackend)
        {
            if (HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/action/edit") || HttpContext.Current.Request.Url.AbsoluteUri.ToString().ToLower().Contains("/template"))
            {
                if (!includeInBackend)
                {
                    return null;
                }
            }

            if (merge == true)
            {
                //return Styles.Render(Styles.Url(virtualPath).ToString());
#if DEBUG
                //return Styles.RenderFormat("<link href='{0}' type='text/css' rel='stylesheet' media='none' onload='this.media = \"all\"' />", new string[] { Styles.Url(virtualPath).ToString() });
                return Styles.RenderFormat("<link href='{0}' type='text/css' rel='stylesheet' />", new string[] { Styles.Url(virtualPath).ToString() });
#else
                 return Styles.RenderFormat("<link href='{0}' type='text/css' rel='stylesheet' />", new string[] { Styles.Url(virtualPath).ToString() });
#endif

            }
            else
            {
                var bundle = BundleTable.Bundles.FirstOrDefault(b => b.Path == virtualPath);
                var context = new BundleContext(new HttpContextWrapper(HttpContext.Current), BundleTable.Bundles, virtualPath);
                var files = bundle.EnumerateFiles(context);
                var paths = files.Select(f => Styles.Url(f.VirtualFile.VirtualPath).ToString()).ToArray();
                return Styles.Render(paths);
            }
        }

        public static IHtmlString RawForFrontEnd(this HtmlHelper helper, string text)
        {
            if (HttpContext.Current.Request.Url.AbsoluteUri.ToLower().Contains("/action/edit") ||
                HttpContext.Current.Request.Url.AbsoluteUri.ToLower().Contains("/template"))
            {
                return null;
            }
            return new HtmlString(text);
        }

        /// <summary>
        /// Converts the <c>TagBuilder</c> instance to <c>MvcHtmlString</c> object.
        /// </summary>
        /// <param name="tagBuilder"><c>TagBuilder</c> instance.</param>
        /// <param name="renderMode"><c>TagRenderMode</c> enum value.</param>
        /// <returns>Returns <c>MvcHtmlString</c> object.</returns>
        internal static MvcHtmlString ToMvcHtmlString(this TagBuilder tagBuilder, TagRenderMode renderMode)
        {
            return new MvcHtmlString(tagBuilder.ToString(renderMode));
        }

        public static List<string> GetExcludedUrls(string templateName)
        {
            if (_templates == null)
            {
                var path = HostingEnvironment.MapPath("~/"+AppSettings.ScriptConfigPath);
                if (File.Exists(path))
                {
                    var json = File.ReadAllText(path);
                    var config = JsonConvert.DeserializeObject<ScriptConfig>(json);
                    _templates = config?.Templates ?? new Dictionary<string, List<string>>();
                }
                else
                {
                    _templates = new Dictionary<string, List<string>>();
                }
            }

            if (_templates.ContainsKey(templateName))
                return _templates[templateName];

            // fallback to "Default" if template not found
            return _templates.ContainsKey("Default") ? _templates["Default"] : new List<string>();
        }
        private class ScriptConfig
        {
            public Dictionary<string, List<string>> Templates { get; set; }
        }

    }

}