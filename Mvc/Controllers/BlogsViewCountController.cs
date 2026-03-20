using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using AxisBank_Revamp.Mvc.Models;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Utilities.TypeConverters;
using Telerik.Sitefinity.Services;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.Security;
using Telerik.Sitefinity.Lifecycle;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [CustomErrorHandler]
    [RoutePrefix("BlogsViewCountAPI")]
    [Route("{action}")]
    [EnhanceViewEngines]
    public class BlogsViewCountController : Controller
    {
        [HttpPost]
        public JsonResult BlogsViewCount(Guid id)
        {
            var providerName = string.Empty;
            var blogPostType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.AxisBlog.Axisblogpost");
            var dynamicModuleManager = DynamicModuleManager.GetManager(providerName);

            var blogItem = dynamicModuleManager
                .GetDataItems(blogPostType)
                .FirstOrDefault(c => c.Status == ContentLifecycleStatus.Live && c.Visible && c.Id == id);

            if (blogItem == null)
                return Json(new { error = "Blog not found" });

            var cookie = Request.Cookies["viewed_blogs"];
            var viewedIds = cookie != null && !string.IsNullOrEmpty(cookie.Value)
                ? cookie.Value.Split(',').ToList()
                : new List<string>();

            int currentViews = 0;
            var viewsString = blogItem.GetValue<Lstring>("BlogViews");
            if (!string.IsNullOrEmpty(viewsString))
                int.TryParse(viewsString, out currentViews);

            if (!viewedIds.Contains(id.ToString()))
            {
                currentViews++;

                // Authenticate the blog view tracking user
                var email = "APIUpdateUser@idealake.com";
                var password = "APIUpdateUser"; // Store securely!

                var provider = UserManager.GetDefaultProviderName();
                var userManager = UserManager.GetManager(provider);
                var isValid = userManager.ValidateUser(email, password);

                if (isValid)
                {
                    SecurityManager.AuthenticateUser(provider, email, password, true);
                    var user = userManager.GetUser(email);

                    var manager = DynamicModuleManager.GetManager(providerName);
                    var masterItem = manager
                        .GetDataItems(blogPostType)
                        .FirstOrDefault(i =>
                            (i.Id == blogItem.OriginalContentId || i.Id == blogItem.Id) &&
                            i.Status == ContentLifecycleStatus.Master);

                    if (masterItem != null)
                    {
                        masterItem.SetValue("BlogViews", currentViews.ToString());
                        masterItem.LastModified = DateTime.UtcNow;
                        masterItem.Owner = user.Id;

                        var lifecycleItem = masterItem as ILifecycleDataItemGeneric;
                        if (lifecycleItem != null)
                        {
                            manager.Lifecycle.Publish(masterItem);
                        }

                        manager.SaveChanges();
                    }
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

            return Json(model);
        }





        public static string FormatViewCount(int count)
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
