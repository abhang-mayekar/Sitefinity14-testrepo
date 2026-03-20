using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "CBDCMarchantUpload", Title = "CBDCMarchantUpload", SectionName = "CBDCMarchantUpload")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class CBDCMarchantUploadController : Controller
    {
        // GET: CBDCMarchantUpload
        public ActionResult Index()
        {
            return View();
        }
    }
}