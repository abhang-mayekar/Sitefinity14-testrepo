using AxisBank_Revamp.Common;
using DocumentFormat.OpenXml.Drawing.Charts;
using DocumentFormat.OpenXml.Wordprocessing;
using Newtonsoft.Json;

//using Idealake;
using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;
using System.Net;
using System.Text.RegularExpressions;
using System.Web;
using System.Web.Hosting;
using System.Web.Script.Serialization;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Modules.Blogs;
using Telerik.Sitefinity.RelatedData;
using Telerik.Sitefinity.Workflow;
using Telerik.Web.Design;
using Telerik.Web.UI.Widgets;
using Telerik.Windows.Documents.Model.Drawing.Charts;
//using static SitefinityAPI.BlogPost;

namespace SitefinityAPI

{
    public class Corporate
    {
        public static List<dynamic> GetCategoryCards(string CategoryID)
        {
            string filePath = HostingEnvironment.MapPath("~/App_Data/API.json");
            if (!File.Exists(filePath))
                throw new FileNotFoundException("API configuration file not found at: " + filePath);

            string json = File.ReadAllText(filePath);
            var routes = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);

            string CSContentHubs = routes.ContainsKey("CSContentHubs") ? routes["CSContentHubs"] : "";

            var apiData = CSContentHubs + "&$filter=(corporatesalarycategories/any(x:x eq " + CategoryID + "))";
            var Category = AppSettings.Domain + apiData;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject jsonData = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = jsonData.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = jsonData["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }
        public static List<dynamic> GetCategories()
        {
            string filePath = HostingEnvironment.MapPath("~/App_Data/API.json");
            if (!File.Exists(filePath))
                throw new FileNotFoundException("API configuration file not found at: " + filePath);

            string json = File.ReadAllText(filePath);
            var routes = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);

            string CategoryAPI = routes.ContainsKey("CategoryAPI") ? routes["CategoryAPI"] : "";
            var Category = AppSettings.Domain + CategoryAPI;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject jsonData = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = jsonData.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = jsonData["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }
        public static string GetHttpResponseBlog(string requestUrl)
        {
            try
            {
                HttpWebRequest request = (HttpWebRequest)WebRequest.Create(requestUrl);
                request.ContentType = "application/json";
                request.Method = "GET";

                string html = string.Empty;
                WebResponse response = request.GetResponse();
                using (Stream stream = response.GetResponseStream())
                using (StreamReader reader = new StreamReader(stream))
                {
                    html = reader.ReadToEnd();
                }


                return html;
            }
            catch (Exception ex)
            {

                System.IO.File.AppendAllText(AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\" + "log.txt", Convert.ToString(ex + "\tGetHttpResponseBlog     "+"   "+ requestUrl));
                return null;
            }
        }

        public static List<dynamic> GetQuizData(string categoryID)
        {
            try
            {
                string filePath = HostingEnvironment.MapPath("~/App_Data/API.json");
                if (!File.Exists(filePath))
                    throw new FileNotFoundException("API configuration file not found at: " + filePath);

                string json = File.ReadAllText(filePath);
                var routes = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);

                string CSQuizDetails = routes.ContainsKey("CSQuizDetails") ? routes["CSQuizDetails"] : "";
                var req = AppSettings.Domain;
                //                var categoryId = "b31799bb-db71-4f68-92ad-80ea319d9566";
                var apiUrl = CSQuizDetails + $"&$filter=(corporatesalarycategories/any(x:x eq " + categoryID + "))";

                var quizrequest = req + apiUrl;

                JObject jsonData = JObject.Parse(GetHttpResponseBlog(quizrequest));

                var data = jsonData.GetValue("value").ToString();
                var serializer = new JavaScriptSerializer();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);

                return deserializedResult;
            }
            catch (Exception ex)
            {
                System.IO.File.AppendAllText(AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\" + "log.txt", Convert.ToString(ex + "\tGetQuizData"));
                return null;
            }
        }
    }
}