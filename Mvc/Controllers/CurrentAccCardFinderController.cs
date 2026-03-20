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
    [ControllerToolboxItem(Name = "CurrentAccCardFinder", Title = "CurrentAccCardFinder", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class CurrentAccCardFinderController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public ActionResult Index()
        {

            try
            {
                ApiRoutes.LoadRoutes();
                var factory = new CustomHttpClientFactory();
                var apiCommon = new SitefinityApiCommon(factory);
                var jsonData = apiCommon.GetAllListData(ApiRoutes.CurrentAccountAPI);
                var allResults = new List<dynamic>();
                var serializer = new JavaScriptSerializer();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(jsonData.ToString());
                allResults.AddRange(deserializedResult);
                ViewBag.JsonData = allResults;
                ViewBag.JsonData = allResults;
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tIndex"));
            }
            return View();
        }
        public JsonResult CurrentStoredData(string[] ComparedTitles)
        {
            try
            {
                return Json(new { success = true, titles = ComparedTitles });
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tCurrentStoredData"));
                return Json(new { success = false, message = "Error occurred while storing compared titles." });
            }
        }
        public JsonResult GetCardFinderData()
        {
            try
            {
                var factory = new CustomHttpClientFactory();
                var apiCommon = new SitefinityApiCommon(factory);
                var jsonData = apiCommon.GetAllListData(ApiRoutes.CurrentAccountAPI);
                return Json(jsonData, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tGetCardFinderData"));
                return Json(new { success = false, message = "Error occurred while fetching card finder data." }, JsonRequestBehavior.AllowGet);
            }
        }
    }

}