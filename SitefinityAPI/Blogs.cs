using AxisBank_Revamp.Common;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Runtime.Caching;
using System.Web;
using System.Web.Hosting;
using System.Web.Script.Serialization;

namespace AxisBank_Revamp.SitefinityAPI
{
    public class Blogs
    {
        private static readonly HttpClientHandler _httpHandler = new HttpClientHandler
        {
            AutomaticDecompression = System.Net.DecompressionMethods.GZip | System.Net.DecompressionMethods.Deflate,
            AllowAutoRedirect = true,
            UseCookies = false
        };
        private static readonly HttpClient _httpClient = new HttpClient(_httpHandler)
        {
            Timeout = TimeSpan.FromSeconds(Convert.ToDouble(AppSettings.httpclientTimeInterval))
        };
        public static class ApiRoutes
        {
            public static string BlogVideoAPI;
            public static string QuizAPI;
            public static string BlogPostAPI;
            public static string CategoryAPI;
            public static string BlogVideoAPICount;
            public static string QuizAPICount;
            public static string BlogPostAPICount;
            public static string CategoryAPICount;



            public static void LoadRoutes()
            {
                string filePath = HostingEnvironment.MapPath("~/App_Data/API.json");
                if (!File.Exists(filePath))
                    throw new FileNotFoundException("API configuration file not found at: " + filePath);

                string json = File.ReadAllText(filePath);
                var routes = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);

                BlogVideoAPI = routes.ContainsKey("BlogVideoAPI") ? routes["BlogVideoAPI"] : "";
                QuizAPI = routes.ContainsKey("QuizAPI") ? routes["QuizAPI"] : "";
                BlogPostAPI = routes.ContainsKey("BlogPostAPI") ? routes["BlogPostAPI"] : "";
                CategoryAPI = routes.ContainsKey("CategoryAPI") ? routes["CategoryAPI"] : "";
                BlogVideoAPICount = routes.ContainsKey("BlogVideoAPICount") ? routes["BlogVideoAPICount"] : "";
                QuizAPICount = routes.ContainsKey("QuizAPICount") ? routes["QuizAPICount"] : "";
                BlogPostAPICount = routes.ContainsKey("BlogPostAPICount") ? routes["BlogPostAPICount"] : "";
            }
        }


        #region videos

        //Get All BlogVideos
        public static List<dynamic> GetAllBlogVideos(int from, int perPage)
        {
            ApiRoutes.LoadRoutes();
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + ApiRoutes.BlogVideoAPI + "&$skip=" + from + "&$top=" + perPage;
            var Category = AppSettings.Domain + ApiRoutes.BlogVideoAPI + "&$skip=" + from + "&$top=" + perPage;
            return GetAPIData(Category);
        }

        // Get All BlogVideo Without Pagination
        public static List<dynamic> GetAllBlogVideosWithoutPagination()
        {
            ApiRoutes.LoadRoutes();
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + ApiRoutes.BlogVideoAPI + "&$filter=LearningHub eq true";
            var Category = AppSettings.Domain + ApiRoutes.BlogVideoAPI + "&$filter=LearningHub eq true";
            return GetAPIData(Category);
        }

        //Get All BlogVideos Count
        public static string GetAllBlogVideosCount()
        {
            ApiRoutes.LoadRoutes();
            //var count = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + ApiRoutes.BlogVideoAPICount;
            var count = AppSettings.Domain + ApiRoutes.BlogVideoAPICount;
            int BlogVideoCount = int.Parse(GetHttpResponseBlog(count));

            count = Convert.ToString(BlogVideoCount);
            return count;
        }

        //Get Category wise BlogVideos
        public static List<dynamic> GetCategoryBlogVideos(string CategoryID, int from, int perPage)
        {
            if (string.IsNullOrEmpty(CategoryID))
            {
                return new List<dynamic>();
            }
            ApiRoutes.LoadRoutes();
            var apiData = ApiRoutes.BlogVideoAPI + "&$filter=(Category/any(x:x eq " + CategoryID + "))" + "&$skip=" + from + "&$top=" + perPage;
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var Category = AppSettings.Domain + apiData;
            return GetAPIData(Category);
        }

        // Get Category wise BlogVideos Without Pagination
        public static List<dynamic> GetCategoryBlogVideosWithoutPagination(string CategoryID)
        {
            if (string.IsNullOrEmpty(CategoryID))
            {
                return new List<dynamic>();
            }
            ApiRoutes.LoadRoutes();
            var apiData = ApiRoutes.BlogVideoAPI + "&$filter=(Category/any(x:x eq " + CategoryID + ") and LearningHub eq true)";
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var Category = AppSettings.Domain + apiData;
            return GetAPIData(Category);
        }
        //Get Count of Category wise BlogVideos
        public static string GetCategoryBlogVideosCount(string CategoryID)
        {
            if (string.IsNullOrEmpty(CategoryID))
            {
                return "0";
            }
            ApiRoutes.LoadRoutes();
            var apiData = ApiRoutes.BlogVideoAPICount + "?&$filter=(Category/any(x:x eq " + CategoryID + "))";
            //var count = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var count = AppSettings.Domain + apiData;
            int CategoryBlogVideosCount = int.Parse(GetHttpResponseBlog(count));

            count = Convert.ToString(CategoryBlogVideosCount);
            return count;
        }
        #endregion videos

        #region quiz

        //Get All Quiz
        public static List<dynamic> GetAllQuiz(int from, int perPage)
        {
            ApiRoutes.LoadRoutes();
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + ApiRoutes.QuizAPI + "&$skip=" + from + "&$top=" + perPage;
            var Category = AppSettings.Domain + ApiRoutes.QuizAPI + "&$skip=" + from + "&$top=" + perPage;
            return GetAPIData(Category);
        }

        // Get All Quiz Without Pagination
        public static List<dynamic> GetAllQuizWithoutPagination()
        {
            ApiRoutes.LoadRoutes();
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + ApiRoutes.QuizAPI + "&$filter=LearningHub eq true";
            var Category = AppSettings.Domain + ApiRoutes.QuizAPI + "&$filter=LearningHub eq true";
            return GetAPIData(Category);
        }

        //Get Count of All Quiz
        public static string GetAllQuizCount()
        {
            ApiRoutes.LoadRoutes();
            //var count = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + ApiRoutes.QuizAPICount;
            var count = AppSettings.Domain + ApiRoutes.QuizAPICount;
            int AllQuizCount = int.Parse(GetHttpResponseBlog(count));

            count = Convert.ToString(AllQuizCount);
            return count;
        }

        //Get Category wise Quiz
        public static List<dynamic> GetCategoryQuiz(string CategoryID, int from, int perPage)
        {
            if (string.IsNullOrEmpty(CategoryID))
            {
                return new List<dynamic>();
            }
            ApiRoutes.LoadRoutes();
            var apiData = ApiRoutes.QuizAPI + "&$filter=(Category/any(x:x eq " + CategoryID + "))" + "&$skip=" + from + "&$top=" + perPage;
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var Category = AppSettings.Domain + apiData;
            return GetAPIData(Category);
        }

        // Get Category wise Quiz Without Pagination
        public static List<dynamic> GetCategoryQuizWithoutPagination(string CategoryID)
        {
            if (string.IsNullOrEmpty(CategoryID))
            {
                return new List<dynamic>();
            }
            ApiRoutes.LoadRoutes();
            var apiData = ApiRoutes.QuizAPI + "&$filter=(Category/any(x:x eq " + CategoryID + ") and LearningHub eq true)";
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var Category = AppSettings.Domain + apiData;
            return GetAPIData(Category);
        }

        // Get Category wise Quiz Count
        public static string GetCategoryQuizCount(string CategoryID)
        {
            if (string.IsNullOrEmpty(CategoryID))
            {
                return "0";
            }
            ApiRoutes.LoadRoutes();
            var apiData = ApiRoutes.QuizAPICount + "?&$filter=(Category/any(x:x eq " + CategoryID + "))";
            //var count = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var count = AppSettings.Domain + apiData;
            int CategoryQuizCount = int.Parse(GetHttpResponseBlog(count));

            count = Convert.ToString(CategoryQuizCount);
            return count;
        }

        #endregion

        #region blogpost

        //Get All blogpost
        public static List<dynamic> GetAllBlogPosts(int from, int perPage)
        {
            ApiRoutes.LoadRoutes();
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + ApiRoutes.BlogPostAPI + "&$skip=" + from + "&$top=" + perPage;
            var Category = AppSettings.Domain + ApiRoutes.BlogPostAPI + "&$skip=" + from + "&$top=" + perPage;
            return GetAPIData(Category);
        }

        // Get All BlogPosts Without Pagination
        public static List<dynamic> GetAllBlogPostsWithoutPagination()
        {
            ApiRoutes.LoadRoutes();
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + ApiRoutes.BlogPostAPI + "&$filter=LearningHub eq true";
            var Category = AppSettings.Domain + ApiRoutes.BlogPostAPI + "&$filter=LearningHub eq true";
            return GetAPIData(Category);
        }

        //Get Count of All blogpost
        public static string GetAllBlogPostsCount()
        {
            ApiRoutes.LoadRoutes();
            //var count = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + ApiRoutes.BlogPostAPICount;
            var count = AppSettings.Domain + ApiRoutes.BlogPostAPICount;
            int AllBlogPostsCount = int.Parse(GetHttpResponseBlog(count));

            count = Convert.ToString(AllBlogPostsCount);
            return count;
        }

        //Get Category wise blogpost
        public static List<dynamic> GetCategoryBlogPosts(string CategoryID, int from, int perPage)
        {
            if (string.IsNullOrEmpty(CategoryID))
            {
                return new List<dynamic>();
            }
            ApiRoutes.LoadRoutes();
            var apiData = ApiRoutes.BlogPostAPI + "&$filter=(Category/any(x:x eq " + CategoryID + "))" + "&$skip=" + from + "&$top=" + perPage;
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var Category = AppSettings.Domain + apiData;
            return GetAPIData(Category);
        }

        // Get Category wise BlogPosts Without Pagination
        public static List<dynamic> GetCategoryBlogPostsWithoutPagination(string CategoryID)
        {
            if (string.IsNullOrEmpty(CategoryID))
            {
                return new List<dynamic>();
            }
            ApiRoutes.LoadRoutes();
            var apiData = ApiRoutes.BlogPostAPI + "&$filter=(Category/any(x:x eq " + CategoryID + ") and LearningHub eq true)";
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var Category = AppSettings.Domain + apiData;
            return GetAPIData(Category);
        }

        // Get Category wise BlogPosts Count
        public static string GetCategoryBlogPostsCount(string CategoryID)
        {
            if (string.IsNullOrEmpty(CategoryID))
            {
                return "0";
            }
            ApiRoutes.LoadRoutes();
            var apiData = ApiRoutes.BlogPostAPICount + "?&$filter=(Category/any(x:x eq " + CategoryID + "))";
            //var count = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + apiData;
            var count = AppSettings.Domain + apiData;
            int CategoryBlogPostsCount = int.Parse(GetHttpResponseBlog(count));

            count = Convert.ToString(CategoryBlogPostsCount);
            return count;
        }
        #endregion

        //Get All Categories
        public static List<dynamic> GetCategories()
        {
            ApiRoutes.LoadRoutes();
            //var Category = HttpContext.Current.Request.Url.Scheme + "://" + HttpContext.Current.Request.Url.Authority + ApiRoutes.CategoryAPI;
            var Category = AppSettings.Domain + ApiRoutes.CategoryAPI;
            return GetAPIData(Category);
        }

        // Get HTTP Response for Blog
        public static string GetHttpResponseBlog(string requestUrl)
        {

            try
            {
                var httpClientFactory = new CustomHttpClientFactory();
                var client = httpClientFactory.CreateClient();
                using (var response = client.GetAsync(requestUrl).GetAwaiter().GetResult())
                {
                    response.EnsureSuccessStatusCode();
                    string content = response.Content.ReadAsStringAsync().GetAwaiter().GetResult();
                    return content;
                }
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetHttpResponseBlog");
                return null;
            }
        }

        // Get API Data
        //public static List<dynamic> GetAPIData(string url)
        //{
        //    var allResults = new List<dynamic>();
        //    var serializer = new JavaScriptSerializer();
        //    string nextUrl = url;
        //    string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";

        //    try
        //    {
        //        while (!string.IsNullOrEmpty(nextUrl))
        //        {
        //            JObject json = JObject.Parse(GetHttpResponseBlog(nextUrl));
        //            var data = json.GetValue("value").ToString();
        //            var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
        //            allResults.AddRange(deserializedResult);

        //            var nextLink = json["@odata.nextLink"];
        //            nextUrl = nextLink != null ? nextLink.ToString() : null;
        //            nextUrl = AppSettings.Domain + new Uri(nextUrl).AbsolutePath + new Uri(nextUrl).Query;
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        CustomLogs.WriteFullLog("\t" + ex + "\tGetAPIData" + " url: " + url + " nexturl: " + nextUrl);
        //    }

        //    return allResults;
        //}

        public static List<dynamic> GetAPIData(string url)
        {
            var allResults = new List<dynamic>();
            var serializer = new JavaScriptSerializer();
            string nextUrl = url;
            string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
            var cache = MemoryCache.Default;
            string baseDomain = AppSettings.Domain.TrimEnd('/');
            string cacheKey = $"{baseDomain}/{url.TrimStart('/')}";
            double cacheMinutes = Convert.ToDouble(AppSettings.MemoryCacheTimeInterval ?? "15");

            try
            {
                // Check cache first
                if (cache.Contains(cacheKey))
                {
                    return cache.Get(cacheKey) as List<dynamic>;
                }

                // Otherwise, fetch from API
                while (!string.IsNullOrEmpty(nextUrl))
                {
                    string jsonResponse = GetHttpResponseBlog(nextUrl);
                    JObject json = JObject.Parse(jsonResponse);

                    var data = json.GetValue("value").ToString();
                    var deserializedResult = serializer.Deserialize<List<dynamic>>(data);
                    allResults.AddRange(deserializedResult);

                    var nextLink = json["@odata.nextLink"] ?? null;
                    if (nextLink != null)
                    {
                        // Build next URL relative to domain
                        var newUri = new Uri(nextLink.ToString());
                        nextUrl = baseDomain + newUri.AbsolutePath + newUri.Query;
                    }
                    else
                    {
                        nextUrl = null;
                    }
                }

                // Store combined result in memory cache
                cache.Set(cacheKey, allResults, DateTimeOffset.Now.AddMinutes(cacheMinutes));
            }
            catch (Exception ex)
            {
                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
                File.AppendAllText(path + "log.txt", logMessage);
            }

            return allResults;
        }



    }

}