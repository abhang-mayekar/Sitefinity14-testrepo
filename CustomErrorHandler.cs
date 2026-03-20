using AxisBank_Revamp.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace AxisBank_Revamp.Mvc.Controllers
{
    public class CustomErrorHandler: HandleErrorAttribute
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public override void OnException(ExceptionContext filterContext)
        {
            Log(filterContext.Exception);

            base.OnException(filterContext);
        }

        private void Log(Exception ex)
        {
            string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";

            CustomLogs.WriteFullLog(ex + "Errormessage" + ex.StackTrace);

        }
    }
}