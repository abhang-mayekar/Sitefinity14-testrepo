using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Data;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Modules.Libraries;
using Telerik.Sitefinity.Libraries.Model;
using Telerik.Sitefinity.Utilities.TypeConverters;
using Telerik.Sitefinity.Versioning;
using Telerik.Sitefinity;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Data.Linq.Dynamic;
using Telerik.Sitefinity.Security;
using Telerik.Sitefinity.RelatedData;
using AxisBank_Revamp.Mvc.Models;
using Telerik.Sitefinity.Mvc;
using Newtonsoft.Json;
using Telerik.Sitefinity.ModuleEditor.Web.Templates;
using WebGrease;
using SitefinityAPI;
using Telerik.Windows.Controls.TaskBoard;
using AxisBank_Revamp.Common;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;


namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "Offers", Title = "Offers", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class OfferController : Controller
    {
        //string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        static string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";

        // GET: Offer
        public ActionResult Index()
        {
            
            var model = new OfferModel();
            var relatedData = GetList();
            var cardData = GetAllOfferCards("", "", "");
            try
            {
                model.OfferCategories = relatedData;
                model.OfferCards = cardData;                
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tOfferIndex");
            }
            return View(model);
        }

        // Get list of Offer Categories 

        public static List<OfferCategory> GetList()
        {
            var OfferCategoryGetList = new List<OfferCategory>();
            try
            {
                OfferCategoryGetList = GetAll().ToList().Select(GetItem).ToList();
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetList");
            }
            return OfferCategoryGetList;
        }

        private static IQueryable<DynamicContent> GetAll()
        {
            try {
                return DynamicModules.GetDataItems(Type);
            }
            
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetAll");
                return Enumerable.Empty<DynamicContent>().AsQueryable();
            }
        }
        public static OfferCategory GetItem(DynamicContent dc)
        {           
            try {
                return new OfferCategory()
                {
                    Title = dc.GetValue<Lstring>("Title"),
                    CategoryType = dc.GetValue<ChoiceOption>("CategoryType"),
                    Sequence = dc.GetValue<decimal>("Sequence"),
                    ViewAll_URL = dc.GetValue<Lstring>("ViewAll_URL"),
                };
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetItem");
                return new OfferCategory(); // Return empty object on error
            }
        }
        public const string Type = "Telerik.Sitefinity.DynamicTypes.Model.OffersCategory.OfferCategory";

        // Get All Offer Cards
        public List<OfferCard> GetAllOfferCards(string ActiveCardType, string ActiveOfferType, string ActiveSortBy)
        {
            var providerName = "OpenAccessProvider";
            var transactionName = "someTransactionName";

            DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
            Type offerCardsType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.Offers.OfferCards");
            Type categoryType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.OffersCategory.OfferCategory");

            var OfferCardList = dynamicModuleManager.GetDataItems(offerCardsType)
                .Where(d => d.Visible && d.Status == ContentLifecycleStatus.Live)
                .ToList();
           
            List<OfferCard> offerCards = new List<OfferCard>();
            List<OfferCategory> OfferCategory = new List<OfferCategory>();
            try
            {
                foreach (var item in OfferCardList)
                {
                    // Get First Button
                    var button1Json = item.GetValue<Lstring>("Button1");
                    var button1 = string.IsNullOrEmpty(button1Json) ? null : JsonConvert.DeserializeObject<List<Button>>(button1Json);

                    // Get Second Button
                    var button2Json = item.GetValue<Lstring>("Button2");
                    var button2 = string.IsNullOrEmpty(button2Json) ? null : JsonConvert.DeserializeObject<List<Button>>(button2Json);

                    // Get Related Data
                    var offerCategoryList = new List<OfferCategory>();
                    var relatedCategories = item.GetRelatedItems("OfferCategory");
                    if (relatedCategories != null)
                    {
                        foreach (var categoryItem in relatedCategories)
                        {
                            if (categoryItem is DynamicContent category)
                            {
                                var categoryModel = new OfferCategory
                                {
                                    Title = category.GetValue<Lstring>("Title").Value,
                                    CategoryType = category.GetValue<ChoiceOption>("CategoryType").Text,
                                    ViewAll_URL = category.GetValue<Lstring>("ViewAll_URL").Value,
                                    UrlName = category.GetValue<Lstring>("UrlName").Value,
                                };
                                offerCategoryList.Add(categoryModel);
                            }
                        }
                    }
                    // Filter Combination -> ActiveCardType and ActiveOfferType
                    if (!string.IsNullOrEmpty(ActiveCardType) && !string.IsNullOrEmpty(ActiveOfferType))
                    {
                        bool hasActiveCardType = offerCategoryList.Any(c => c.Title.Equals(ActiveCardType, StringComparison.OrdinalIgnoreCase));
                        bool hasActiveOfferType = offerCategoryList.Any(c => c.Title.Equals(ActiveOfferType, StringComparison.OrdinalIgnoreCase));

                        if (!(hasActiveCardType && hasActiveOfferType)) continue; // Skip card if both conditions are not met
                    }

                    // Skip if offerCategoryList is empty after filtering
                    if (offerCategoryList.Count == 0) continue;
                    var model = new OfferCard
                    {
                        GUID = item.Id.ToString(),
                        Title = item.GetValue<Lstring>("Title").Value,
                        CouponCode = item.GetValue<Lstring>("CouponCode").Value,
                        LimitedPeriodOffer = Convert.ToBoolean(item.GetValue("LimitedPeriodOffer").ToString()),
                        OfferDescription = item.GetValue<Lstring>("OfferDescription").Value,
                        HandpickedOffer = Convert.ToBoolean(item.GetValue("HandpickedOffer").ToString()),
                        Button1 = button1 != null && button1.Count > 0 ? button1[0] : null,
                        Button2 = button1 != null && button2.Count > 0 ? button2[0] : null,
                        ExpiryDate = Convert.ToDateTime(item.GetValue<DateTime>("ExpiryDate").ToString()).ToString("dd MMMM yyyy"),
                        Logo_Webp_Image = item.GetRelatedItems<Image>("Logo_Webp_Image").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault() != null ? new Uri(item.GetRelatedItems<Image>("Logo_Webp_Image").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault().Url).AbsolutePath : "",
                        LogoImage = item.GetRelatedItems<Image>("LogoImage").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault() != null ? new Uri(item.GetRelatedItems<Image>("LogoImage").Where(d => d.Status == ContentLifecycleStatus.Live).FirstOrDefault().Url).AbsolutePath : "",
                        OfferCategory = offerCategoryList,
                        Sequence = item.GetValue<decimal?>("Sequence") ?? 0,
                        ItemDefaultUrl = item.GetValue<Lstring>("ItemDefaultUrl").Value,
                        PublicationDate = Convert.ToDateTime(item.GetValue<DateTime>("PublicationDate").ToString()).ToString("dd MMMM yyyy")
                    };                
                    offerCards.Add(model);               
                }
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetAllOfferCards");
            }
            return offerCards;
        }

        public JsonResult GetFilteredData(string ActiveCardType, string ActiveOfferType, string ActiveSortBy)
        {
            try {
                var model = GetAllOfferCards(ActiveCardType, ActiveOfferType, ActiveSortBy);
                return Json(new { success = true, message = "Data received successfully", data = model });
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetFilteredData");
                return Json(new { success = false, message = "An error occurred while filtering data." });
            }          
        }
    }
}