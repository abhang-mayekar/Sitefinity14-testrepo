using System;
using System.Collections.Generic;
using System.Linq;
using System.Numerics;
using System.Web;
using System.Web.Mvc;

namespace AxisBank_Revamp.Mvc.Controllers
{
    public class AjaxCallController : Controller
    {
       // [routz]
        // GET: AjaxCall
        public ActionResult Index()
        {
            return View();
        }

        public int InsertViewCount()
        {
            BigInteger count;
            return 0;
        }
    }
}