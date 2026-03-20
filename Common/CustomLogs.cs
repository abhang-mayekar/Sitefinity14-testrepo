using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Web;

namespace AxisBank_Revamp.Common
{
    /// <summary>
    /// Provides custom logging functionality for the application.
    /// </summary>
    public static class CustomLogs
    {
        public static void WriteFullLog(string log)
        {
            try
            {
                // string strPath = Convert.ToString(ConfigurationManager.AppSettings["loglocation"]);
                string strPath = AppSettings.LogPath;
                if (!Directory.Exists(HttpContext.Current.Server.MapPath(strPath)))
                {
                    Directory.CreateDirectory(HttpContext.Current.Server.MapPath(strPath));
                }
                strPath = strPath + "/Logs_" + DateTime.Now.ToString("yyyy_MM");
                if (!Directory.Exists(HttpContext.Current.Server.MapPath(strPath)))
                {
                    Directory.CreateDirectory(HttpContext.Current.Server.MapPath(strPath));
                }
                strPath = strPath + "/LOG_" + DateTime.Now.ToString("yyyy_MM_dd") + ".txt";

                File.AppendAllText(HttpContext.Current.Server.MapPath(strPath), log);
            }
            catch (Exception exWriteLog)
            {

            }
        }

    }
}