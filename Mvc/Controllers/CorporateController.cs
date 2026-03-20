//using AxisBank.Mvc.Models;
using SitefinityAPI;
//using Idealake;
using System;
using System.Collections.Generic;
using System.Dynamic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.UI;
using Telerik.Sitefinity.Mvc;
//using static SitefinityAPI.BlogPost;
using Newtonsoft.Json.Linq;
using Telerik.Sitefinity.DynamicModules.Builder;
using Telerik.Sitefinity.Utilities.TypeConverters;
using System.Web.Script.Serialization;
using System.Web.Cors;
using System.Net;
using System.Xml.Linq;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank.Mvc.Controllers

{
    [ControllerToolboxItem(Name = "CorporateSalary", Title = "CorporateSalary", SectionName = "MVC")]
    [EnhanceViewEngines]
    public class CorporateController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public string CategoryID;
        private List<string> ContentHubType = new List<string>();
        // GET: CustomiseLearningHub
        public ActionResult Index(string CategoryName)
        {
            var Category = Corporate.GetCategories();
            //var providerName = String.Empty;
           // DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName);
            //ContentHubType = GetChoiceTexts("Telerik.Sitefinity.DynamicTypes.Model.CorporateSalaryContentHub.CorporateSalaryContenthub", "ContentHubType");
           // Type productType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.CorporateSalaryContentHub.CorporateSalaryContenthub");

            //var ContentHubType = dynamicModuleManager.GetDataItems(productType).Where(d => d.Visible && d.Status == ContentLifecycleStatus.Live).ToList();

            //dynamicModuleManager.GetDataItems(productType).Where(x => x.GetValue<string>("Title").ToString() != string.Empty && x.Status == Telerik.Sitefinity.GenericContent.Model.ContentLifecycleStatus.Live && x.Visible == true).First();

            var CategoryID = "";
            if (CategoryName == "" || CategoryName == null)
            {
                CategoryName = "Salary";
            }
            foreach (var item in Category)
            {
                string a = item.ContainsKey("Title") ? item["Title"]?.ToString() : null;
                if (a == CategoryName)
                {
                    CategoryID = item.ContainsKey("Id") ? item["Id"]?.ToString() : null;
                }
            }
            //var apiData = Corporate.GetAllCards(CategoryID);
            //ViewBag.JsonData = apiData;

            var CardsapiData = Corporate.GetCategoryCards(CategoryID);
            var CardsArray = JArray.FromObject(CardsapiData);
            var Cardsresult = ProcessCardsChoices(CardsArray);
            dynamic dataCard = Cardsresult.Data;
            var quizData = Corporate.GetQuizData(CategoryID);
            var quizArray = JArray.FromObject(quizData)
             .Where(x => x != null);  // Filter out nulls
            //JArray quizArray = null;
            //if (quizData != null)
            //{
            //    quizArray = new JArray(quizData.Where(x => x != null).ToList());
            //    // .ToList();  // Convert to a list to make the query execute immediately
            //}
            //else
            //{
            //    // Handle the case when quizData is null, if needed
            //    quizArray = new JArray(); // Return an empty array if quizData is null
            //}

            // Add ContentHubType = "Quiz" to quiz data
            foreach (var item in quizArray)
            {
                item["ContentHubType"] = "Quiz";
            }

            // Combine data (no merge of node properties, just append)
            var combinedArray = new JArray(CardsArray.Concat(quizArray));

            // Sort combined data by PublishDate (or your date field)
            combinedArray = new JArray(
            combinedArray.OrderByDescending(x =>
            (bool?)x["TrendingArticles"] == true  // trending true items come first
            ).ThenByDescending(x =>
            DateTime.TryParse((string)x["PublishedDate"], out var dt) ? dt : DateTime.MinValue
            ));

            ViewBag.CardsData = combinedArray;
            ViewBag.CategoryName = CategoryName;

            return View();
        }

        public JsonResult ProcessCardsChoices(JArray jsonData)
        {
            var providerName = String.Empty;
            DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName);
            //ContentHubType = GetChoiceTexts("Telerik.Sitefinity.DynamicTypes.Model.CorporateSalaryContentHub.CorporateSalaryContenthub", "ContentHubType");
            Type productType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.CorporateSalaryContentHub.CorporateSalaryContenthub");

            var ContentHubType = dynamicModuleManager.GetDataItems(productType).Where(d => d.Visible && d.Status == ContentLifecycleStatus.Live).ToList();


            var lstAGcat = new List<string>();
            var lstAG = new Dictionary<string, int>();
            var lstAFcount = new List<string>();

            foreach (var item in jsonData)
            {
                int filterValue = item["ContentHubType"].Value<int>();
                string binary = Convert.ToString(filterValue, 2).PadLeft(ContentHubType.Count, '0');
                binary = new string(binary.Reverse().ToArray());

                var filters = new List<string>();

                for (int x = 0; x < binary.Length; x++)
                {
                    if (binary[x] == '1')
                    {
                        string filter = ContentHubType[x].ToString();
                        filters.Add(filter);

                        if (!lstAGcat.Contains(filter))
                            lstAGcat.Add(filter);

                        lstAFcount.Add(filter);
                    }
                }

                item["ContentHubType"] = string.Join(", ", filters);
            }

            foreach (string filter in lstAFcount)
            {
                if (lstAG.ContainsKey(filter))
                    lstAG[filter]++;
                else
                    lstAG[filter] = 1;
            }

            return Json(new
            {
                CardsData = jsonData
            });
        }

        //private List<string> GetChoiceTexts(string dynamicTypeFullName, string fieldName)
        //{
        //    var type = TypeResolutionService.ResolveType(dynamicTypeFullName);
        //    var moduleName = type.Namespace.Split('.').Last();

        //    //var module = ModuleBuilderManager.GetModules()
        //    //    .FirstOrDefault(m => m.Name.Equals(moduleName, StringComparison.OrdinalIgnoreCase));

        //    var module = ModuleBuilderManager.GetModules()
        //     .FirstOrDefault(m => m.Types.Any(t => t.FullTypeName == dynamicTypeFullName));

        //    if (module == null)
        //        return new List<string>();

        //    var contentType = module.Types
        //        .FirstOrDefault(t => t.FullTypeName.Equals(dynamicTypeFullName, StringComparison.OrdinalIgnoreCase));

        //    if (contentType == null)
        //        return new List<string>();

        //    var field = contentType.Fields
        //        .FirstOrDefault(f => f.Name.Equals(fieldName, StringComparison.OrdinalIgnoreCase));

        //    if (field == null || string.IsNullOrEmpty(field.Choices))
        //        return new List<string>();

        //    var result = new List<string>();
        //    var xml = System.Xml.Linq.XElement.Parse(field.Choices);
        //    foreach (var choice in xml.Elements("choice"))
        //    {
        //        var text = choice.Attribute("text")?.Value;
        //        if (!string.IsNullOrEmpty(text))
        //        {
        //            result.Add(System.Net.WebUtility.HtmlDecode(text));
        //        }
        //    }

        //    return result;
        //}
        //public List<string> GetChoiceTexts(string dynamicTypeFullName, string fieldName)
        //{
        //    // Set the provider name for the DynamicModuleManager (can be empty for default)
        //    var providerName = String.Empty;

        //    // Set a transaction name (optional)
        //    var transactionName = "someTransactionName";

        //    // Create the DynamicModuleManager
        //    var dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);

        //    // Retrieve the dynamic content type by its full name
        //    var dynamicContentType = dynamicModuleManager.GetType()
        //        .FirstOrDefault(t => t.FullTypeName.Equals(dynamicTypeFullName, StringComparison.OrdinalIgnoreCase));

        //    if (dynamicContentType == null)
        //    {
        //        // Return empty list if the dynamic type doesn't exist
        //        return new List<string>();
        //    }

        //    // Find the field by its name in the content type
        //    var field = dynamicContentType.Fields
        //        .FirstOrDefault(f => f.Name.Equals(fieldName, StringComparison.OrdinalIgnoreCase));

        //    if (field == null || string.IsNullOrEmpty(field.Choices))
        //    {
        //        // Return empty list if the field doesn't exist or doesn't have choices
        //        return new List<string>();
        //    }

        //    // Parse the XML that contains the choices
        //    var result = new List<string>();
        //    var xml = XElement.Parse(field.Choices);

        //    // Iterate through the choice elements and decode the HTML entities
        //    foreach (var choice in xml.Elements("choice"))
        //    {
        //        var text = choice.Attribute("text")?.Value;
        //        if (!string.IsNullOrEmpty(text))
        //        {
        //            // Decode HTML entities to get the clean text
        //            result.Add(WebUtility.HtmlDecode(text));
        //        }
        //    }

        //    // Return the list of decoded choice texts
        //    return result;
        //}
        public JsonResult GetCategoryCards(string CategoryName)
        {
            var result = (Object)null;
            try
            {
                var Category = Corporate.GetCategories();
                var CategoryID = "";
                if (CategoryName == "" || CategoryName == null)
                {
                    CategoryName = "Salary";
                }
                foreach (var item in Category)
                {
                    string a = item.ContainsKey("Title") ? item["Title"]?.ToString() : null;
                    if (a == CategoryName)
                    {
                        CategoryID = item.ContainsKey("Id") ? item["Id"]?.ToString() : null;
                    }
                }
                //ContentHubType = GetChoiceTexts("Telerik.Sitefinity.DynamicTypes.Model.CorporateSalaryContentHub.CorporateSalaryContenthub", "ContentHubType");

                // var CardsapiData = Corporate.GetCategoryCards(CategoryID);
                //// JObject json = CardsapiData;
                // var CardsArray = JArray.FromObject(CardsapiData);
                // //var data = CardsapiData.GetValue("value").ToString();
                // // var serializer = new JavaScriptSerializer();
                // //var deserializedResult = serializer.Deserialize<List<dynamic>>(CardsapiData);
                // var Cardsresult = ProcessCardsChoices(CardsArray);
                // dynamic dynamicData = Cardsresult.Data;
                // result = dynamicData; //Cardsresult.Data;

                // //result = result;
                // return Json(new { value = result }, JsonRequestBehavior.AllowGet);
                 result = Corporate.GetCategoryCards(CategoryID);
                var quizData = Corporate.GetQuizData(CategoryID);

                foreach (var item in quizData)
                {
                    item["ContentHubType"] = "Quiz";
                }
                result = ((IEnumerable<dynamic>)result).Concat(quizData);
     
                return Json(new { value = result }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tGetCategoryCards"));
                return Json(new { value = result }, JsonRequestBehavior.AllowGet);
            }

        }
        public JsonResult GetQuizByCategory(string CategoryName)
        {
            var result = (Object)null;
            try
            {
                var Category = Corporate.GetCategories();
                var CategoryID = "";
                if (CategoryName == "" || CategoryName == null)
                {
                    CategoryName = "Salary";
                }
                foreach (var item in Category)
                {
                    string a = item.ContainsKey("Title") ? item["Title"]?.ToString() : null;
                    if (a == CategoryName)
                    {
                        CategoryID = item.ContainsKey("Id") ? item["Id"]?.ToString() : null;
                    }
                }
               
                result = Corporate.GetQuizData(CategoryID);
                return Json(new { value = result }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tGetQuizData"));
                return Json(new { value = result }, JsonRequestBehavior.AllowGet);
            }

        }
       
    }
}