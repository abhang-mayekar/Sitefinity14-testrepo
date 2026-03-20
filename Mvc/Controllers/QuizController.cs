using AxisBank_Revamp.Common;
using AxisBank_Revamp.Mvc.Models;
using AxisBank_Revamp.SitefinityAPI;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "Quiz", Title = "Quiz", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class QuizController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public string CategoryName { get; set; }
        public string BlogURL { get; set; }
        public string VideoURL { get; set; }
        public string QuizURL { get; set; }

        public string CategoryID;

        // GET: Quiz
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
                    var apiData = Blogs.GetAllQuiz(0, 9);
                    ViewBag.JsonData = apiData;
                    ViewBag.QuizCount = Blogs.GetAllQuizCount();

                }
                else
                {
                    var apiData = Blogs.GetCategoryQuiz(CategoryID, 0, 9);
                    if (apiData == null || !apiData.Any())
                    {
                        TempData["NoCategoryFound"] = true;
                        ViewBag.JsonData = new List<dynamic>(); // Prevent null issues in view
                        ViewBag.QuizCount = 0;
                    }
                    else
                    {
                        ViewBag.JsonData = apiData;
                        ViewBag.QuizCount = Blogs.GetCategoryQuizCount(CategoryID);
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
                CustomLogs.WriteFullLog(ex + "\tQuizIndex");
            }
            return View();
        }
        // All Quiz
        public JsonResult GetAllQuiz(int from, int perPage)
        {
            var result = (Object)null;
            var count = (Object)null;
            try
            {
                result = Blogs.GetAllQuiz(from, perPage);
                count = Blogs.GetAllQuizCount();
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetAllQuiz");
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }

        }

        // Category wise Quiz
        public JsonResult GetCategoryQuiz(string CategoryID, int from, int perPage)
        {
            var result = (Object)null;
            var count = (Object)null;
            try
            {
                result = Blogs.GetCategoryQuiz(CategoryID, from, perPage);
                count = Blogs.GetCategoryQuizCount(CategoryID);
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {

                CustomLogs.WriteFullLog(ex + "\tGetCategoryQuiz");
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }

        }
    }
}