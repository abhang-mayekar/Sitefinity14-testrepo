using AxisBank_Revamp.Mvc.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Lifecycle;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.Security;
using Telerik.Sitefinity.Utilities.TypeConverters;
using AxisBank_Revamp.SitefinityAPI;
using AxisBank_Revamp.Common;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "BlogPost", Title = "BlogPost", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class BlogPostsController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public string CategoryName { get; set; }
        public string BlogURL { get; set; }
        public string VideoURL { get; set; }
        public string QuizURL { get; set; }

        public string CategoryID;
        // GET: BlogPost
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
                    var apiData = Blogs.GetAllBlogPosts(0, 9);
                    ViewBag.JsonData = apiData;
                    ViewBag.BlogPostCount = Blogs.GetAllBlogPostsCount();
                }
                else
                {
                    var apiData = Blogs.GetCategoryBlogPosts(CategoryID, 0, 9);
                    if (apiData == null || !apiData.Any())
                    {
                        TempData["NoCategoryFound"] = true;
                        ViewBag.JsonData = new List<dynamic>(); // Prevent null issues in view
                        ViewBag.BlogPostCount = 0;
                    }
                    else
                    {
                        ViewBag.JsonData = apiData;
                        ViewBag.BlogPostCount = Blogs.GetCategoryBlogPostsCount(CategoryID);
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
                CustomLogs.WriteFullLog(ex + "\tBlogPostsIndex");
            }
            return View();
        }

        // All BlogPosts
        public JsonResult GetAllBlogPosts(int from, int perPage)
        {
            var result = (Object)null;
            var count = (Object)null;
            try
            {
                result = Blogs.GetAllBlogPosts(from, perPage);
                count = Blogs.GetAllBlogPostsCount();
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetAllBlogPosts");
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }

        }

        // Category wise BlogPosts
        public JsonResult GetCategoryBlogPosts(string CategoryID, int from, int perPage)
        {
            var result = (Object)null;
            var count = (Object)null;
            try
            {
                result = Blogs.GetCategoryBlogPosts(CategoryID, from, perPage);
                count = Blogs.GetCategoryBlogPostsCount(CategoryID);
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {

                CustomLogs.WriteFullLog(ex + "\tGetCategoryBlogPosts");
                return Json(new { value = result, totalCount = count }, JsonRequestBehavior.AllowGet);
            }

        }


        public JsonResult GetAllCategory()
        {
            var result = (Object)null;
            try
            {
                result = Blogs.GetCategories();
                return Json(new { value = result }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {

                CustomLogs.WriteFullLog(ex + "\tGetAllCategory");
                return Json(new { value = result }, JsonRequestBehavior.AllowGet);
            }

        }

        public ActionResult GetViewCount(Guid id)
        {
            var providerName = string.Empty;
            var dynamicModuleManager = DynamicModuleManager.GetManager(providerName);
            Type blogPostType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.AxisBlog.Axisblogpost");

            var blogItem = dynamicModuleManager
                .GetDataItems(blogPostType)
                .FirstOrDefault(c => c.Status == ContentLifecycleStatus.Live &&
                                     c.Visible == true &&
                                     c.Id == id);

            
            try
            {
                if (blogItem == null)
                    return HttpNotFound("Blog not found");

                var cookie = Request.Cookies["viewed_blogs"];
                var viewedIds = new List<string>();

                if (cookie != null && !string.IsNullOrEmpty(cookie.Value))
                {
                    viewedIds = cookie.Value.Split(',').ToList();
                }

                double currentViews = 0;
                var viewsString = blogItem.GetValue<Lstring>("BlogViews");
                if (!string.IsNullOrEmpty(viewsString))
                {
                    double.TryParse(viewsString, out currentViews);
                }

                if (!viewedIds.Contains(id.ToString()))
                {
                    currentViews++;

                    var manager = DynamicModuleManager.GetManager(providerName);
                    var masterItem = manager.GetDataItems(blogPostType).FirstOrDefault(i =>
            (i.Id == blogItem.OriginalContentId || i.Id == blogItem.Id) &&
            i.Status == ContentLifecycleStatus.Master);


                    if (masterItem != null)
                    {
                        masterItem.SetValue("BlogViews", currentViews.ToString());
                        masterItem.LastModified = DateTime.UtcNow;
                        masterItem.Owner = SecurityManager.GetCurrentUserId();

                        var lifecycleItem = masterItem as ILifecycleDataItemGeneric;
                        if (lifecycleItem != null)
                        {
                            manager.Lifecycle.Publish(masterItem);
                        }

                        manager.SaveChanges();
                    }

                    viewedIds.Add(id.ToString());
                    var updatedCookie = new HttpCookie("viewed_blogs", string.Join(",", viewedIds))
                    {
                        Expires = DateTime.Now.AddDays(1),
                        Path = "/"
                    };
                    Response.Cookies.Add(updatedCookie);
                }

                var formattedViewCount = FormatViewCount(currentViews);

                var model = new
                {
                    blogViews = formattedViewCount
                };

                return Json(model, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetViewCount");
                return Json(new
                {
                    success = false,
                    message = "An error occurred while fetching the view count."
                }, JsonRequestBehavior.AllowGet);
            }
        }

        public static string FormatViewCount(double count)
        {
            if (count >= 1_000_000_000_000_000) // Quintillions
                return (count / 1_000_000_000_000_000D).ToString("0.#") + "QQ";
            else if (count >= 1_000_000_000_000) // Quadrillions
                return (count / 1_000_000_000_000D).ToString("0.#") + "Q";
            else if (count >= 1_000_000_000) // Billions
                return (count / 1_000_000_000D).ToString("0.#") + "B";
            else if (count >= 1_000_000) // Millions
                return (count / 1_000_000D).ToString("0.#") + "M";
            else if (count >= 1_000) // Thousands
                return (count / 1_000D).ToString("0.#") + "k";
            else
                return count.ToString(); // For counts less than 1000
        }

    }
}