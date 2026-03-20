using AxisBank_Revamp.Common;
using AxisBank_Revamp.Mvc.Controllers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Mvc;
using Telerik.Pdf;
//using Telerik.Sitefinity.Abstractions;
using Telerik.Sitefinity.Lifecycle;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Modules.Pages;
using Telerik.Sitefinity.Pages.Model;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;


namespace AxisBank.Mvc.Controllers
{
    [RoutePrefix("PageSearch")]
    [Route("{action}")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class CorporatePageSearchController : Controller
    {
        #region GetPagesByKeyword for corporate salary search under corporate page
        [HttpPost]
        public JsonResult GetPagesByKeyword(string keyword)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(keyword) || keyword.Length < 2)
                    return Json(new List<object>(), JsonRequestBehavior.AllowGet);

                var pageManager = PageManager.GetManager();

                // Filter directly by UrlName — fast lookup
                var parentPage = pageManager.GetPageNodes()
                    .Where(p => p.UrlName == AppSettings.CorporateSalaryPage.ToString() && p.NodeType == NodeType.Standard)
                    .FirstOrDefault();

                List<PageInfoModel> childPages = new List<PageInfoModel>();

                if (parentPage != null)
                {
                    childPages = GetChildPages(parentPage.Id, keyword);

                }
                return Json(childPages, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {

                System.IO.File.AppendAllText(AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\" + "log.txt", Convert.ToString(ex + "\tGetPagesByKeyword"));
                return Json(new List<object>(), JsonRequestBehavior.AllowGet);
            }
        }


        public List<PageInfoModel> GetChildPages(Guid parentPageId, string keyword)
        {
            try
            {
                var pageManager = PageManager.GetManager();

                var result = new List<PageInfoModel>();
                var keywordLower = keyword?.Trim().ToLowerInvariant();


                // Start recursive collection
                CollectPagesRecursive(pageManager, parentPageId, keywordLower, result);

                return result;
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\" + "log.txt", Convert.ToString(ex + "\tGetChildPages"));
                return new List<PageInfoModel>();
            }
        }

        private void CollectPagesRecursive(PageManager pageManager, Guid parentPageId, string keyword, List<PageInfoModel> result)
        {
            try
            {
                var childNodes = pageManager.GetPageNodes()
                        .Where(p => p.NodeType == NodeType.Standard &&
                                    p.Parent != null &&
                                    p.Parent.Id == parentPageId)
                        .ToList(); // bring into memory before using GetPageData()

                foreach (var node in childNodes)
                {
                    var pageData = node.GetPageData(); // now safe to call

                    if (pageData != null && pageData.Visible)
                    {
                        var title = node.Title ?? string.Empty;
                        var desc = node.Description ?? string.Empty;
                        var keywords = (pageData.GetValue("Keywords") as string) ?? string.Empty;

                        var keywordLower = keyword.ToLowerInvariant();

                        bool matchInTitle = title.ToLowerInvariant().Contains(keywordLower);
                        bool matchInDesc = desc.ToLowerInvariant().Contains(keywordLower);
                        bool matchInKeywords = keywords.ToLowerInvariant().Contains(keywordLower);

                        if (matchInTitle || matchInDesc || matchInKeywords)
                        {
                            result.Add(new PageInfoModel
                            {
                                Title = title,
                                Description = desc,
                                Url = node.GetFullUrl()
                            });
                        }
                        // Recursive call to get children of this node
                        CollectPagesRecursive(pageManager, node.Id, keyword, result);
                    }
                }
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\" + "log.txt", Convert.ToString(ex + "\tCollectPagesRecursive"));
            }
        }
        #endregion
    }

    public class PageInfoModel
    {
        public string Title { get; set; }
        public string Description { get; set; }
        public string Url { get; set; }
    }
}