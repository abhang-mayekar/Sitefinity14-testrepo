using AxisBank_Revamp.Common;
using AxisBank_Revamp.Mvc.Models;
using AxisBank_Revamp.SitefinityAPI;
using Azure;
using IdentityModel;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using ServiceStack;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web;
using System.Web.Mvc;
using System.Web.Script.Serialization;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.RelatedData;
using Telerik.Sitefinity.Utilities.TypeConverters;
using static AxisBank_Revamp.SitefinityAPI.FaqApi;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "BlogVideos", Title = "BlogVideos", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class BlogVideosController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public string CategoryName { get; set; }
        public string BlogURL { get; set; }
        public string VideoURL { get; set; }
        public string QuizURL { get; set; }

        public string CategoryID;

        // GET: BlogVideos
        public ActionResult Index()
        {

            var Category = Blogs.GetCategories();
            var CategoryID = "";            
            try
            {
                foreach (var item in Category)
                {
                    string a = item.ContainsKey("Title") ? item["Title"]?.ToString() : null;
                    if (a == CategoryName)
                    {
                        CategoryID = item.ContainsKey("Id") ? item["Id"]?.ToString() : null;
                    }
                }
                if (string.IsNullOrEmpty(CategoryName))
                    {
                    CategoryName = "All";
                }
                if (CategoryName == "All")
                {
                    var apiData = Blogs.GetAllBlogVideos(0, 9);
                    ViewBag.JsonData = apiData;
                    ViewBag.BlogVideosCount = Blogs.GetAllBlogVideosCount();

                }
                else
                {
                    var apiData = Blogs.GetCategoryBlogVideos(CategoryID, 0, 9);
                    if (apiData == null || !apiData.Any())
                    {
                        TempData["NoCategoryFound"] = true;
                        ViewBag.JsonData = new List<dynamic>(); // Prevent null issues in view
                        ViewBag.BlogVideosCount = 0;
                    }
                    else
                    {
                        ViewBag.JsonData = apiData;
                        ViewBag.BlogVideosCount = Blogs.GetCategoryBlogVideosCount(CategoryID);
                    }
                }
                ViewBag.CategoryName = CategoryName;
                ViewBag.CategoryID = CategoryID;
                ViewBag.BlogURL = BlogURL;
                ViewBag.VideoURL = VideoURL;
                ViewBag.QuizURL = QuizURL;
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tIndex"));
            }
            return View();
        }

        // All BlogVideos
        public JsonResult GetAllBlogVideos(int from, int perPage)
        {
            var result = (Object)null;
            var count = (Object)null;
            try
            {
                result = Blogs.GetAllBlogVideos(from, perPage);
                count = Blogs.GetAllBlogVideosCount();
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {

                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tGetAllBlogVideos"));
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }
        }

        // Category wise BlogVideos
        public JsonResult GetCategoryBlogVideos(string CategoryID, int from, int perPage)
        {
            var result = (Object)null;
            var count = (Object)null;
            try
            {
                result = Blogs.GetCategoryBlogVideos(CategoryID, from, perPage);
                count = Blogs.GetCategoryBlogVideosCount(CategoryID);
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {

                System.IO.File.AppendAllText(path + "log.txt", Convert.ToString(ex + "\tGetCategoryBlogVideos"));
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }

        }

    }
}
