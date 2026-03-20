using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.Utilities.TypeConverters;
using Telerik.Sitefinity.Modules.Lists;
using System.Globalization;
using Telerik.Sitefinity.Versioning;
using System.Collections.ObjectModel;
using Telerik.Sitefinity.Data.Linq.Dynamic;
using Amazon.S3.Model;
using System.Net.Http;
using System.Net.Http.Headers;
using Telerik.Sitefinity.Localization;
using AxisBank_Revamp.Common;
using DocumentFormat.OpenXml.Spreadsheet;
using DocumentFormat.OpenXml.Bibliography;
using Newtonsoft.Json;
using System.Configuration;
using AxisBank_Revamp.SitefinityAPI;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "FaqLists", Title = "FaqLists", SectionName = "MVC")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class FaqListController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        // GET: FaqList
        public ActionResult Index()
        {
            FaqApi.FaqViewModel faqViewModel = new FaqApi.FaqViewModel();           
            List<FaqApi.FaqViewModel> faqList = new List<FaqApi.FaqViewModel>();
            try
            {
                faqList = FaqApi.GetFaqData();
            }
            catch (Exception ex)
            {
                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
                System.IO.File.AppendAllText(path + "log.txt", logMessage);
            }
            return View(faqList);
        }
    }
}