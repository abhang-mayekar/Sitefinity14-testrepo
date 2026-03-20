using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Frontend.Mvc.Helpers;
using Telerik.Sitefinity.Services;
using System.IO;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [Telerik.Sitefinity.Mvc.ControllerToolboxItem(Name = "Error 404", Title = "Error 404", SectionName = "MVC")]
   // [CustomErrorHandler]
    public class Error404Controller : Controller
    {
        [HandleHttpStatusCodeAttribute(StatusCode = 404, Status = "404 Not found")]
        public ActionResult Index()
        {
            string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";

            try
            {
                StringBuilder sb = new StringBuilder();
                string logMessage = $"{DateTime.Now}: {"hi"}\n{"testing"}\n\n";

               // sb.Append("hi" + "Errormessage" + ex.StackTrace);

                //System.IO.File.AppendAllText(path + "log.txt", sb.ToString());
                System.IO.File.AppendAllText(path + "log.txt", logMessage);

                //File.AppendAllText(@"D:/IIS_Website/who.idealake.com/ErrorLog/" + "log.txt", sb.ToString());
                sb.Clear();
            }
            catch (Exception ex)
            {
                StringBuilder sb = new StringBuilder();
                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";

                sb.Append(ex.Message + "Errormessage" + ex.StackTrace);

                //System.IO.File.AppendAllText(path + "log.txt", sb.ToString());
                System.IO.File.AppendAllText(path + "log.txt", logMessage);

                //File.AppendAllText(@"D:/IIS_Website/who.idealake.com/ErrorLog/" + "log.txt", sb.ToString());
                sb.Clear();
            }
           
            return View();
        }
        //// GET: Error
        //public ActionResult Index()
        //{
        //    //if (!SystemManager.IsDesignMode)
        //    //{
        //    //    Response.Status = "404 Not Found";
        //    //    Response.StatusCode = 404;
        //    //    Response.StatusDescription = "Not Found!";
        //    //}

        //    //return View();


    }
}

