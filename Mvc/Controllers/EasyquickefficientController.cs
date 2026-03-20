using SitefinityWebApp.Common;
using SitefinityWebApp.Mvc.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Mvc;
using static SitefinityWebApp.Common.NewCommon;

namespace SitefinityWebApp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "Easyquickefficient", Title = "Easyquickefficient", SectionName = "MVC")]
    public class EasyquickefficientController : Controller
    {
        // GET: Easyquickefficient
        public ActionResult Index()
        {
            List<BlogThumbnail> data = new List<BlogThumbnail>();
            string reqs = "https://uat.axisbank.com/api/default/blogposts?$expand=*&$Select=*";
            NewCommon.PublishCategories();
            //NewCommon.PublishSubCategories();
            //NewCommon.NewPublishBlogpost(reqs);
            return View();
        }
    }
}