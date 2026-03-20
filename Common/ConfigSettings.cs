using AngleSharp.Text;

using System;
using System.Collections.Generic;
using System.Web;
using System.Web.Caching;
using System.Web.Hosting;
using System.Xml;

namespace SitefinityWebApp.Common
{
    public class ConfigSettings
    {
        
        public static bool? MinifyScripts => Get("MinifyScripts").ToBoolean();
        public static bool? MinifyStyles => Get("MinifyStyles").ToBoolean();

        


        #region PrivateMethods
        private static string Get(string key)
        {
            //var key = GetPropertyName();
            var current = HttpContext.Current;
            Dictionary<string, string> appSettings;
            string path = HostingEnvironment.MapPath("/App_Data/AppSettings.xml");

            if (current != null)
            {
                if (current.Cache["AppSettings"] == null)
                {
                    appSettings = GetAppSettingsFromFile(path);
                    current.Cache.Insert("AppSettings", appSettings, new CacheDependency(path));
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
                    catch (Exception)
                    {
                    }
                }
            }
            return appSettings;
        }

        #endregion
    }
}
