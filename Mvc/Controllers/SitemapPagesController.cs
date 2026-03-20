using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Frontend.Mvc.Helpers;
using Telerik.Sitefinity.Services;
using System.IO;
using System.Security.Cryptography;
using Telerik.Sitefinity.Modules.Pages;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Pages.Model;
using System.Xml;
using System.Xml.Linq;
using Telerik.Sitefinity.Web;
using Telerik.Sitefinity;
using System.Data.SqlClient;
using System.Data;
using System.Threading.Tasks;
using System.Security.AccessControl;
using System.Data.Common;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [Telerik.Sitefinity.Mvc.ControllerToolboxItem(Name = "SitemapPages", Title = "SitemapPages", SectionName = "SitemapPages")]
    // [CustomErrorHandler]
    [EnhanceViewEngines]
    public class SitemapPagesController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        string newPagesXml = "";
        List<SqlParameter> param;
        public ActionResult Index()
        {
      
            return View();
        }

        public ActionResult AddPublishedPagesToSitemap()
        {
            
            try
            {
               // var a = GetNomineeDetails();
                var EnglishPages = GetPublishedPagesInfoEnglish();
                var Hindipages = GetPublishedPagesInfoHindi();
                var Progresspages = GetPublishedPagesInfoProgress();
              

            }
            catch(Exception ex)
            {
                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
                System.IO.File.AppendAllText(path + "log.txt", logMessage);
           
            }
            return Content("PUBLISHED");
        }
   
        private List<PageInfo> GetPublishedPagesInfoHindi()
        {
            List<PageInfo> Finalresult = new List<PageInfo>();
            
            try
            {

                var pageManager = PageManager.GetManager();

                var publishedPages = App.WorkWith().Pages().LocatedIn(Telerik.Sitefinity.Abstractions.SiteInitializer.CurrentFrontendRootNodeId).Get().Where(p => p.ApprovalWorkflowState == "published" && p.NodeType == NodeType.Standard && p.Parent.Parent.Title.Contains("Hindi") && p.Crawlable == true && p.Parent.IncludeInSearchIndex == true).ToList();
                XmlDocument xmlEmloyeeDochindi = new XmlDocument();
                string xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-hindi.xml"; ; // Update with your actual path

                xmlEmloyeeDochindi.Load(xmlFilePath);
                string xmlFilePathhindi = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-hindi.xml"; ; // Update with your actual path
                XDocument xmlDochindi = XDocument.Load(xmlFilePathhindi);
                XDocument xmlDoc = XDocument.Load(xmlFilePath);

                foreach (var pageNode in publishedPages)
                {

                    // var Url = pageNode.GetUrl();
                    string Url = "/";
                    var currentNode = pageNode; // Introduce a new variable to track the current node
                    while (currentNode.Parent != null)
                    {
                        if (currentNode.Parent.UrlName != "Pages")
                        {
                            Url = "/" + currentNode.Parent.UrlName + Url;
                        }
                        currentNode = currentNode.Parent; // Move to the parent page node
                    }
                    Url += pageNode.UrlName;

                    var fullurl = UrlPath.ResolveUrl(Url, true, true);
                    var pageData = pageManager.GetPageData(pageNode.PageId);
                    var Priority = PageNode.OpenAccessEnhancedGetpriority(pageData.NavigationNode);
                    var CustNoExist = true;
                    CustNoExist = xmlDoc.Descendants("loc").Any(x => (string)x == fullurl);
                    if (!CustNoExist)
                    {
                        
                      
                        XmlElement ParentElement = xmlEmloyeeDochindi.CreateElement("url");

                        XmlElement ID = xmlEmloyeeDochindi.CreateElement("loc");

                        ID.InnerText = fullurl.Replace("~/", "");

                        XmlElement Name = xmlEmloyeeDochindi.CreateElement("priority");

                        Name.InnerText = PageNode.OpenAccessEnhancedGetpriority(pageData.NavigationNode).ToString();

                        ParentElement.AppendChild(ID);

                        ParentElement.AppendChild(Name);
                        xmlEmloyeeDochindi.DocumentElement.AppendChild(ParentElement);
                        

                    }
                    else
                    {

                    }



                }
                xmlEmloyeeDochindi.Save(xmlFilePath);
                

            }
            catch(Exception ex)
            {
                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
                System.IO.File.AppendAllText(path + "log.txt", logMessage);
                
            }
            return Finalresult;
        }
        private List<PageInfo> GetPublishedPagesInfoProgress()
        {
            List<PageInfo> Finalresult = new List<PageInfo>();

            try
            {

                var pageManager = PageManager.GetManager();

                PageInfo model = new PageInfo();
               
                var publishedPages = App.WorkWith().Pages().LocatedIn(Telerik.Sitefinity.Abstractions.SiteInitializer.CurrentFrontendRootNodeId).Get().Where(p => p.ApprovalWorkflowState == "published" && p.NodeType == NodeType.Standard &&  p.Parent.Parent.Title.Contains("Progress With Us") && p.Crawlable == true && p.Parent.IncludeInSearchIndex == true).ToList();
                string xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-progress-with-us.xml"; ; // Update with your actual path
                XDocument xmlDoc = XDocument.Load(xmlFilePath);
                XmlDocument xmlEmloyeeDocprogress = new XmlDocument();

                xmlEmloyeeDocprogress.Load(xmlFilePath);
                XDocument xmlDocprogress = XDocument.Load(xmlFilePath);

                foreach (var pageNode in publishedPages)
                {

                    PageInfo objpageinfoprogress = new PageInfo();
                    //var Url = pageNode.GetUrl();
                    string Url = "/";
                    var currentNode = pageNode; // Introduce a new variable to track the current node
                    while (currentNode.Parent != null)
                    {
                        if (currentNode.Parent.UrlName != "Pages")
                        {
                            Url = "/" + currentNode.Parent.UrlName + Url;
                        }
                        currentNode = currentNode.Parent; // Move to the parent page node
                    }
                    Url += pageNode.UrlName;
                    var fullurl = UrlPath.ResolveUrl(Url, true, true);
                    var pageData = pageManager.GetPageData(pageNode.PageId);
                    var Priority = PageNode.OpenAccessEnhancedGetpriority(pageData.NavigationNode);
                    var CustNoExist = true;
                    
                    CustNoExist = xmlDoc.Descendants("loc").Any(x => (string)x == fullurl);
                    
                        if (!CustNoExist)
                        {
                            XmlElement ParentElement = xmlEmloyeeDocprogress.CreateElement("url");

                            XmlElement ID = xmlEmloyeeDocprogress.CreateElement("loc");
                        ID.InnerText = fullurl.Replace("~/", "");

                        XmlElement Name = xmlEmloyeeDocprogress.CreateElement("priority");

                            Name.InnerText = PageNode.OpenAccessEnhancedGetpriority(pageData.NavigationNode).ToString();





                            ParentElement.AppendChild(ID);

                            ParentElement.AppendChild(Name);
                            xmlEmloyeeDocprogress.DocumentElement.AppendChild(ParentElement);

                        }
                        else
                        {

                        }

                }
                xmlEmloyeeDocprogress.Save(xmlFilePath);

            }
            catch (Exception ex)
            {
                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
                System.IO.File.AppendAllText(path + "log.txt", logMessage);
            }
            return Finalresult;
        }
        private List<PageInfo> GetPublishedPagesInfoEnglish()
        {
            List<PageInfo> Finalresult = new List<PageInfo>();

            try
            {


                var pageManager = PageManager.GetManager();


                var publishedPages = App.WorkWith().Pages().LocatedIn(Telerik.Sitefinity.Abstractions.SiteInitializer.CurrentFrontendRootNodeId).Get().Where(p => p.ApprovalWorkflowState == "published" && p.NodeType == NodeType.Standard  && !p.Parent.Title.Contains("Progress With Us") && !p.Title.Contains("Progress With Us") && !p.Parent.Parent.Title.Contains("Progress With Us") && !p.Parent.Parent.Parent.Title.Contains("Progress With Us")  &&!p.Parent.Title.Contains("Hindi") && p.Crawlable == true && p.Parent.IncludeInSearchIndex == true).ToList();
                XmlDocument xmlEmloyeeDoc = new XmlDocument();
                string xmlFilePath = AppDomain.CurrentDomain.BaseDirectory + @"sitemap-english.xml"; ; // Update with your actual path

                xmlEmloyeeDoc.Load(xmlFilePath);
                XDocument xmlDoc = XDocument.Load(xmlFilePath);

                foreach (var pageNode in publishedPages)
                {
                    string Url = "/";
                    var currentNode = pageNode; // Introduce a new variable to track the current node
                    while (currentNode.Parent != null)
                    {
                        if (currentNode.Parent.UrlName != "Pages")
                        {
                            Url = "/" + currentNode.Parent.UrlName + Url;
                        }
                        currentNode = currentNode.Parent; // Move to the parent page node
                    }
                    Url += pageNode.UrlName;

                    var fullurl = UrlPath.ResolveUrl(Url, true, true);
                    var pageData = pageManager.GetPageData(pageNode.PageId);
                    var Priority = PageNode.OpenAccessEnhancedGetpriority(pageData.NavigationNode);
                    var CustNoExist = true;
                    CustNoExist = xmlDoc.Descendants("loc").Any(x => (string)x == fullurl);
                    if (!CustNoExist)
                    {


                        XmlElement ParentElement = xmlEmloyeeDoc.CreateElement("url");

                        XmlElement ID = xmlEmloyeeDoc.CreateElement("loc");

                        ID.InnerText = fullurl.Replace("~/", "");

                        XmlElement Name = xmlEmloyeeDoc.CreateElement("priority");

                        Name.InnerText = PageNode.OpenAccessEnhancedGetpriority(pageData.NavigationNode).ToString();

                        ParentElement.AppendChild(ID);

                        ParentElement.AppendChild(Name);
                        xmlEmloyeeDoc.DocumentElement.AppendChild(ParentElement);



                    }
                    else
                    {

                    }



                }


                xmlEmloyeeDoc.Save(xmlFilePath);


            }
            catch(Exception ex)
            {
                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
                System.IO.File.AppendAllText(path + "log.txt", logMessage);
            }

            return Finalresult;
        }

        //to fetch data from database
        //public DataSet GetNomineeDetails()
        //{
        //    DataSet result = new DataSet();
        //    string spname = "GetPublishedPagesFor_Sitemap";
        //    param = new List<SqlParameter>();
        //    try
        //    {
        //        param.Add(new SqlParameter("@type", "English"));
        //        param.Add(new SqlParameter("@domainName", AppSettings.Domain));

               

        //        result = CommonFunctions.GetDataSet(spname, param);
        //    }
        //    catch (Exception)
        //    {
        //        throw;
        //    }
        //    return result;
        //}


        public class PageInfo
        {
            public string Url { get; set; }
            public string Priority { get; set; }
            public string Message { get; set; }
            public List<PageInfo> resultenglish { get; set; }
            public List<PageInfo> resulthindi { get; set; }
            public List<PageInfo> resultprogress { get; set; }

        }

    }
}

