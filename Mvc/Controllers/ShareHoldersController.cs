using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Net.Http;
using System.Web;
using System.Web.Mvc;
using AxisBank_Revamp.Common;
using Amazon.Runtime.Internal.Util;
using AxisBank_Revamp.Mvc.Models;
using HtmlAgilityPack;
using Telerik.Pdf;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Libraries.Model;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Modules.Libraries;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.RelatedData;
using Telerik.Sitefinity.Utilities.TypeConverters;
using Telerik.Web.Spreadsheet;
using Telerik.Windows.Documents.Layout;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "ShareHolders", Title = "ShareHolders", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class ShareHoldersController : Controller
    {
        static string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public string ShareHoldersCategoryTitle { get; set; }
        public string ShareHoldersType { get; set; }
        // GET: ShareHolders
        public ActionResult Index()
        {
            var model = new ShareHolders();
            try
            {
                if (ShareHoldersType == null)
                {
                    ShareHoldersType = "Stock Information Equity";
                }
                var ShareHolderCat = GetShareHolderCategory();
                var ShareHolderDet = GetShareHolderDetails();
                ViewBag.ShareHolderTitle = ShareHoldersType;
                model.ShareHolderDetails = ShareHolderDet;
                model.ShareHolderCategory = ShareHolderCat;
                //return View();
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(Convert.ToString(ex + "\tShareHolders Index"));
            }
            return View(model);
        }

        static string GetAnchorHref(string pageUrl)
        {
            try
            {
                HttpClient client = new HttpClient();
                string htmlContent = client.GetStringAsync(pageUrl).Result; // Blocking call

                var htmlDoc = new HtmlDocument();
                htmlDoc.LoadHtml(htmlContent);

                var linkNode = htmlDoc.DocumentNode.SelectSingleNode("//a[@id='LinkUrl']");

                return linkNode?.GetAttributeValue("href", string.Empty);
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetAnchorHref");
                return string.Empty;
            }
        }

        public List<ShareHolderDetails> GetShareHolderDetails()
        {
            var providerName = "OpenAccessProvider";
            var transactionName = "GetShareHolderDetails";

            DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
            Type shareholderdetailsType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.ShareHolder.Shareholderdetails");

            var shareholdersList = dynamicModuleManager.GetDataItems(shareholderdetailsType).Where(d => d.Visible && d.Status == ContentLifecycleStatus.Live).ToList();

            if (!string.IsNullOrEmpty(ShareHoldersCategoryTitle))
            {
                shareholdersList = dynamicModuleManager
         .GetDataItems(shareholderdetailsType)
         .Where(d => d.Visible && d.Status == ContentLifecycleStatus.Live)
         .ToList() // bring data into memory
         .Where(d =>
         {
             var url = d.ItemDefaultUrl != null ? d.ItemDefaultUrl.ToString() : string.Empty;
             if (string.IsNullOrEmpty(url))
                 return false;

             var firstSegment = url.ToLower().Split('/')
                                    .Skip(1).FirstOrDefault() ?? "";

             return firstSegment.Replace("---", "-") ==
                    ShareHoldersCategoryTitle.ToLower().Replace(" ", "-");
         })
         .ToList();
            }


            List<ShareHolderDetails> ShareHolderDetails = new List<ShareHolderDetails>();
            try
            {
                //foreach (var item in shareholdersList.Where(x => x.ItemDefaultUrl.ToLower().Replace("/", "").Replace("---", "-").Replace('-', '-').Contains(ShareHoldersType.ToLower().Replace(' ', '-'))))
                //{
                //                foreach (var item in shareholdersList.Where(x =>
                //x.ItemDefaultUrl.ToString().ToLower().Replace("/", "").Replace("---", "-").Contains(ShareHoldersType.ToLower().Replace(" ", "-")) &&
                //(x.ItemDefaultUrl.ToString().Split('/')
                //        .Reverse().Skip(1).FirstOrDefault()?.Replace("---", "-") ?? "")
                //        .ToLower().Contains(ShareHoldersType.ToLower().Replace(" ", "-"))
                //))
                // {
                //                foreach (var item in shareholdersList.Where(x =>
                //x.ItemDefaultUrl?.ToString().ToLower().Replace("/", "").Replace("---", "-").Contains(ShareHoldersType.ToLower().Replace(" ", "-")) == true &&
                //(x.ItemDefaultUrl?.ToString().Split('/').Reverse().Skip(1).FirstOrDefault()?.Replace("---", "-").ToLower().Contains(ShareHoldersType.ToLower().Replace(" ", "-")) ?? false)))
                //                {
                foreach (var item in shareholdersList.Where(x =>
                    // 1st condition: URL contains the type
                    x.ItemDefaultUrl?.ToString().ToLower()
                        .Replace("/", "")
                        .Replace("---", "-")
                        .Contains(ShareHoldersType.ToLower().Replace(" ", "-")) == true
                &&
                    (
                        // 2nd condition: 2nd last node match
                        (
                            x.ItemDefaultUrl?.ToString().Split('/')
                                .Reverse()
                                .Skip(1) // 2nd last
                                .FirstOrDefault()?
                                .Replace("---", "-")
                                .ToLower()
                                .Contains(ShareHoldersType.ToLower().Replace(" ", "-"))
                            ?? false
                        )
                        ||
                        // 3rd condition: 3rd last node match
                        (
                            x.ItemDefaultUrl?.ToString().Split('/')
                                .Reverse()
                                .Skip(2) // 3rd last
                                .FirstOrDefault()?
                                .Replace("---", "-")
                                .ToLower()
                                .Contains(ShareHoldersType.ToLower().Replace(" ", "-"))
                            ?? false
                        )
                    )
                ))
                {
                    string ItemDefaultUrl = item.GetValue<Lstring>("ItemDefaultUrl").Value;

                    ItemDefaultUrl = CultureInfo.CurrentCulture.TextInfo.ToTitleCase(ItemDefaultUrl.Split('/')[1].Replace("-", " "));

                    var relatedMedia = item.GetRelatedItems<MediaContent>("PDF")
                                           .Where(d => d.Status == ContentLifecycleStatus.Live)
                                           .ToList();
                    List<PDF> pdflst = new List<PDF>();
                    if (relatedMedia.Count > 0)
                    {
                        foreach (var pdf1 in relatedMedia)
                        {
                            if (pdf1.Url.Contains(".pdf"))
                            {
                                PDF PDFobj = new PDF();
                                PDFobj.Title = pdf1.Title;
                                PDFobj.Url = pdf1.Url.ToString();
                                pdflst.Add(PDFobj);
                            }
                            else
                            {
                                string url = pdf1.Url; // Path to your HTML file
                                string extractedUrl = GetAnchorHref(url);
                                PDF PDFobj = new PDF();
                                PDFobj.Title = pdf1.Title;
                                PDFobj.Url = extractedUrl;
                                pdflst.Add(PDFobj);
                            }

                        }
                    }
                    var model = new ShareHolderDetails
                    {
                        Title = item.GetValue<Lstring>("Title")?.Value ?? "",  // Default to empty string if null
                        Content = item.GetValue<Lstring>("Content")?.Value ?? "",  // Default to empty string if null
                        ShareHolderDescription = item.GetValue<Lstring>("ShareHolderDescription")?.Value ?? "",  // Default to empty string if null
                        Years = item.GetValue<Lstring>("Years")?.Value ?? "",  // Default to empty string if null
                        Months = item.GetValue<ChoiceOption>("Months")?.Text ?? "",  // Default to empty string if null
                        Frequency = item.GetValue<ChoiceOption>("Frequency")?.Text ?? "",  // Default to empty string if null
                        PublishDate = item.GetValue<DateTime?>("PublishDate") ?? default(DateTime),  // Nullable DateTime, default to DateTime.MinValue if null
                        URLLinks = item.GetValue<Lstring>("URLLinks")?.Value ?? "",  // Default to empty string if null
                        ItemDefaultUrl = item.GetValue<Lstring>("ItemDefaultUrl")?.Value ?? "",  // Default to empty string if null
                        Sequence = item.GetValue<decimal?>("Sequence") ?? 0,
                        PDF = pdflst  // Default to an empty list if pdflst is null
                    };

                    ShareHolderDetails.Add(model);

                }
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetShareHolderDetails");
            }
            return ShareHolderDetails;
        }

        public List<ShareHolderCategory> GetShareHolderCategory()
        {
            var providerName = "OpenAccessProvider";
            var transactionName = "GetShareHolderDetails";

            DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
            Type shareholdercategoryType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.ShareHolder.ShareHolderCategory");

            var shareholdersCatList = dynamicModuleManager.GetDataItems(shareholdercategoryType).Where(d => d.Visible && d.Status == ContentLifecycleStatus.Live).ToList();
            List<ShareHolderCategory> ShareHolderCategory = new List<ShareHolderCategory>();
            try
            {
                string TempShareHoldersType = ShareHoldersType;
                if (ShareHoldersType != null && !ShareHoldersType.Contains("Stock Information"))
                {


                    if (!string.IsNullOrEmpty(ShareHoldersCategoryTitle))
                    {

                        ShareHoldersType = ShareHoldersCategoryTitle;
                    }
                    else
                    {


                        foreach (var item in shareholdersCatList)
                        {
                            string parentCategory = item.ItemDefaultUrl.ToLower().Replace("---", "-").Replace('-', ' ');
                            string ShareHoldersType1 = ShareHoldersType.ToLower();
                            if (parentCategory.Contains(ShareHoldersType1))
                            {
                                var parts = parentCategory.Split('/');
                                ShareHoldersType = parts.Length > 0 ? parts[1] : null;

                            }
                        }
                    }

                }

                foreach (var item in shareholdersCatList.Where(x => x.ItemDefaultUrl?.ToLower().Replace("/", "").Replace("---", "-").Replace('-', '-').Contains(ShareHoldersType?.ToLower().Replace(' ', '-') ?? "") == true))
                {
                    var model = new ShareHolderCategory
                    {
                        Title = item.GetValue<Lstring>("Title").Value,
                        TargetURL = item.GetValue<Lstring>("TargetURL")?.Value ?? "",
                        IconDiv = item.GetValue<Lstring>("IconDiv")?.Value ?? "",
                        //HtmlView = item.GetValue<ChoiceOption>("HtmlView").Text,
                        HtmlView = item.GetValue<ChoiceOption>("HtmlView") != null ? item.GetValue<ChoiceOption>("HtmlView").Text : "",
                        Frequency = item.GetValue<ChoiceOption>("Frequency") != null ? item.GetValue<ChoiceOption>("Frequency").Text : "",
                        Sequence = item.GetValue<decimal?>("Sequence") ?? 0
                    };
                    ShareHolderCategory.Add(model);
                }

                ShareHoldersType = TempShareHoldersType;
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetShareHolderCategory");
            }
            return ShareHolderCategory;
        }


        public JsonResult GetFilteredData(string Frequency, string Years, string Months, string Category, string widgetTitle)
        {
            try
            {
                if (!string.IsNullOrEmpty(widgetTitle))
                {
                    ShareHoldersType = widgetTitle;
                }
                var model = GetShareHolderDetails();
                Category = (Category?.ToLower().Replace(' ', '-') ?? "");
                if (string.IsNullOrEmpty(Months))
                {
                    model = model.Where(x => x.Years.ToString() == Years && x.ItemDefaultUrl.Contains(Category)).ToList();
                }
                else
                {
                    model = model.Where(x => x.Years.ToString() == Years && x.ItemDefaultUrl.Contains(Category) && x.Months == Months).ToList();
                }
                return Json(new { success = true, message = "Data received successfully", data = model });
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetFilteredData");
                return Json(new { success = false, message = "Error fetching filtered data." });
            }
        }
        public JsonResult GetFilteredTData(string Years)
        {
            try
            {
                var model = GetShareHolderDetails();
                var model1 = GetShareHolderCategory();
                model = model.Where(x => x.Years.ToString() == Years).ToList();
                return Json(new
                {
                    success = true,
                    message = "Data received successfully",
                    data = model,
                    category = model1
                });
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetFilteredTData");
                return Json(new { success = false, message = "Error fetching filtered data." });
            }
        }

    }
}