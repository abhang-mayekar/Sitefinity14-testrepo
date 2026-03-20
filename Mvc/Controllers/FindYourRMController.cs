using AxisBank_Revamp.Common;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Dynamic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Mvc;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "FindYourRM", Title = "FindYourRM", SectionName = "FindYourRM")]
    [CustomErrorHandler]
    public class FindYourRMController : Controller
    {
        public string labelCode { get; set; }
        // GET: FindYourRM
        public ActionResult Index()
        {
            RmContactDetailsController rmContactDetails = new RmContactDetailsController();
            ViewBag.CityList = rmContactDetails.GetCityForRM(labelCode);
            ViewBag.LabelCode = labelCode;
            // Controller method where you set the value
            //Session["LabelCode"] = labelCode;
            //TempData["LabelCode"] = labelCode;
            return View();
        }


    }
}