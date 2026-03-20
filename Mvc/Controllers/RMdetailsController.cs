using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "RmUpload", Title = "RmUpload", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class RMdetailsController : Controller
    {

        // GET: RMdetails
        public ActionResult Index()
        {
            return View();
        }
    }
}