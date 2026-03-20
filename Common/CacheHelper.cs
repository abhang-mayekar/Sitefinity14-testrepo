
using SitefinityWebApp.Common;
using System;
using System.Collections.Generic;
using System.Net;
using System.Web;
using System.Web.Caching;
using System.Web.Hosting;
using System.Xml;

namespace AxisBank_Revamp.Common
{
    public static class CacheHelper
    {
        public static void AddShortCache(this Cache c, string key, object value)
        {
            c.Insert(key, value, null, DateTime.Now.AddMinutes(2), new TimeSpan());
        }
        public static void AddMediumCache(this Cache c, string key, object value)
        {
            c.Insert(key, value, null, DateTime.Now.AddMinutes(10), new TimeSpan());
        }
        public static void AddLongCache(this Cache c, string key, object value)
        {
            c.Insert(key, value, null, DateTime.Now.AddMinutes(60), new TimeSpan());
        }
        public static void AddPermanantCache(this Cache c, string key, object value)
        {
            c.Insert(key, value, null);
        }
        //public static void AddStateCityBranchCache(this Cache c, string key, object value)
        //{
        //    var types = new string[] { BranchManager.StateType, BranchManager.CityType, BranchManager.BranchType };
        //    c.Insert(key, value, new DynamicContentCacheDependency(types), DateTime.Now.AddMinutes(20), new TimeSpan(), CacheItemPriority.Default, OnItemRemoved);
        //}
        //public static void AddMediaYearDocumentCache(this Cache c, string key, object value)
        //{
        //    var types = new string[] { MediaYearDocument.MediaType, MediaYearDocument.YearType, MediaYearDocument.DocumentType };
        //    c.Insert(key, value, new DynamicContentCacheDependency(types), DateTime.Now.AddMinutes(20), new TimeSpan(), CacheItemPriority.Default, OnItemRemoved);
        //}
        //public static void AddInvestorYearDocumentCache(this Cache c, string key, object value)
        //{
        //    var types = new string[] { InvestorYearDocument.InvestorType, InvestorYearDocument.YearType, InvestorYearDocument.DocumentType };
        //    c.Insert(key, value, new DynamicContentCacheDependency(types), DateTime.Now.AddMinutes(20), new TimeSpan(), CacheItemPriority.Default, OnItemRemoved);
        //}
        private static void OnItemRemoved(string key, object value, CacheItemRemovedReason reason)
        {
            if (reason != CacheItemRemovedReason.Expired)
            {
                //var d = new RemoveFromAllServersAsync(RemoveFromAllServers);
                //d.BeginInvoke(key, HttpContext.Current, null, null);
            }
        }
        public static void AddFileDependentCache(this Cache c, string key, object value, string filePath)
        {
            c.Insert(key, value, new CacheDependency(filePath));
        }
        public static void AddFileDependentCache(this Cache c, string key, object value, string filePath, CacheItemRemovedCallback onRemoved)
        {
            c.Insert(key, value, new CacheDependency(filePath), new DateTime(2100, 2, 2), new TimeSpan(), CacheItemPriority.Default, onRemoved);
        }
        public static bool Exists(this Cache c, string key)
        {
            return c[key] != null;
        }
        private static WebRequest _request;
        public static void CheckAndRemove(this Cache c, string key)
        {
            if (c[key] != null)
            {
                c.Remove(key);
            }
           // RemoveFromAllServers(key);
        }



        //public delegate void RemoveFromAllServersAsync(string key, HttpContext current);
        //public static void RemoveFromAllServers(string key, HttpContext current = null)
        //{
        //    if (current == null && HttpContext.Current != null)
        //        current = HttpContext.Current;
        //    foreach (string server in GetServers(current))
        //    {
        //        try
        //        {
        //            _request = WebRequest.Create(server + "/Cache/Clear");
        //            var parms = new WebRequestParm[] {
        //                new WebRequestParm() { Key="key",Value=key },
        //                new WebRequestParm() { Key="CachePassword",Value=AppSettings.CachePassword }
        //            };
        //            _request.AddParameters(parms);
        //            var response = _request.GetResponseAsync();
        //            //WebRequestHelper.GetHttpResponse(server + "/CacheService.asmx/Clear", "POST", parms);
        //        }
        //        catch (Exception)
        //        {
        //            //Loging.WriteLog(SectionName, "RemoveFromAllServers", $"key={key}", ex);
        //        }
        //    }
        //}
    }
}