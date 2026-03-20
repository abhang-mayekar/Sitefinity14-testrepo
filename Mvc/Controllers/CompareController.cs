using AxisBank_Revamp.Mvc.Models;
using Newtonsoft.Json;
using ServiceStack;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.RelatedData;
using Telerik.Sitefinity.Utilities.TypeConverters;
using Telerik.Sitefinity.Libraries.Model;
using System.Web.Http;
using Telerik.Sitefinity.Services.InlineEditing;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.Taxonomies.Model;
using Telerik.Sitefinity.Taxonomies;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "CompareCards", Title = "CompareCards", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class CompareController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public ActionResult Index(string compareid)
        {
            var model = new ComparedCardTitleModel();
            string[] Title;
            try
            {
                // Retrieve Title array from Session
                if (!string.IsNullOrEmpty(compareid))
                {
                    //var titles = compareid
                    //    .Split(new[] { ',' }, StringSplitOptions.RemoveEmptyEntries)
                    //    .Select(t => Uri.UnescapeDataString(t))
                    //    .ToArray();
                    var titles = HttpUtility.UrlDecode(compareid)?.Split(new[] { ',' }, StringSplitOptions.RemoveEmptyEntries).Select(t => t.Trim()).ToArray();
                    if (titles.Length > 0)
                    {
                        // Pass stored titles to GetCompareData()
                        var result = GetCompareData(titles);
                        model.CompareCardTitle = result;
                    }
                }
                //code to show data on popup
                var allData = GetAllData();
                model.allCardData = allData;
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tIndex"));
            }
            return View(model);
        }
        public JsonResult GetComparedData(string[] Title)
        {
            try
            {
                if (Title == null || Title.Length == 0)
                {
                    return Json(new { success = false, message = "Title cannot be null or empty." }, JsonRequestBehavior.AllowGet);
                }
                var model = GetCompareData(Title);
                return Json(new { success = true, message = "Data received successfully", data = model });
            }
            catch (Exception ex)
            {
                // Log the exception (you can replace this with your own logging mechanism)
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tGetComparedData"));
                return Json(new { success = false, message = "An error occurred while retrieving compared data." }, JsonRequestBehavior.AllowGet);
            }
        }

        public List<ComparedCards> GetCompareData(string[] Title)
        {
            var providerName = "OpenAccessProvider";
            var transactionName = "GetShareHolderDetails";
            string a = "";
            if (Title.Any(t => t.Contains("Credit Card")))
            {
                a = "Telerik.Sitefinity.DynamicTypes.Model.CreditCard_CardFinder.Creditcard_cardfinder";
            }
            DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
            Type comparedCards = TypeResolutionService.ResolveType(a);
            var comparedCardsList = dynamicModuleManager.GetDataItems(comparedCards).Where(d => d.Visible && d.Status == ContentLifecycleStatus.Live).ToList();
            List<ComparedCards> ComparedCards = new List<ComparedCards>();
            try
            {
                foreach (var item in Title)
                {
                    foreach (var card in comparedCardsList.Where(d => d.GetValue<Lstring>("Title").ToLower() == item.ToLower()).OrderBy(d => d.GetValue<decimal?>("Sequence") ?? 0))
                    {
                        var button1Json = card.GetValue<Lstring>("ApplyNow");
                        var button2Json = card.GetValue<Lstring>("KnowMore");
                        var button1 = string.IsNullOrEmpty(button1Json) ? JsonConvert.DeserializeObject<List<Buttons>>(button2Json) : JsonConvert.DeserializeObject<List<Buttons>>(button1Json);
                        var model = new ComparedCards
                        {
                            AnnualFeesContent = card.GetValue<Lstring>("AnnualFeesContent")?.Value ?? "",
                            AnnualFeeWaiverContent = card.GetValue<Lstring>("AnnualFeeWaiverContent")?.Value ?? "",
                            Button1 = button1 != null && button1.Count > 0 ? button1[0] : null,
                            Logo_Webp_Image = card.GetRelatedItems<Image>("CardImage").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault() != null ? new Uri(card.GetRelatedItems<Image>("CardImage").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault().Url).AbsolutePath : "",
                            DiningDelightContent = card.GetValue<Lstring>("DiningDelightContent")?.Value ?? "",
                            EntertainmentContent = card.GetValue<Lstring>("EntertainmentContent")?.Value ?? "",
                            FuelSurchargeContent = card.GetValue<Lstring>("FuelSurchargeContent")?.Value ?? "",
                            InsuranceBenefitsContent = card.GetValue<Lstring>("InsuranceBenefitsContent")?.Value ?? "",
                            JoiningFeesContent = card.GetValue<Lstring>("JoiningFeesContent")?.Value ?? "",
                            LoungeAccessContent = card.GetValue<Lstring>("LoungeAccessContent")?.Value ?? "",
                            OtherBenefitsContent = card.GetValue<Lstring>("OtherBenefitsContent")?.Value ?? "",
                            RewardStructureContent = card.GetValue<Lstring>("RewardStructureContent")?.Value ?? "",
                            Title = card.GetValue<Lstring>("Title")?.Value ?? "",
                            WelcomeBenefitsContent = card.GetValue<Lstring>("WelcomeBenefitsContent")?.Value ?? ""
                        };
                        ComparedCards.Add(model);
                    }
                }
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tGetCompareData"));
            }
            return ComparedCards;
        }

        public List<ComparedCards> GetAllData()
        {
            var providerName = "OpenAccessProvider";
            var transactionName = "GetShareHolderDetails";
            string a = "";
            a = "Telerik.Sitefinity.DynamicTypes.Model.CreditCard_CardFinder.Creditcard_cardfinder";
            DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
            Type comparedCards = TypeResolutionService.ResolveType(a);
            var comparedCardsList = dynamicModuleManager.GetDataItems(comparedCards).Where(d => d.Visible && d.Status == ContentLifecycleStatus.Live).ToList();
            List<ComparedCards> ComparedCards = new List<ComparedCards>();
            try
            {
                foreach (var card in comparedCardsList.OrderBy(d => d.GetValue<decimal?>("Sequence") ?? 0))
                {
                    var button1Json = card.GetValue<Lstring>("ApplyNow");
                    var button2Json = card.GetValue<Lstring>("KnowMore");
                    var button1 = string.IsNullOrEmpty(button1Json) ? JsonConvert.DeserializeObject<List<Buttons>>(button2Json) : JsonConvert.DeserializeObject<List<Buttons>>(button1Json);
                    var model = new ComparedCards
                    {
                        Title = card.GetValue<Lstring>("Title")?.Value ?? "",
                        Categories = card.GetValue<IList<ChoiceOption>>("UseCards") != null ? string.Join(", ", card.GetValue<IList<ChoiceOption>>("UseCards").Select(c => c.Text)) : "",
                        Logo_Webp_Image = card.GetRelatedItems<Image>("CardImage").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault() != null ? new Uri(card.GetRelatedItems<Image>("CardImage").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault().Url).AbsolutePath : "",
                        Button1 = button1 != null && button1.Count > 0 ? button1[0] : null
                    };
                    ComparedCards.Add(model);
                }
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tGetAllData"));
            }
            return ComparedCards;
        }
    }
}