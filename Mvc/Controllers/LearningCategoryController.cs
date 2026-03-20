using AxisBank_Revamp.Mvc.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Mvc;
using AxisBank_Revamp.SitefinityAPI;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "LearningCategory", Title = "LearningCategory", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class LearningCategoryController : Controller
    {

        public string CategoryName { get; set; }
        // GET: LearningCategory
        public ActionResult Index()
        {

            var Category = Blogs.GetCategories();
            var CategoryID = "";
            foreach (var item in Category)
            {
                string a = item.ContainsKey("Title") ? item["Title"]?.ToString() : null;
                if (a == CategoryName)
                {
                    CategoryID = item.ContainsKey("Id") ? item["Id"]?.ToString() : null;
                }
            }


            var BlogData = Blogs.GetCategoryBlogPostsWithoutPagination(CategoryID);
            var VideoData = Blogs.GetCategoryBlogVideosWithoutPagination(CategoryID);
            var QuizData = Blogs.GetCategoryQuizWithoutPagination(CategoryID);
            ViewBag.BlogData = BlogData;
            ViewBag.VideoData = VideoData;
            ViewBag.QuizData = QuizData;


            return View();
        }
    }
}