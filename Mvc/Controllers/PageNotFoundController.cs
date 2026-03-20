using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "PageNotFound-404", Title = "PageNotFound-404", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class PageNotFoundController : Controller
    {
        // GET: NotFound
        [HandleHttpStatusCodeAttribute(StatusCode = 404, Status = "404 Not found")]
        public ActionResult Index()
        {
            return View();
        }
    }
}