using HtmlAgilityPack;
using Newtonsoft.Json;
using ServiceStack.Host;
using SitefinityWebApp.Mvc.Models;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Security;
using System.Text.RegularExpressions;
using System.Web;
using Telerik.Sitefinity;
using Telerik.Sitefinity.Data;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Lifecycle;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Modules.Libraries;
using Telerik.Sitefinity.RelatedData;
using Telerik.Sitefinity.Taxonomies;
using Telerik.Sitefinity.Taxonomies.Model;
using Telerik.Sitefinity.Utilities.TypeConverters;
using Telerik.Sitefinity.Versioning;
using System.Threading.Tasks;
using System.Net;

namespace SitefinityWebApp.Common
{
    public class NewCommon
    {
        //Created SubCategory 29/01/2024 - Part 2
        public static async Task PublishSubCategories()
        {
            string currentUrl = System.Web.HttpContext.Current.Request.Url.GetLeftPart(UriPartial.Authority);

            //string currentUrl = System.Web.HttpContext.Current.Request.Url.AbsoluteUri;
            string reqs1Path = "/api/default/axisblogs?$top=100";
            string reqs = "https://uat.axisbank.com/api/default/hierarchy-taxa?$top=100";
            //string reqs1 = "http://localhost:60876/api/default/blogsnews?$top=100";//added for Subcategory
            string reqs1 = $"{currentUrl}{reqs1Path}";
            Root newModel = new Root();
            Root newModel1 = new Root(); //added for Subcategory

            try
            {
                HttpClient client = new HttpClient();
                client.DefaultRequestHeaders.Accept.Add(
                new MediaTypeWithQualityHeaderValue("application/json"));
                HttpResponseMessage response = await client.GetAsync(reqs);
                HttpResponseMessage response1 = await client.GetAsync(reqs1);

                //HttpResponseMessage response = client.GetAsync(reqs).Result;
                //HttpResponseMessage response1 = client.GetAsync(reqs1).Result; //added for Subcategory

                if (response.IsSuccessStatusCode)
                {
                    newModel = await response.Content.ReadAsAsync<Root>();
                    newModel1 = await response1.Content.ReadAsAsync<Root>();
                    //newModel = response.Content.ReadAsAsync<Root>().Result;
                    //newModel1 = response1.Content.ReadAsAsync<Root>().Result; //added for Subcategory
                    foreach (var item in newModel.value)
                    {
                        if (item.ParentId != "00000000-0000-0000-0000-000000000000") //added for Subcategory
                        {
                            foreach (var items in newModel1.value) //added for Subcategory
                            {
                                if (items.ParentId != "00000000-0000-0000-0000-000000000000") //added for Subcategory
                                {
                                    string input = item.FullUrl; //added for Subcategory


                                    string[] parts = input.Split('/'); //added for Subcategory
                                    if ((items.UrlName).Contains(Convert.ToString(parts[1]))) //added for Subcategory
                                    {

                                        // string input = item.FullUrl; //added for Subcategory


                                        //string[] parts = input.Split('/'); //added for Subcategory
                                        //if ((items.UrlName).Contains(Convert.ToString(parts[1]))) //added for Subcategory
                                        //{
                                        var providerName = String.Empty;

                                        var transactionName = "someTransactionName";
                                        var versionManager = VersionManager.GetManager(null, transactionName);

                                        var cultureName = "en";
                                        Telerik.Sitefinity.Services.SystemManager.CurrentContext.Culture = new CultureInfo(cultureName);

                                        DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
                                        Type blogsnewsubcategoriesType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.AxisBlog.Axisblogsubcategories");
                                        //Type blogType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.NewBlog.BlogSubcategories"); //added for Subcategory
                                        DynamicContent blogsnewsubcategoriesItem = dynamicModuleManager.CreateDataItem(blogsnewsubcategoriesType);
                                        blogsnewsubcategoriesItem.SetString("Title", (Lstring)item.Title, cultureName);
                                        blogsnewsubcategoriesItem.SetString("UrlName", (Lstring)item.UrlName, cultureName);
                                        blogsnewsubcategoriesItem.SetString("URL", (Lstring)item.URL, cultureName);
                                        blogsnewsubcategoriesItem.SetValue("SystemParentId", Guid.Parse(items.Id)); //added for Subcategory
                                        ILifecycleDataItem publishedBlogsnewsubcategoriesItem = dynamicModuleManager.Lifecycle.Publish(blogsnewsubcategoriesItem);
                                        blogsnewsubcategoriesItem.SetWorkflowStatus(dynamicModuleManager.Provider.ApplicationName, "Published");
                                        versionManager.CreateVersion(blogsnewsubcategoriesItem, false);
                                        TransactionManager.CommitTransaction(transactionName);
                                        // }
                                    }
                                }
                            }

                        }
                    }
                }
                else
                {
                    Console.WriteLine("{0} ({1})", (int)response.StatusCode, response.ReasonPhrase);
                }
                client.Dispose();
            }
            catch (Exception ex)
            {
                LogError(ex);
            }
        }

        //Created Category 29/01/2024 - Part 2
        public static async Task PublishCategories()
        {
            string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
            //string baseUrl = System.Web.HttpContext.Current.Request.Url.AbsoluteUri;
            string currentUrl = System.Web.HttpContext.Current.Request.Url.GetLeftPart(UriPartial.Authority);
            //string currentUrl = System.Web.HttpContext.Current.Request.Url.ToString();
            //string currentUrl = System.Web.HttpContext.Current.Request.Url.AbsoluteUri;
            string reqs1Path = "/api/default/axisblogs?$top=100";
            string reqs = "https://axisbank.com/api/default/hierarchy-taxa?$top=100";
            string reqs1 = $"{currentUrl}{reqs1Path}";
            //string reqs1 = "http://localhost:60876/api/default/blogsnews?$top=100";
            Root newModel = new Root();
            Root newModel1 = new Root();
            ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
            using (HttpClient client = new HttpClient())
            {
                client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
                client.Timeout = TimeSpan.FromSeconds(180);
                try
                {
                    HttpResponseMessage response = await client.GetAsync(reqs);
                    response.EnsureSuccessStatusCode();
                    string logMessage2 = $"{DateTime.Now} After 1 resp";
                    System.IO.File.AppendAllText(path + "log.txt", logMessage2);
                    HttpResponseMessage response1 = await client.GetAsync(reqs1);
                    response1.EnsureSuccessStatusCode();
                    string logMessage1 = $"{DateTime.Now} After both resp";
                    System.IO.File.AppendAllText(path + "log.txt", logMessage1);
                    //HttpClient client = new HttpClient();
                    //client.DefaultRequestHeaders.Accept.Add(
                    //new MediaTypeWithQualityHeaderValue("application/json"));

                    //HttpResponseMessage response = client.GetAsync(reqs).Result;
                    //string logMessage2 = $"{DateTime.Now} After Reqs resp";
                    //System.IO.File.AppendAllText(path + "log.txt", logMessage2);
                    //HttpResponseMessage response1 = client.GetAsync(reqs1).Result;
                    //string logMessage3 = $"{DateTime.Now} After Reqs1 resp";
                    //System.IO.File.AppendAllText(path + "log.txt", logMessage3);
                    // HttpResponseMessage response = await client.GetAsync(reqs);
                    // HttpResponseMessage response1 = await client.GetAsync(reqs1);
                    if (response.IsSuccessStatusCode)
                    {
                        newModel = await response.Content.ReadAsAsync<Root>();
                        //newModel = response.Content.ReadAsAsync<Root>().Result;
                        //newModel1 = response1.Content.ReadAsAsync<Root>().Result;

                        foreach (var item in newModel.value)
                        {
                            //HttpResponseMessage response1 = client.GetAsync(reqs1).Result;
                            //newModel1 = response1.Content.ReadAsAsync<Root>().Result;
                            //if (item.ParentId == "00000000-0000-0000-0000-000000000000" && newModel1.value.Any(x => x.Title == item.Title) == false) //added for Subcategory
                            if (item.ParentId == "00000000-0000-0000-0000-000000000000") //added for Subcategory
                            {
                                var providerName = String.Empty;

                                var transactionName = "someTransactionName";
                                var versionManager = VersionManager.GetManager(null, transactionName);

                                var cultureName = "en";
                                Telerik.Sitefinity.Services.SystemManager.CurrentContext.Culture = new CultureInfo(cultureName);

                                DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
                                Type blogsnewType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.AxisBlog.Axisblog");
                                DynamicContent blogsnewItem = dynamicModuleManager.CreateDataItem(blogsnewType);
                                blogsnewItem.SetString("Title", (Lstring)item.Title, cultureName);
                                blogsnewItem.SetString("UrlName", (Lstring)item.UrlName, cultureName);
                                ILifecycleDataItem publishedBlogsnewItem = dynamicModuleManager.Lifecycle.Publish(blogsnewItem);
                                blogsnewItem.SetWorkflowStatus(dynamicModuleManager.Provider.ApplicationName, "Published");
                                versionManager.CreateVersion(blogsnewItem, false);
                                TransactionManager.CommitTransaction(transactionName);
                            }
                        }
                    }
                    else
                    {
                        Console.WriteLine("{0} ({1})", (int)response.StatusCode, response.ReasonPhrase);
                        string logMessage = $"{DateTime.Now}PublishCategories not working";
                        System.IO.File.AppendAllText(path + "log.txt", logMessage);
                    }
                    client.Dispose();
                }
                catch (Exception ex)
                {
                    string logMessage6 = $"{DateTime.Now}{ex}";
                    System.IO.File.AppendAllText(path + "log.txt", logMessage6);
                }
            }
        }

        //Created for NEW BLOG posts 29/01/2024 - Part 2
        public static void NewPublishBlogpost(string reqs)
        {
            string currentUrl = System.Web.HttpContext.Current.Request.Url.GetLeftPart(UriPartial.Authority);
            string reqs2Path = "/api/default/hierarchy-taxa?$top=100";
            string reqs3Path = "/api/default/axisblogs?$top=100";
            string reqs4Path = "/api/default/axisblogsubcategories?$top=100";
            string reqs1 = "https://uat.axisbank.com/api/default/hierarchy-taxa?$top=100";
            string reqs2 = $"{currentUrl}{reqs2Path}";
            string reqs3 = $"{currentUrl}{reqs3Path}";
            string reqs4 = $"{currentUrl}{reqs4Path}";
            Root newModel = new Root();
            Root newModels = new Root();
            Root newModels1 = new Root();
            Root newModels2 = new Root();
            Root newModels3 = new Root();
            try
            {
                HttpClient client = new HttpClient();
                client.DefaultRequestHeaders.Accept.Add(
                new MediaTypeWithQualityHeaderValue("application/json"));
                HttpResponseMessage response = client.GetAsync(reqs).Result;
                HttpResponseMessage response1 = client.GetAsync(reqs1).Result;
                HttpResponseMessage response2 = client.GetAsync(reqs2).Result;
                HttpResponseMessage response3 = client.GetAsync(reqs3).Result;
                HttpResponseMessage response4 = client.GetAsync(reqs4).Result;

                if (response.IsSuccessStatusCode)
                {
                    newModel = response.Content.ReadAsAsync<Root>().Result;
                    newModels = response1.Content.ReadAsAsync<Root>().Result;
                    newModels1 = response2.Content.ReadAsAsync<Root>().Result;
                    newModels2 = response3.Content.ReadAsAsync<Root>().Result;
                    newModels3 = response4.Content.ReadAsAsync<Root>().Result;
                    bool continueOuterLoop = false;
                    foreach (var item in newModel.value)
                    {
                        if (item.Parent.Title == "Progress With Us")
                        {
                            foreach (var items in newModels.value)
                            {
                                //if (Convert.ToString(item.Category[0]) == items.Id)
                                // {
                                foreach (var items1 in newModels1.value)
                                {
                                    if (items.Title == items1.Title)
                                    {
                                        foreach (var items2 in newModels2.value)
                                        {
                                            foreach (var items3 in newModels3.value)
                                            {
                                                var providerName = String.Empty;
                                                var transactionName = "someTransactionName";
                                                var versionManager = VersionManager.GetManager(null, transactionName);
                                                var cultureName = "en";
                                                Telerik.Sitefinity.Services.SystemManager.CurrentContext.Culture = new CultureInfo(cultureName);
                                                DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
                                                if (items.Title == items3.Title)
                                                {
                                                    string html = item.Content;


                                                    HtmlDocument doc = new HtmlDocument();
                                                    doc.LoadHtml(html);
                                                    foreach (var img in doc.DocumentNode.SelectNodes("//img") ?? new HtmlNodeCollection(null))
                                                    {
                                                        foreach (string attr in new[] { "src", "data-src" })
                                                        {
                                                            var imgAttr = img.GetAttributeValue(attr, "");
                                                            img.SetAttributeValue(attr, imgAttr.Replace("https://uat.axisbank.com", ""));
                                                        }
                                                    }
                                                    // Loop through all h2 tags
                                                    foreach (var h2 in doc.DocumentNode.SelectNodes("//h2"))
                                                    {
                                                        string text = h2.InnerText.Trim();

                                                        // Generate a class name by removing spaces and special characters
                                                        string cssClass = Regex.Replace(text, @"[^a-zA-Z0-9]", ""); // Removes special characters and spaces

                                                        h2.SetAttributeValue("class", cssClass);
                                                    }

                                                    item.Content = doc.DocumentNode.OuterHtml;

                                                    Type blogSubpostType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.AxisBlog.Axisblogsubpost");
                                                    DynamicContent blogsNewSubPostItem = dynamicModuleManager.CreateDataItem(blogSubpostType);
                                                    blogsNewSubPostItem.SetString("Content", (Lstring)item.Content, cultureName);
                                                    blogsNewSubPostItem.SetString("Title", (Lstring)item.Title, cultureName);
                                                    blogsNewSubPostItem.SetString("Description", (Lstring)(item.Description != null ? item.Description.ToString() : null), cultureName);
                                                    blogsNewSubPostItem.SetString("Summary", (Lstring)item.Summary, cultureName);
                                                    blogsNewSubPostItem.SetString("CTAUrl", (string)item.CTAUrl, cultureName);
                                                    blogsNewSubPostItem.SetString("CTAURLName", (string)item.CTAURLName, cultureName);
                                                    blogsNewSubPostItem.SetString("Ogurl", (Lstring)(item.Ogurl != null ? item.Ogurl.ToString() : null), cultureName);
                                                    blogsNewSubPostItem.SetString("canonicalurl", (Lstring)(item.canonicalurl != null ? item.canonicalurl.ToString() : null), cultureName);
                                                    blogsNewSubPostItem.SetString("HTMLTag", (Lstring)item.HTMLTag, cultureName);
                                                    blogsNewSubPostItem.SetString("Keyword", (Lstring)item.Keyword, cultureName);
                                                    blogsNewSubPostItem.SetString("Readingtime", (Lstring)item.Readingtime, cultureName);
                                                    blogsNewSubPostItem.SetValue("SystemParentId", Guid.Parse(items3.Id != null ? items3.Id : items2.Id));
                                                    TaxonomyManager taxonomyManager = TaxonomyManager.GetManager();
                                                    var Categories = taxonomyManager.GetTaxa<HierarchicalTaxon>().Where(t => t.Taxonomy.Name == "Categories");
                                                    var category = Categories.FirstOrDefault(c => c.Title == items1.Title);
                                                    if (category != null)
                                                    {
                                                        blogsNewSubPostItem.Organizer.AddTaxa("Category", category.Id);
                                                    }
                                                    if (item.BlogThumbnail != null)
                                                    {
                                                        FileName.UPLOADImg(item.BlogThumbnail.Url, item.BlogThumbnail.Title);
                                                    }

                                                    LibrariesManager blogThumbnailManager = LibrariesManager.GetManager();
                                                    var blogThumbnailItem = blogThumbnailManager.GetImages();

                                                    if (blogThumbnailItem != null && item.BlogThumbnail != null && item.BlogThumbnail.UrlName != null)
                                                    {
                                                        var demoImg = blogThumbnailItem.FirstOrDefault(a => a.Title == item.BlogThumbnail.Title);
                                                        blogsNewSubPostItem.CreateRelation(demoImg, "BlogThumbnail");
                                                    }
                                                    if (item.BlogThumbnail != null)
                                                    {
                                                        FileName.UPLOADWebpImg(item.BlogThumbnail.Url, item.BlogThumbnail.Title);
                                                    }
                                                    LibrariesManager blogThumbnailManagers = LibrariesManager.GetManager();
                                                    var blogThumbnailItems = blogThumbnailManager.GetImages();
                                                    if (blogThumbnailItem != null && item.BlogThumbnail != null && item.BlogThumbnail.UrlName != null)
                                                    {
                                                        var blogThumbnailItems1 = blogThumbnailManager.GetImages().Where(a => a.Title == item.BlogThumbnail.Title).ToList(); // Fetch data into memory

                                                        var demoImg = blogThumbnailItems1.FirstOrDefault(a =>
                                                            Path.GetExtension(a.MediaUrl).Contains(".webp") // In-memory filtering
                                                        );

                                                        if (demoImg != null)
                                                        {
                                                            blogsNewSubPostItem.CreateRelation(demoImg, "BlogThumbnail_Webp");
                                                        }
                                                    }
                                                    blogsNewSubPostItem.SetString("UrlName", item.UrlName, cultureName);
                                                    blogsNewSubPostItem.SetString("MetaTitle", (Lstring)item.MetaTitle, cultureName);
                                                    blogsNewSubPostItem.SetString("MetaDescription", (Lstring)item.MetaDescription, cultureName);
                                                    versionManager.CreateVersion(blogsNewSubPostItem, false);
                                                    ILifecycleDataItem publishedBlogsNewSubPostItem = dynamicModuleManager.Lifecycle.Publish(blogsNewSubPostItem);
                                                    blogsNewSubPostItem.SetWorkflowStatus(dynamicModuleManager.Provider.ApplicationName, "Published");
                                                    TransactionManager.CommitTransaction(transactionName);
                                                    continueOuterLoop = true;
                                                    break;

                                                }
                                                else if ((items.Title == items2.Title && items2.ParentId != "00000000-0000-0000-0000-000000000000") || (items.Title == items3.Title))
                                                {
                                                    if (item.Content != null)
                                                    {
                                                        string html = item.Content;


                                                        HtmlDocument doc = new HtmlDocument();
                                                        doc.LoadHtml(html);
                                                        foreach (var img in doc.DocumentNode.SelectNodes("//img") ?? new HtmlNodeCollection(null))
                                                        {
                                                            foreach (string attr in new[] { "src", "data-src" })
                                                            {
                                                                var imgAttr = img.GetAttributeValue(attr, "");
                                                                img.SetAttributeValue(attr, imgAttr.Replace("https://uat.axisbank.com", ""));
                                                            }
                                                        }
                                                        var h2Nodes = doc.DocumentNode.SelectNodes("//h2");
                                                        if (h2Nodes != null) // Check if h2 nodes are found
                                                        {
                                                            foreach (var h2 in h2Nodes)
                                                            {
                                                                string text = h2.InnerText.Trim();

                                                                // Generate a class name by removing spaces and special characters
                                                                string cssClass = Regex.Replace(text, @"[^a-zA-Z0-9]", "");

                                                                h2.SetAttributeValue("class", cssClass);
                                                            }
                                                        }


                                                        item.Content = doc.DocumentNode.OuterHtml;
                                                    }
                                                    Type blogspostType = TypeResolutionService.ResolveType("Telerik.Sitefinity.DynamicTypes.Model.AxisBlog.Axisblogpost");
                                                    DynamicContent blogspostItem = dynamicModuleManager.CreateDataItem(blogspostType);
                                                    blogspostItem.SetString("Content", (Lstring)item.Content, cultureName);
                                                    blogspostItem.SetString("Title", (Lstring)item.Title, cultureName);
                                                    blogspostItem.SetString("Description", (Lstring)(item.Description != null ? item.Description.ToString() : null), cultureName);
                                                    blogspostItem.SetString("Summary", (Lstring)item.Summary, cultureName);
                                                    blogspostItem.SetString("CTAUrl", (string)item.CTAUrl, cultureName);
                                                    blogspostItem.SetString("CTAURLName", (string)item.CTAURLName, cultureName);
                                                    blogspostItem.SetString("Ogurl", (Lstring)(item.Ogurl != null ? item.Ogurl.ToString() : null), cultureName);
                                                    blogspostItem.SetString("canonicalurl", (Lstring)(item.canonicalurl != null ? item.canonicalurl.ToString() : null), cultureName);
                                                    blogspostItem.SetString("HTMLTag", (Lstring)item.HTMLTag, cultureName);
                                                    blogspostItem.SetString("Keyword", (Lstring)item.Keyword, cultureName);
                                                    blogspostItem.SetString("Readingtime", (Lstring)item.Readingtime, cultureName);
                                                    blogspostItem.SetValue("SystemParentId", Guid.Parse(items2.Id != null ? items2.Id : items3.Id));
                                                    TaxonomyManager taxonomyManager = TaxonomyManager.GetManager();
                                                    var Categories = taxonomyManager.GetTaxa<HierarchicalTaxon>().Where(t => t.Taxonomy.Name == "Categories");
                                                    var category = Categories.FirstOrDefault(c => c.Title == items1.Title);
                                                    if (category != null)
                                                    {
                                                        blogspostItem.Organizer.AddTaxa("Category", category.Id);
                                                    }
                                                    if (item.BlogThumbnail != null)
                                                    {
                                                        FileName.UPLOADImg(item.BlogThumbnail.Url, item.BlogThumbnail.Title);
                                                    }
                                                    LibrariesManager blogThumbnailManager = LibrariesManager.GetManager();
                                                    var blogThumbnailItem = blogThumbnailManager.GetImages();
                                                    if (blogThumbnailItem != null && item.BlogThumbnail != null && item.BlogThumbnail.UrlName != null)
                                                    {
                                                        var demoImg = blogThumbnailItem.FirstOrDefault(a => a.Title == item.BlogThumbnail.Title);
                                                        if (demoImg != null)
                                                        {
                                                            blogspostItem.CreateRelation(demoImg, "BlogThumbnail");
                                                        }
                                                    }
                                                    if (item.BlogThumbnail != null)
                                                    {
                                                        FileName.UPLOADWebpImg(item.BlogThumbnail.Url, item.BlogThumbnail.Title);
                                                    }
                                                    LibrariesManager blogThumbnailManagers = LibrariesManager.GetManager();
                                                    var blogThumbnailItems = blogThumbnailManager.GetImages();
                                                    if (blogThumbnailItem != null && item.BlogThumbnail != null && item.BlogThumbnail.UrlName != null)
                                                    {
                                                        var blogThumbnailItems1 = blogThumbnailManager.GetImages().Where(a => a.Title == item.BlogThumbnail.Title).ToList(); // Fetch data into memory

                                                        var demoImg = blogThumbnailItems1.FirstOrDefault(a =>
                                                            Path.GetExtension(a.MediaUrl).Contains(".webp") // In-memory filtering
                                                        );

                                                        if (demoImg != null)
                                                        {
                                                            blogspostItem.CreateRelation(demoImg, "BlogThumbnail_Webp");
                                                        }
                                                    }
                                                    blogspostItem.SetString("UrlName", item.UrlName, cultureName);
                                                    blogspostItem.SetString("MetaTitle", (Lstring)item.MetaTitle, cultureName);
                                                    blogspostItem.SetString("MetaDescription", (Lstring)item.MetaDescription, cultureName);
                                                    versionManager.CreateVersion(blogspostItem, false);
                                                    ILifecycleDataItem publishedBlogspostItem = dynamicModuleManager.Lifecycle.Publish(blogspostItem);
                                                    blogspostItem.SetWorkflowStatus(dynamicModuleManager.Provider.ApplicationName, "Published");
                                                    TransactionManager.CommitTransaction(transactionName);
                                                    continueOuterLoop = true;
                                                    break;
                                                }
                                            }
                                            if (continueOuterLoop)
                                            {
                                                continueOuterLoop = false;
                                                break;
                                            }

                                        }
                                        if (continueOuterLoop)
                                        {
                                            continueOuterLoop = false;
                                            break;
                                        }
                                    }
                                }
                                if (continueOuterLoop)
                                {
                                    continueOuterLoop = false;
                                    break;
                                }

                                // }
                            }
                            if (continueOuterLoop)
                            {
                                continueOuterLoop = false;
                                break;
                            }
                        }
                    }


                    if (newModel.odatanextLink != null)
                    {
                        NewPublishBlogpost(newModel.odatanextLink);
                    }

                }
                else
                {
                    Console.WriteLine("{0} ({1})", (int)response.StatusCode, response.ReasonPhrase);
                }
                client.Dispose();
            }
            catch (Exception ex)
            {
                LogError(ex);

            }
        }

        public static void LogError(Exception ex)
        {
            string logFilePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "ErrorLog.txt");
            string logMessage = $"[{DateTime.Now}] Error: {ex.Message}\nStackTrace: {ex.StackTrace}\n";

            try
            {
                if (!File.Exists(logFilePath))
                {
                    File.WriteAllText(logFilePath, "Log File Created: " + DateTime.Now + "\n");
                }
                File.AppendAllText(logFilePath, logMessage);
            }
            catch (Exception logEx)
            {
                Console.WriteLine("Failed to log error: " + logEx.Message);
            }
        }
        public class BlogThumbnail
        {
            public string Id { get; set; }
            public DateTime LastModified { get; set; }
            public DateTime PublicationDate { get; set; }
            public string Title { get; set; }
            public object Description { get; set; }
            public DateTime DateCreated { get; set; }
            public bool IncludeInSitemap { get; set; }
            public int Ordinal { get; set; }
            public string UrlName { get; set; }
            public object Author { get; set; }
            public string Extension { get; set; }
            public string MimeType { get; set; }
            public int TotalSize { get; set; }
            public List<object> Category { get; set; }
            public List<object> Tags { get; set; }
            public int Width { get; set; }
            public int Height { get; set; }
            public string AlternativeText { get; set; }
            public object FolderId { get; set; }
            public string ParentId { get; set; }
            public string Provider { get; set; }
            public string Url { get; set; }
            public string ThumbnailUrl { get; set; }
            public List<Thumbnail> Thumbnails { get; set; }
        }

        public class Parent
        {
            public string Id { get; set; }
            public DateTime LastModified { get; set; }
            public DateTime PublicationDate { get; set; }
            public string Title { get; set; }
            public string Description { get; set; }
            public DateTime DateCreated { get; set; }
            public bool IncludeInSitemap { get; set; }
            public string UrlName { get; set; }
            public string Provider { get; set; }
        }

        public class Root
        {
            [JsonProperty("@odata.context")]
            public string odatacontext { get; set; }
            public List<Value> value { get; set; }

            [JsonProperty("@odata.nextLink")]
            public string odatanextLink { get; set; }
        }

        public class Thumbnail
        {
            public string Title { get; set; }
            public string Url { get; set; }
            public int Width { get; set; }
        }

        public class Value
        {
            public string Id { get; set; }
            public DateTime LastModified { get; set; }
            public DateTime PublicationDate { get; set; }
            public string Title { get; set; }
            public object Description { get; set; }
            public DateTime DateCreated { get; set; }
            public bool IncludeInSitemap { get; set; }
            public string UrlName { get; set; }
            public string Keyword { get; set; }
            public string FullUrl { get; set; }
            public object CTAUrl { get; set; }
            public object Ogurl { get; set; }
            public object canonicalurl { get; set; }
            public string Readingtime { get; set; }
            public List<string> Category { get; set; }
            public List<object> Tags { get; set; }
            public string HTMLTag { get; set; }
            public object CTAURLName { get; set; }
            public string MetaTitle { get; set; }
            public string MetaDescription { get; set; }
            public bool AllowComments { get; set; }
            public string Summary { get; set; }
            public string Content { get; set; }
            public string ParentId { get; set; }
            public string Provider { get; set; }
            public List<object> Comments { get; set; }
            public Parent Parent { get; set; }
            public BlogThumbnail BlogThumbnail { get; set; }
            public object SystemSourceKey { get; set; }
            public string ItemDefaultUrl { get; set; }
            public string URL { get; set; }
        }


    }
}