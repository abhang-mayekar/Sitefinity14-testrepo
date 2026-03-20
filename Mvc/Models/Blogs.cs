using AxisBank_Revamp.Common;
using DocumentFormat.OpenXml.Wordprocessing;
using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Web;
using System.Web.Script.Serialization;

namespace AxisBank_Revamp.Mvc.Models
{
    public class Blogs
    {

        #region videos

        //Get All BlogVideos
        public static List<dynamic> GetAllBlogVideos(int from, int perPage)
        {
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + "/api/default/blogvideos?$select=*&$expand=*&$orderby=PublicationDate %20Desc" + "&$skip=" + from + "&$top=" + perPage;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }

        public static List<dynamic> GetAllBlogVideosWithoutPagination()
        {
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + "/api/default/blogvideos?$select=*&$expand=*&$orderby=PublicationDate %20Desc&$filter=LearningHub eq true";
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }

        //Get Count of All BlogVideos
        public static int GetAllBlogVideosCount()
        {
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + "/api/default/blogvideos?$select=*&$expand=*&$orderby=PublicationDate %20Desc";
            JObject json = JObject.Parse(GetHttpResponseBlog(Category));
            JArray dataArray = (JArray)json.GetValue("value");
            return dataArray.Count;
        }

        //Get Category wise BlogVideos
        public static List<dynamic> GetCategoryBlogVideos(string CategoryID, int from, int perPage)
        {
            var apiData = "/api/default/blogvideos?$select=*&$expand=*&$orderby=PublicationDate %20Desc&$filter=(Category/any(x:x eq " + CategoryID + "))" + "&$skip=" + from + "&$top=" + perPage;
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }
        public static List<dynamic> GetCategoryBlogVideosWithoutPagination(string CategoryID)
        {
            var apiData = "/api/default/blogvideos?$select=*&$expand=*&$orderby=PublicationDate %20Desc&$filter=(Category/any(x:x eq " + CategoryID + ") and LearningHub eq true)";
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }
        //Get Count of Category wise BlogVideos
        public static int GetCategoryBlogVideosCount(string CategoryID)
        {
            var apiData = "/api/default/blogvideos?$select=*&$expand=*&$orderby=PublicationDate %20Desc&$filter=(Category/any(x:x eq " + CategoryID + "))";
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            JObject json = JObject.Parse(GetHttpResponseBlog(Category));
            JArray dataArray = (JArray)json.GetValue("value");
            return dataArray.Count;
        }
        #endregion videos

        #region quiz

        //Get All Quiz
        public static List<dynamic> GetAllQuiz(int from, int perPage)
        {
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + "/api/default/quizdetails?$select=*&$expand=*&$orderby=PublicationDate %20Desc" + "&$skip=" + from + "&$top=" + perPage;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }

        public static List<dynamic> GetAllQuizWithoutPagination()
        {
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + "/api/default/quizdetails?$select=*&$expand=*&$orderby=PublicationDate %20Desc&$filter=LearningHub eq true";
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }

        //Get Count of All Quiz
        public static int GetAllQuizCount()
        {
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + "/api/default/quizdetails?$select=*&$expand=*&$orderby=PublicationDate %20Desc";
            JObject json = JObject.Parse(GetHttpResponseBlog(Category));
            JArray dataArray = (JArray)json.GetValue("value");
            return dataArray.Count;
        }

        //Get Category wise Quiz
        public static List<dynamic> GetCategoryQuiz(string CategoryID, int from, int perPage)
        {
            var apiData = "/api/default/quizdetails?$select=*&$expand=*&$orderby=PublicationDate %20Desc&$filter=(Category/any(x:x eq " + CategoryID + "))" + "&$skip=" + from + "&$top=" + perPage;
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }
        public static List<dynamic> GetCategoryQuizWithoutPagination(string CategoryID)
        {
            var apiData = "/api/default/quizdetails?$select=*&$expand=*&$orderby=PublicationDate %20Desc&$filter=(Category/any(x:x eq " + CategoryID + ") and LearningHub eq true)";
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }
        public static int GetCategoryQuizCount(string CategoryID)
        {
            var apiData = "/api/default/quizdetails?$select=*&$expand=*&$orderby=PublicationDate %20Desc&$filter=(Category/any(x:x eq " + CategoryID + "))";
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            JObject json = JObject.Parse(GetHttpResponseBlog(Category));
            JArray dataArray = (JArray)json.GetValue("value");
            return dataArray.Count;
        }

        #endregion

        #region blogpost

        //Get All blogpost
        public static List<dynamic> GetAllBlogPosts(int from, int perPage)
        {
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + "/api/default/axisblogposts?$select=*&$expand=*&$orderby=PublicationDate %20Desc" + "&$skip=" + from + "&$top=" + perPage;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }
        public static List<dynamic> GetAllBlogPostsWithoutPagination()
        {
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + "/api/default/axisblogposts?$select=*&$expand=*&$orderby=BlogDate %20Desc&$filter=LearningHub eq true";
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }

        //Get Count of All blogpost
        public static int GetAllBlogPostsCount()
        {
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + "/api/default/axisblogposts?$select=*&$expand=*&$orderby=PublicationDate %20Desc";
            JObject json = JObject.Parse(GetHttpResponseBlog(Category));
            JArray dataArray = (JArray)json.GetValue("value");
            return dataArray.Count;
        }

        //Get Category wise blogpost
        public static List<dynamic> GetCategoryBlogPosts(string CategoryID, int from, int perPage)
        {
            var apiData = "/api/default/axisblogposts?$select=*&$expand=*&$orderby=BlogDate %20Desc&$filter=(Category/any(x:x eq " + CategoryID + "))" + "&$skip=" + from + "&$top=" + perPage;
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }
        public static List<dynamic> GetCategoryBlogPostsWithoutPagination(string CategoryID)
        {
            var apiData = "/api/default/axisblogposts?$select=*&$expand=*&$orderby=PublicationDate%20Desc&$filter=(Category/any(x:x eq " + CategoryID + ") and LearningHub eq true)";

            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
                nextUrl = nextLink != null ? nextLink.ToString() : null;
            }

            return allResults;
        }
        public static int GetCategoryBlogPostsCount(string CategoryID)
        {
            var apiData = "/api/default/axisblogposts?$select=*&$expand=*&$orderby=PublicationDate %20Desc&$filter=(Category/any(x:x eq " + CategoryID + "))";
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            JObject json = JObject.Parse(GetHttpResponseBlog(Category));
            JArray dataArray = (JArray)json.GetValue("value");
            return dataArray.Count;
        }

        #endregion

        //Get All Categories
        public static List<dynamic> GetCategories()
        {
            var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + "/api/default/hierarchy-taxa?$select=*&$expand=*";
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = Category;

            while (!string.IsNullOrEmpty(nextUrl))
            {
                JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
                var data = json.GetValue("value").ToString();
                var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                allResults.AddRange(deserializedResult);

                // Get the next page link if it exists
                var nextLink = json["@odata.nextLink"];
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

                System.IO.File.AppendAllText(AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\" + "log.txt", Convert.ToString(ex + "\tGetHttpResponseBlog"));
                return null;
            }
        }

    }

}