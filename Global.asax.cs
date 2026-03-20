using AngleSharp.Io;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Web;
using System.Web.Hosting;
using System.Web.Mvc;
using System.Web.Security;
using System.Web.SessionState;
using System.Xml.Linq;
using Telerik.Microsoft.Practices.EnterpriseLibrary.Common.Configuration;
using Telerik.Microsoft.Practices.EnterpriseLibrary.Logging.Configuration;
using Telerik.Microsoft.Practices.Unity;
using Telerik.Sitefinity.Abstractions;
using Telerik.Sitefinity.Data;
using Telerik.Sitefinity.Data.Events;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Modules.Pages;
using Telerik.Sitefinity.News.Model;
using Telerik.Sitefinity.Pages.Model;
using Telerik.Sitefinity.Security.Sanitizers;
using Telerik.Sitefinity.Services;
using Telerik.Sitefinity.Configuration;
using Telerik.Sitefinity.Web;
using System.Xml;
using System.Xml.XPath;
using System.Web.UI.HtmlControls;
using System.Web.UI;
using Telerik.Sitefinity.Frontend.Mvc.Helpers;
using System.Web.Optimization;
using System.Text;
using AxisBank_Revamp.Common;
using System.Threading.Tasks;
using System.Configuration;
using Telerik.Sitefinity.Security.Configuration;
using Telerik.Sitefinity.Security;
using Telerik.Sitefinity.Versioning;
using antlr;
using System.Text.RegularExpressions;
using SitefinityWebApp.Common;
using Telerik.Sitefinity.Web.Utilities;

namespace AxisBank_Revamp
{
    public class Global : System.Web.HttpApplication
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        
        protected void Application_Start(object sender, EventArgs e)
        {
            // string dataConfigPath = Server.MapPath("~/App_Data/Sitefinity/Configuration/DataConfig.config");
            //ConfigurationHelper.ReplacePlaceholders(dataConfigPath);

            
            ObjectFactory.Initialized += RegisterCommonTypesEventHandler;
            ObjectFactory.Initialized += SetupSitefinityLogPath;
            ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls|SecurityProtocolType.Tls11 | SecurityProtocolType.Tls12 | SecurityProtocolType.Tls13| SecurityProtocolType.Ssl3;
            MvcHandler.DisableMvcResponseHeader = true;
            
            Bootstrapper.Bootstrapped += Bootstrapper_Bootstrapped;
            BundleTable.VirtualPathProvider = HostingEnvironment.VirtualPathProvider;
            // Task.Run(() => CommonFunctions.GetDatabaseConnectionString());
            

        }


        //protected void Session_Start(object sender, EventArgs e)
        //{

        //}

        protected void Application_BeginRequest(object sender, EventArgs e)
        {
            var application = sender as HttpApplication;
            var ipAddress = application.Context.Request.UserHostAddress;
            if (application != null && application.Context != null)
            {
                application.Context.Response.Headers.Remove("Server");
                application.Context.Response.Headers.Remove("X-Powered-By");
            }
            if (!HttpContext.Current.Cache.Exists("bundleing"))
                BundleConfig.RegisterBundles(BundleTable.Bundles);

            string nonce = Convert.ToBase64String(Guid.NewGuid().ToByteArray());
            HttpContext.Current.Items["CSPNonce"] = nonce;

            string baseCsp = ConfigurationManager.AppSettings["BaseCSP"] ?? "";
            string path = HttpContext.Current.Request.RawUrl;
            string query = HttpContext.Current.Request.QueryString.ToString().ToLowerInvariant();

            bool staticPage = path.Contains("/safehome")&&!path.Contains("/Sitefinity")&&!path.Contains("/adminapp/")&&!path.Contains("/Action/")&&!query.Contains("sfaction=edit")&&!query.Contains("mode=preview");
            //bool isBackendOrEditMode =
            //path.StartsWith("/Sitefinity") ||
            //path.Contains("/adminapp/") ||
            //path.Contains("/Action/") ||
            //query.Contains("sfaction=edit") ||
            //query.Contains("mode=preview");

            string finalCsp = InjectNonceIntoScriptSrc(baseCsp, nonce); // Secure CSP for frontend

            if (staticPage)
            {
                HttpContext.Current.Response.Headers.Remove("Content-Security-Policy");
                HttpContext.Current.Response.Headers.Add("Content-Security-Policy", finalCsp);
            }
        }

        private string InjectNonceIntoScriptSrc(string baseCsp, string nonce)
        {
            const string scriptSrcKey = "script-src";
            string nonceValue = $"'nonce-{nonce}'";

            var directives = baseCsp.Split(new[] { ';' }, StringSplitOptions.RemoveEmptyEntries)
                                    .Select(d => d.Trim())
                                    .ToList();

            for (int i = 0; i < directives.Count; i++)
            {
                if (directives[i].StartsWith(scriptSrcKey))
                {
                    // Remove 'unsafe-inline' and 'unsafe-eval', then add nonce
                    var parts = directives[i].Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries).ToList();
                    parts.RemoveAll(p => p == "'unsafe-inline'" || p == "'unsafe-eval'");

                    if (!parts.Contains(nonceValue))
                        parts.Insert(1, nonceValue); // After 'script-src'

                    directives[i] = string.Join(" ", parts);
                    break;
                }
            }

            return string.Join("; ", directives) + ";";
        }

        public class ScriptNonceInjectingStream : Stream
        {
            private readonly Stream _responseStream;
            private readonly string _nonce;
            private readonly MemoryStream _buffer = new MemoryStream();

            public ScriptNonceInjectingStream(Stream responseStream, string nonce)
            {
                _responseStream = responseStream;
                _nonce = nonce;
            }

            public override void Write(byte[] buffer, int offset, int count)
            {
                _buffer.Write(buffer, offset, count);
            }

            public override void Flush()
            {
                _buffer.Position = 0;
                string html = new StreamReader(_buffer).ReadToEnd();

                // Only inject nonce into <script> without src and without nonce
                html = Regex.Replace(
                    html,
                    @"<script(?![^>]*\bsrc=)(?![^>]*\bnonce=)([^>]*)>",
                    $"<script nonce=\"{_nonce}\"$1>",
                    RegexOptions.IgnoreCase | RegexOptions.Compiled);

                byte[] outData = Encoding.UTF8.GetBytes(html);
                _responseStream.Write(outData, 0, outData.Length);
                _responseStream.Flush();
            }

            #region Required Stream Overrides
            public override bool CanRead => _responseStream.CanRead;
            public override bool CanSeek => _responseStream.CanSeek;
            public override bool CanWrite => _responseStream.CanWrite;
            public override long Length => _responseStream.Length;
            public override long Position { get => _responseStream.Position; set => _responseStream.Position = value; }
            public override void Close() => _responseStream.Close();
            public override void SetLength(long value) => _responseStream.SetLength(value);
            public override int Read(byte[] buffer, int offset, int count) => _responseStream.Read(buffer, offset, count);
            public override long Seek(long offset, SeekOrigin origin) => _responseStream.Seek(offset, origin);
            #endregion
        }

        protected void Application_PostRequestHandlerExecute(object sender, EventArgs e)
        {
            var context = HttpContext.Current;
            var response = context.Response;
            var request = context.Request;
            var path = request.Path.ToLowerInvariant();
            var query = request.QueryString.ToString().ToLowerInvariant();

            bool isBackendOrEditMode =
                path.StartsWith("/sitefinity") ||
                path.Contains("/adminapp/") ||
                query.Contains("sfaction=edit") ||
                query.Contains("mode=preview");

            if (response.ContentType.StartsWith("text/html", StringComparison.OrdinalIgnoreCase)
                && !isBackendOrEditMode)
            {
                var nonce = context.Items["CSPNonce"] as string;
                if (!string.IsNullOrEmpty(nonce))
                {
                  //  response.Filter = new ScriptNonceInjectingStream(response.Filter, nonce);
                }
            }
        }


        private static readonly object sitemapFileLock = new object();
        //private void Content_Action(IDataEvent @event)
        //{
        //    try
        //    {
        //        var action = @event.Action;
        //        var contentType = @event.ItemType;
        //        if (contentType.Name == "PageNode")
        //        {
        //            var itemId = @event.ItemId;
        //            var providerName = @event.ProviderName;
        //            var manager = ManagerBase.GetMappedManager(contentType, providerName);
        //            var item = (PageNode)manager.GetItemOrDefault(contentType, itemId);
        //            var pageManager = PageManager.GetManager();
        //            var newPage = pageManager.GetPageData(item.PageId);
        //            var p = PageNode.OpenAccessEnhancedGetpriority(newPage.NavigationNode).ToString();
        //            var url = item.GetUrl(); //returns "~/pageName"
        //            var CustNoExist = true;
        //            var fullUrl = UrlPath.ResolveUrl(url, true, true);
        //            Uri resolvedUri = new Uri(fullUrl);
        //            string expectedDomain = Common.AppSettings.Domain;
        //            fullUrl = $"{expectedDomain}{resolvedUri.PathAndQuery}";
        //            string xmlFilePath = string.Empty;
        //            if (fullUrl.Contains("hindi"))
        //            {
        //                xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"Sitemap-hindi.xml"; // Update with your actual path                      
        //            }
        //            else if (fullUrl.Contains("blogs"))
        //            {
        //                xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-blogs.xml"; // Update with your actual path
        //            }
        //            else
        //            {
        //                xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"Sitemap-english.xml"; // Update with your actual path
        //            }// returns full url - e.g. "http://localhost:6502/pageName""
        //            lock (sitemapFileLock)
        //            {
        //                if (File.Exists(xmlFilePath))
        //                {
        //                    XDocument xmlDoc = XDocument.Load(xmlFilePath);
        //                    CustNoExist = xmlDoc.Descendants("loc").Any(x => (string)x == fullUrl);
        //                }
        //            }
        //            if (action == "Deleted")
        //            {
        //                DeletefromSitefinityXml(newPage, fullUrl, p);
        //            }
        //            else
        //            {
        //                if (item.IncludeInSearchIndex == true && item.Crawlable == true)
        //                {
        //                    if (item.WasPublished == true)
        //                    {
        //                        //Publish
        //                        if (item.ApprovalWorkflowState == "Published")
        //                        {
        //                            // string xmlFilePath = "D:/vaishali/AxisBank_Revamp/AxisBank/Sitemap.xml"; // Update with your actual path
        //                            if (!CustNoExist)
        //                            {

        //                                RemoveOldUrlsFromSitemap(item, xmlFilePath);
        //                                UpdateSitefinityXml(newPage, fullUrl);
        //                            }
        //                            else
        //                            {
        //                                UpdateEXISTINGSitefinityXml(newPage, fullUrl);
        //                            }
        //                        }
        //                        //Unpublish
        //                        if (item.ApprovalWorkflowState == "Unpublished")
        //                        {
        //                            DeletefromSitefinityXml(newPage, fullUrl, p);
        //                        }
        //                        //Save as draft
        //                        if (item.ApprovalWorkflowState == "Draft")
        //                        {
        //                            //Your logic here
        //                        }
        //                    }
        //                }
        //                else
        //                {

        //                }
        //            }
        //        }
        //        else
        //        {

        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
        //        System.IO.File.AppendAllText(path + "log.txt", logMessage);

        //    }

        //}

        private void PageManager_Executed(object sender, ExecutedEventArgs e)
        {
            if (e.CommandName == "CommitTransaction" || e.CommandName == "FlushTransaction")
            {
                Guid newPageId = (Guid)e.Data;

                var pageManager = PageManager.GetManager();
                var newPage = pageManager.GetPageData(newPageId);
                
               
            }
        }

        //private void UpdateSitefinityXml(PageData newPage, string url)
        //{
        //    try
        //    {
        //        var p = PageNode.OpenAccessEnhancedGetpriority(newPage.NavigationNode).ToString();
        //        string filePath = string.Empty;
        //        if (url.Contains("hindi"))
        //        {
        //            filePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-hindi.xml";
        //        }
        //        else if (url.Contains("blogs"))
        //        {
        //            filePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-blogs.xml";
        //        }
        //        else
        //        {
        //            filePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-english.xml";
        //        }
        //        lock (sitemapFileLock)
        //        {
        //            XmlDocument xmlEmloyeeDoc = new XmlDocument();

        //            xmlEmloyeeDoc.Load(filePath);

        //            XmlElement ParentElement = xmlEmloyeeDoc.CreateElement("url");

        //            XmlElement ID = xmlEmloyeeDoc.CreateElement("loc");

        //            ID.InnerText = url;

        //            XmlElement Name = xmlEmloyeeDoc.CreateElement("priority");

        //            Name.InnerText = Convert.ToString(p);

        //            ParentElement.AppendChild(ID);

        //            ParentElement.AppendChild(Name);

        //            xmlEmloyeeDoc.DocumentElement.AppendChild(ParentElement);

        //            XDocument doc = XDocument.Load(filePath);
        //            // All elements with an empty namespace...
        //            foreach (var node in doc.Root.Descendants()
        //                                    .Where(n => n.Name.NamespaceName == ""))
        //            {

        //                node.Attributes("xmlns").Remove();
        //                node.Name = node.Parent.Name.Namespace + node.Name.LocalName;
        //            }

        //            doc.Save(filePath);

        //            xmlEmloyeeDoc.Save(filePath);
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
        //        System.IO.File.AppendAllText(path + "log.txt", logMessage);
        //    }
        //}

        //private static readonly object sitemapLock = new object();
        //private void DeletefromSitefinityXml(PageData newPage, string url, string p)
        //{
        //    try
        //    {
        //        string xmlFilePath = string.Empty;
        //        if (url.Contains("hindi"))
        //        {
        //            xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-hindi.xml";
        //        }
        //        else if (url.Contains("blogs"))
        //        {
        //            xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-blogs.xml";
        //        }
        //        else
        //        {
        //            xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-english.xml";
        //        }
        //        lock (sitemapFileLock)
        //        {
        //            XmlDocument xmlDoc = new XmlDocument();
        //            xmlDoc.Load(xmlFilePath);

        //            // Specify the criteria for deletion (e.g., Name equals "John Doe")
        //            string nameToDelete = url;

        //            XmlNodeList personNodes = xmlDoc.SelectNodes("//url[loc='" + nameToDelete + "']");

        //            foreach (XmlNode personNode in personNodes)
        //            {
        //                // Remove the parent node (Person) based on the child node (Name)
        //                XmlNode parentNode = personNode.ParentNode;
        //                if (parentNode != null)
        //                {
        //                    parentNode.RemoveChild(personNode);


        //                }
        //            }

        //            // Save the modified XML back to the file
        //            xmlDoc.Save(xmlFilePath);

        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
        //        System.IO.File.AppendAllText(path + "log.txt", logMessage);
        //    }
        //}
        //private void UpdateEXISTINGSitefinityXml(PageData newPage, string url)
        //{
        //    try
        //    {
        //        var p = PageNode.OpenAccessEnhancedGetpriority(newPage.NavigationNode).ToString();
        //        string xmlFilePath = string.Empty;
        //        if (url.Contains("hindi"))
        //        {
        //            xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-hindi.xml";
        //        }
        //        else if (url.Contains("blogs"))
        //        {
        //            xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-blogs.xml";
        //        }
        //        else
        //        {
        //            xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-english.xml";
        //        }
        //        lock (sitemapFileLock)
        //        {
        //            XmlDocument xmlDoc = new XmlDocument();
        //            xmlDoc.Load(xmlFilePath);

        //            // Specify the criteria for deletion (e.g., Name equals "John Doe")
        //            string nameToDelete = url;


        //            // Specify the URL you want to update
        //            string targetUrl = xmlDoc.SelectNodes("//url[loc='" + nameToDelete + "']").ToString();

        //            XmlNode itemNode = xmlDoc.SelectSingleNode("//url[loc='" + nameToDelete + "']");
        //            if (itemNode != null)
        //            {

        //                XmlNode priorityNode = itemNode.SelectSingleNode("priority");
        //                if (priorityNode != null)
        //                {
        //                    priorityNode.InnerText = p.ToString();

        //                    xmlDoc.Save(xmlFilePath);

        //                    Console.WriteLine("Priority updated successfully.");
        //                }
        //                else
        //                {
        //                    Console.WriteLine("Priority node not found in the XML file.");
        //                }
        //            }
        //            else
        //            {
        //                Console.WriteLine("Item node not found in the XML file for the specified URL.");
        //            }
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
        //        System.IO.File.AppendAllText(path + "log.txt", logMessage);
        //    }
        //}
        //private void RemoveOldUrlsFromSitemap(PageNode item, string filePath)
        //{
        //    try
        //    {
        //        lock (sitemapFileLock)
        //        {
        //            XDocument doc = XDocument.Load(filePath);

        //            // Loop over all previous Urls of the page (from item.Urls)
        //            foreach (var urlData in item.Urls)
        //            {
        //                var fullOldUrl = UrlPath.ResolveUrl(urlData.Url, true, true); // Ensure fully qualified

        //                var nodesToRemove = doc.Descendants("url")
        //            .Where(x =>
        //                x.Element("loc") != null &&
        //                x.Element("loc").Value.Equals(fullOldUrl, StringComparison.OrdinalIgnoreCase))
        //            .ToList();

        //                foreach (var node in nodesToRemove)
        //                {
        //                    node.Remove();
        //                }
        //            }

        //            doc.Save(filePath);
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
        //        System.IO.File.AppendAllText(path + "log.txt", logMessage);
        //    }
        //}
        protected void Application_AuthenticateRequest(object sender, EventArgs e)
        {

        }

        protected void Application_Error(object sender, EventArgs e)
        {

        }

        //protected void Session_End(object sender, EventArgs e)
        //{

        //}

        protected void Application_End(object sender, EventArgs e)
        {

        }
        private void RegisterCommonTypesEventHandler(object sender, ExecutedEventArgs e)
        {
            if (e.CommandName == "RegisterCommonTypes")
            {
                ObjectFactory.Container.RegisterType<IHtmlSanitizer, SitefinityExtendedHtmlSanitizer>(new ContainerControlledLifetimeManager());
            }
        }
        protected void Bootstrapper_Bootstrapped(object sender, EventArgs e)
        {
           // EventHub.Subscribe<IDataEvent>(Content_Action); //commneted for remove sitemap automation
            HandleHttpStatusCodeAttribute.Register();

            
        }
        
        //added by vaishali for bootstrap decoupling

        //protected void Application_PreRequestHandlerExecute(object sender, EventArgs e)
        //{
        //    if (Context.CurrentHandler is Page page)
        //    {

        //        var application = sender as HttpApplication;
        //        var isBackend = application.Context.Request.Path.Contains("/Sitefinity");
        //        var isBackendpage = application.Context.Request.Path.Contains("/Action/Edit");
        //        var isBackendpageS = application.Context.Request.Path.Contains("/action/edit");


        //        if (isBackend || isBackendpage || isBackendpageS)
        //        {
        //            if (page.Header == null)
        //            {
        //                HtmlLink cssLink = new HtmlLink();

        //                cssLink.Href = UrlPath.ResolveUrl("~/ResourcePackages/Bootstrap5/assets/dist/css/main.min.css");
        //                cssLink.Attributes.Add("rel", "stylesheet");
        //                cssLink.Attributes.Add("type", "text/css");

        //                page.Controls.AddAt(0, cssLink);
        //            }
        //            else
        //            {

        //                HtmlLink cssLink = new HtmlLink();
        //                cssLink.Href = UrlPath.ResolveUrl("~/ResourcePackages/Bootstrap5/assets/dist/css/main.min.css");
        //                cssLink.Attributes.Add("rel", "stylesheet");
        //                cssLink.Attributes.Add("type", "text/css");

        //                page.Header.Controls.Add(cssLink);
        //            }



        //        }
        //        else
        //        {
        //            if (page.Header == null)
        //            {
        //                //HtmlLink cssLink = new HtmlLink();
        //                //cssLink.Href = UrlPath.ResolveUrl("~/assets/css/bootstrap.css");
        //                //cssLink.Attributes.Add("rel", "stylesheet");
        //                //cssLink.Attributes.Add("type", "text/css");

        //                //page.Controls.AddAt(0, cssLink);
        //            }
        //            else
        //            {
        //                //HtmlLink cssLink = new HtmlLink();
        //                //cssLink.Href = UrlPath.ResolveUrl("~/assets/css/bootstrap.css");
        //                //cssLink.Attributes.Add("rel", "stylesheet");
        //                //cssLink.Attributes.Add("type", "text/css");

        //                //page.Header.Controls.Add(cssLink);
        //            }


        //        }

        //    }
        //}



        private void SetupSitefinityLogPath(object sender, ExecutedEventArgs args)
        {
            try
            {

                if (args.CommandName == "ConfigureLogging")
                {
                    var builder = args.Data as ConfigurationSourceBuilder;



                    if (builder != null)
                    {



                        var timestamp = DateTime.Now.ToString("yyyy.MM.dd.HHmm");
                        string host = Dns.GetHostName();



                        // Getting ip address using host name
                        IPHostEntry ip = Dns.GetHostEntry(host);
                        var myIP = Dns.GetHostByName(host).AddressList[0].ToString() + "_" + timestamp; 
                        var baseLogPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "App_Data\\Sitefinity\\Logs\\");



                        var sfTraceListeners = ((LoggingSettings)builder.Get("loggingConfiguration")).TraceListeners.Cast<RollingFlatFileTraceListenerData>();

                        foreach (var sfTraceListener in sfTraceListeners)
                        {

                            sfTraceListener.FileName = string.Format(sfTraceListener.Name.ToLower().EndsWith("log") ? "{0}{1}.{2}.txt" : "{0}{1}Log.{2}.txt", baseLogPath, sfTraceListener.Name, myIP);

                        }
                    }
                }
            }
            catch
            {
                Exception ex;
            }
        }
    }



    public class SitefinityExtendedHtmlSanitizer : HtmlSanitizer
    {
        static string SanitizerConfigPath = Common.AppSettings.SanitizerConfigPath;
        //public SitefinityExtendedHtmlSanitizer()
        //{
        //    base.AllowedTags.Add("picture");
        //    base.AllowedTags.Add("source");
        //    base.AllowedAttributes.Add("srcset");
        //    base.AllowedTags.Add("canvas");
        //    base.AllowedTags.Add("lottie-player");
        //    base.AllowedAttributes.Add("aria-controls");
        //    base.AllowedAttributes.Add("aria-selected");
        //    base.AllowedAttributes.Add("role");
        //    base.AllowedSchemes.Add("tel");
        //}

        public SitefinityExtendedHtmlSanitizer()
        {
            LoadConfigurationFromXml();
        }

        private void LoadConfigurationFromXml()
        {
            try
            {
                
                string configFilePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, SanitizerConfigPath);

                if (!File.Exists(configFilePath))
                {
                    throw new InvalidOperationException("Sanitizer configuration file not found.");
                }

                XDocument configDoc = XDocument.Load(configFilePath);

                // Load allowed tags
                var allowedTags = configDoc.Root.Element("AllowedTags")?.Elements("Tag").Select(tag => tag.Value);
                if (allowedTags != null)
                {
                    foreach (var tag in allowedTags)
                    {
                        base.AllowedTags.Add(tag);
                    }
                }

                // Load allowed attributes
               var allowedAttributes = configDoc.Root.Element("AllowedAttributes")?.Elements("Attribute").Select(attr => attr.Value);
                if (allowedAttributes != null)
                {
                    foreach (var attribute in allowedAttributes)
                    {
                        base.AllowedAttributes.Add(attribute);
                    }
                }

                // Load allowed schemes
                var allowedSchemes = configDoc.Root.Element("AllowedSchemes")?.Elements("Scheme").Select(scheme => scheme.Value);
                if (allowedSchemes != null)
                {
                    foreach (var scheme in allowedSchemes)
                    {
                        base.AllowedSchemes.Add(scheme);
                    }
                }
            }
            catch (Exception ex)
            {
                // Log or handle exceptions as needed
                throw new InvalidOperationException("Error loading HTML sanitizer configuration.", ex);
            }
        }
    }
}