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
    [ControllerToolboxItem(Name = "CurrentAcCompare", Title = "CurrentAcCompare", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class CurrentAcComparedController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        // GET: CurrentAcCompared
        public ActionResult Index(string compareid)
        {
            var model = new ComparedCardTitleModel();
            string[] Title;
            try
            {
                if (!string.IsNullOrEmpty(compareid))
                {
                    // Split by comma, decode each title
                    var titles = compareid
                        .Split(new[] { ',' }, StringSplitOptions.RemoveEmptyEntries)
                        .Select(t => Uri.UnescapeDataString(t))
                        .ToArray();

                    if (titles.Length > 0)
                    {
                        // Pass titles to GetCompareData()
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
                var model = GetCompareData(Title);
                return Json(new { success = true, message = "Data received successfully", data = model });
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tGetComparedData"));
                return Json(new { success = false, message = "An error occurred while fetching compared data." });
            }
        }

        public List<ComparedCards> GetCompareData(string[] Title)
        {
            var providerName = "OpenAccessProvider";
            var transactionName = "GetShareHolderDetails";
            string a = "";
            if (Title.Any(t => t.Contains("Current Account")))
            {
                a = "Telerik.Sitefinity.DynamicTypes.Model.CurrentAccount_CardFinder.Currentaccount_cardfinder";
            }
            DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
            Type comparedCards = TypeResolutionService.ResolveType(a);
            var comparedCardsList = dynamicModuleManager.GetDataItems(comparedCards).Where(d => d.Visible && d.Status == ContentLifecycleStatus.Live).ToList();
            List<ComparedCards> ComparedCards = new List<ComparedCards>();
            try
            {
                foreach (var item in Title)
                {
                    //foreach (var card in comparedCardsList.OrderBy(d => d.GetValue<decimal?>("Sequence") ?? 0))
                    foreach (var card in comparedCardsList.Where(d => d.GetValue<Lstring>("Title").ToLower() == item.ToLower()).OrderBy(d => d.GetValue<decimal?>("Sequence") ?? 0))
                    {
                        var button1Json = card.GetValue<Lstring>("ApplyNow");
                        var button2Json = card.GetValue<Lstring>("KnowMore");
                        var button3Json = card.GetValue<Lstring>("CallBackButton");
                        var button1 = string.IsNullOrEmpty(button1Json) ? JsonConvert.DeserializeObject<List<Buttons>>(button2Json) : JsonConvert.DeserializeObject<List<Buttons>>(button1Json);
                        var button2callback = card.GetValue<bool>("ApplyNowPop") && !string.IsNullOrEmpty(button3Json) ? JsonConvert.DeserializeObject<List<Buttons>>(button3Json) : null;
                        var model = new ComparedCards
                        {
                            MonQuaAvgBalContent = card.GetValue<Lstring>("MonQuaAvgBalContent")?.Value ?? "",
                            MonCashDepLimitContent = card.GetValue<Lstring>("MonCashDepLimitContent")?.Value ?? "",
                            Button1 = (button1 != null && button1.Count > 0) ? button1[0] : null,
                            Button2 = (button2callback != null && button2callback.Count > 0) ? button2callback[0] : null,
                            Logo_Webp_Image = card.GetRelatedItems<Image>("CardImage").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault() != null ? new Uri(card.GetRelatedItems<Image>("CardImage").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault().Url).AbsolutePath : "",
                            CashWithdrawContent = card.GetValue<Lstring>("CashWithdrawContent")?.Value ?? "",
                            NeftRtgsTranContent = card.GetValue<Lstring>("NeftRtgsTranContent")?.Value ?? "",
                            ChequeDDPOContent = card.GetValue<Lstring>("ChequeDDPOContent")?.Value ?? "",
                            Title = card.GetValue<Lstring>("Title")?.Value ?? ""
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
            a = "Telerik.Sitefinity.DynamicTypes.Model.CurrentAccount_CardFinder.Currentaccount_cardfinder";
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
                    var button3Json = card.GetValue<Lstring>("CallBackButton");
                    var button1 = string.IsNullOrEmpty(button1Json) ? JsonConvert.DeserializeObject<List<Buttons>>(button2Json) : JsonConvert.DeserializeObject<List<Buttons>>(button1Json);
                    var button2callback = card.GetValue<bool>("ApplyNowPop") && !string.IsNullOrEmpty(button3Json) ? JsonConvert.DeserializeObject<List<Buttons>>(button3Json) : null;
                    var model = new ComparedCards
                    {
                        Title = card.GetValue<Lstring>("Title")?.Value ?? "",
                        Categories = card.GetValue<IList<ChoiceOption>>("TypeOfBusiness") != null ? string.Join("| ", card.GetValue<IList<ChoiceOption>>("TypeOfBusiness").Select(c => c.Text)) : "",
                        Logo_Webp_Image = card.GetRelatedItems<Image>("CardImage").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault() != null ? new Uri(card.GetRelatedItems<Image>("CardImage").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault().Url).AbsolutePath : "",
                        Button1 = (button1 != null && button1.Count > 0) ? button1[0] : null,
                        Button2 = (button2callback != null && button2callback.Count > 0) ? button2callback[0] : null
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