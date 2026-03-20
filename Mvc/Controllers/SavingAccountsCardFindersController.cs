using AxisBank_Revamp.Common;
using AxisBank_Revamp.SitefinityAPI;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Caching;
using System.Text.Json;
using System.Web;
using System.Web.Mvc;
using System.Web.Script.Serialization;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;
using Telerik.Sitefinity.Mvc;
using static AxisBank_Revamp.SitefinityAPI.FilterAPI;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "SavingAccountsCardFinders", Title = "SavingAccountsCardFinders", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class SavingAccountsCardFindersController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        // GET: SavingAccountsCardFinders
        public ActionResult Index()
        {

            try
            {
                ApiRoutes.LoadRoutes();
                var factory = new CustomHttpClientFactory();
                var apiCommon = new SitefinityApiCommon(factory);
                var jsonData = apiCommon.GetAllListData(ApiRoutes.SavingsAccountAPI);
                var allResults = new List<dynamic>();
                var serializer = new JavaScriptSerializer();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(jsonData.ToString());
                try
                {
                    allResults.AddRange(deserializedResult);
                    ViewBag.JsonData = allResults;
                }
                catch (Exception ex)
                {
                    CustomLogs.WriteFullLog(ex + "\tSavingAccountsCardFindersIndex");
                }

                ViewBag.JsonData = allResults;
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tIndex"));
            }

            return View();
        }

        public JsonResult SavingsStoredData(string[] ComparedTitles)
        {
            try
            {
                // Store data in session
                return Json(new { success = true, titles = ComparedTitles });

            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tCurrentStoredData");
                return Json(new { success = false, message = "Error occurred while storing compared titles." });
            }
        }

        public JsonResult GetCardFinderData()
        {
            try
            {
                var factory = new CustomHttpClientFactory();
                var apiCommon = new SitefinityApiCommon(factory);
                var jsonData = apiCommon.GetAllListData(ApiRoutes.SavingsAccountAPI);
                return Json(jsonData, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetCardFinderData");
                return Json(new { success = false, message = "Error occurred while fetching card finder data." }, JsonRequestBehavior.AllowGet);
            }
        }
    }
}