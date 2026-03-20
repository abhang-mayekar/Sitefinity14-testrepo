using System;
using System.Configuration;
using System.IO;
using System.Net.Http;
using System.Runtime.Caching;
using Newtonsoft.Json.Linq;

namespace AxisBank_Revamp.Common
{
    // Custom HttpClient factory interface
    public interface ICustomHttpClientFactory
    {
        HttpClient CreateClient();
    }

    // Singleton factory implementation reusing a single HttpClient instance
    public class CustomHttpClientFactory : ICustomHttpClientFactory
    {
        private static readonly HttpClient _httpClient;

        static CustomHttpClientFactory()
        {
            var handler = new HttpClientHandler
            {
                AutomaticDecompression = System.Net.DecompressionMethods.GZip | System.Net.DecompressionMethods.Deflate,
                AllowAutoRedirect = true,
                UseCookies = false
            };
            _httpClient = new HttpClient(handler)
            {
                Timeout = TimeSpan.FromSeconds(Convert.ToDouble(AppSettings.httpclientTimeInterval))
            };
            // Default headers if any global
            _httpClient.DefaultRequestHeaders.Add("Accept", "application/json");
        }

        public HttpClient CreateClient()
        {
            return _httpClient;
        }
    }

    public class SitefinityApiCommon
    {
        static string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";

        // Use a single cache instance
        private static readonly MemoryCache _cache = MemoryCache.Default;

        // Use the factory to get HttpClient instances
        private readonly ICustomHttpClientFactory _httpClientFactory;

        // Constructor to inject the custom factory
        public SitefinityApiCommon(ICustomHttpClientFactory httpClientFactory)
        {
            _httpClientFactory = httpClientFactory ?? throw new ArgumentNullException(nameof(httpClientFactory));
        }

        public string GetAllListData(string url)
        {
            string data = string.Empty;

            try
            {
                var baseDomain = AppSettings.Domain.TrimEnd('/');
                var apiRequest = $"{baseDomain}/{url.TrimStart('/')}";

                // Cache check
                if (_cache.Contains(apiRequest))
                {
                    return _cache.Get(apiRequest) as string;
                }

                var client = _httpClientFactory.CreateClient();
                // Proper disposal of HttpResponseMessage
                using (var response = client.GetAsync(apiRequest).GetAwaiter().GetResult())
                {
                    response.EnsureSuccessStatusCode();
                    var content = response.Content.ReadAsStringAsync().GetAwaiter().GetResult();

                    JObject json = JObject.Parse(content);
                    data = json["value"]?.ToString() ?? string.Empty;

                    double cacheMinutes = Convert.ToDouble(AppSettings.MemoryCacheTimeInterval ?? "15");
                    _cache.Set(apiRequest, data, DateTimeOffset.Now.AddMinutes(cacheMinutes));
                }
            }
            catch (Exception ex)
            {
                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
                File.AppendAllText(path + "log.txt", logMessage);
            }

            return data;
        }
    }
}

//using Newtonsoft.Json.Linq;


//using System;


//using System.Configuration;


//using System.IO;


//using System.Net.Http;


//using System.Runtime.Caching;

//namespace AxisBank_Revamp.Common


//{


//    public class SitefinityApiCommon


//    {


//        static string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";

//        // HttpClient should remain static for connection reuse


//        private static readonly HttpClientHandler _httpHandler = new HttpClientHandler


//        {


//            AutomaticDecompression = System.Net.DecompressionMethods.GZip | System.Net.DecompressionMethods.Deflate,


//            AllowAutoRedirect = true,


//            UseCookies = false


//        };

//        private static readonly HttpClient _httpClient = new HttpClient(_httpHandler)


//        {


//            Timeout = TimeSpan.FromSeconds(Convert.ToDouble(AppSettings.httpclientTimeInterval))


//        };

//        // ✅ Memory cache instance


//        private static readonly MemoryCache _cache = MemoryCache.Default;

//        public static string GetAllListData(string url)


//        {


//            string data = string.Empty;

//            try


//            {


//                var baseDomain = AppSettings.Domain.TrimEnd('/');


//                var apiRequest = $"{baseDomain}/{url.TrimStart('/')}";

//                // ✅ Try to get cached data first


//                if (_cache.Contains(apiRequest))


//                {


//                    return _cache.Get(apiRequest) as string;


//                }

//                // Configure headers (avoid clearing for thread-safety)


//                _httpClient.DefaultRequestHeaders.Clear();


//                _httpClient.DefaultRequestHeaders.Add("Accept", "application/json");

//                // Perform HTTP GET (synchronously)


//                var response = _httpClient.GetAsync(apiRequest).GetAwaiter().GetResult();


//                response.EnsureSuccessStatusCode();

//                var content = response.Content.ReadAsStringAsync().GetAwaiter().GetResult();

//                // Parse JSON and extract "value"


//                JObject json = JObject.Parse(content);


//                data = json["value"]?.ToString() ?? string.Empty;

//                // ✅ Cache the result for a configurable duration


//                double cacheMinutes = Convert.ToDouble(AppSettings.MemoryCacheTimeInterval ?? "15");


//                _cache.Set(apiRequest, data, DateTimeOffset.Now.AddMinutes(cacheMinutes));


//            }


//            catch (Exception ex)


//            {


//                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";


//                File.AppendAllText(path + "log.txt", logMessage);


//            }

//            return data;


//        }


//    }


//}
