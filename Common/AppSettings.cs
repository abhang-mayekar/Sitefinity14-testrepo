using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Web;
using System.Web.Hosting;
using System.Xml;

namespace AxisBank_Revamp.Common
{
    public static class AppSettings
    {
        #region IPRU
        public static string CachePassword => Get("CachePassword");
        public static string ReCaptchaSrcretKey => Get("ReCaptchaSrcretKey");
        public static bool? MinifyScripts => Get("MinifyScripts").ToBoolean();
        public static bool? MinifyStyles => Get("MinifyStyles").ToBoolean();
        public static bool? WriteLogsAsync => Get("WriteLogsAsync").ToBoolean();
        public static string InvestorMailingList => Get("InvestorMailingList");
        public static string ReCaptchaSiteKey => Get("ReCaptchaSiteKey");
        public static string ReCaptchaSecretKey => Get("ReCaptchaSecretKey");
        public static string OTPSMSTemplate => Get("OTPSMSTemplate");
        public static string SMSUrl => Get("SMSUrl");
        public static string CacheWarmupUrl => Get("CacheWarmupUrl");
        public static string GoogleMAP_APIPassword => Get("GoogleMAP_APIPassword");
        public static string ServiceFactsheet => Get("ServiceFactsheet");

        public static string FdInterestRatesUrl => Get("FDInterestRatesUrL");

        public static string AesKeyUrl => Get("AesKeyurlData");
        public static string Domain => Get("Domain");
        public static string DBConnectionString => Get("DBConnectionString");
        public static string keyVaultName => Get("keyVaultName");
        public static string secretName => Get("secretName");
        public static string secretNameDB => Get("secretNameDB");
        public static string SanitizerConfigPath => Get("SanitizerConfigPath");
        public static string LogPath => Get("logpath");
        public static string ScriptConfigPath => Get("ScriptConfigPath");

        public static string CorporateSalaryPage => Get("CorporateSalaryPage");
        public static string MemoryCacheTimeInterval => Get("MemoryCacheTime");

        public static string httpclientTimeInterval => Get("HttpClientTimeInterval");

        #region PrivateMethods
        private static string Get(string key)
        {
            //var key = GetPropertyName();
            var current = HttpContext.Current;
            Dictionary<string, string> appSettings=new Dictionary<string, string>();
            string path = CommonFunctions.MapPath("~/App_Data/AppSettings.xml");

            if (current != null)
            {
                if (!current.Cache.Exists("AppSettings"))
                {
                    appSettings = GetAppSettingsFromFile(path);
                    current.Cache.AddFileDependentCache("AppSettings", appSettings, path);
                }
                else
                {
                    appSettings = (Dictionary<string, string>)current.Cache["AppSettings"];
                }
            }
            else
            {
                appSettings = GetAppSettingsFromFile(path);
            }

            if (appSettings.ContainsKey(key))
            { return appSettings[key]; }
            else return null;
        }

        private static Dictionary<string, string> GetAppSettingsFromFile(string path)
        {
            var appSettings = new Dictionary<string, string>();
            using (var reader = new XmlTextReader(path))
            {

                while (reader.Read())
                {
                    try
                    {
                        if (reader.Name == "key")
                        {
                            if (!appSettings.ContainsKey(reader.GetAttribute("name")))
                                appSettings.Add(reader.GetAttribute("name"), reader.GetAttribute("value"));
                        }
                    }
                    catch (Exception ex)
                    {
                    }
                }
            }
            return appSettings;
        }

        private static string GetPropertyName()
        {
            var callStackTrace = new StackTrace();
            var propertyFrame = callStackTrace.GetFrame(2); // 1: below GetPropertyName frame
            var properyAccessorName = propertyFrame.GetMethod().Name;
            return properyAccessorName.Remove("get_").Remove("set_");
        }
        #endregion
        #endregion
    }
}