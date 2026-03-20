using AxisBank_Revamp.Common;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace AxisBank_Revamp.SitefinityAPI
{
    public class FaqApi
    {
        static string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public static List<FaqViewModel> GetFaqData()
        {
            FaqViewModel faqViewModel = new FaqViewModel();
            List<FaqViewModel> faqList = new List<FaqViewModel>();
            try
            {
                var factory = new CustomHttpClientFactory();
                var apiCommon = new SitefinityApiCommon(factory);
                string category = "/api/default/hierarchy-taxa?$Select=*&$filter=ParentId eq 30e860cc-074c-4343-acb8-f8d13f48bdf6&$orderby=Description asc";
                string FaqList = "/api/default/faqs?$Select=*&$filter=ShowInView eq true&$orderby=Sequence asc";
                string FaqQueAns = "/api/default/faqcategories?$pageSize=500&$select=*&$orderby=Sequence asc";

                List<Value> CategoryRes = JsonConvert.DeserializeObject<List<Value>>(apiCommon.GetAllListData(category).ToString());
                List<Value> FaqListRes = JsonConvert.DeserializeObject<List<Value>>(apiCommon.GetAllListData(FaqList).ToString());
                List<Value> FaqQueAnsResRes = JsonConvert.DeserializeObject<List<Value>>(apiCommon.GetAllListData(FaqQueAns).ToString());
                faqViewModel.CategoryRes = CategoryRes;
                faqViewModel.FaqListRes = FaqListRes;
                faqViewModel.FaqQueAnsRes = FaqQueAnsResRes;

                faqList.Add(faqViewModel);
                return faqList;
            }
            catch (Exception ex)
            {
                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
                System.IO.File.AppendAllText(path + "log.txt", logMessage);
            }
            return faqList;
        }
        public class Root
        {
            [JsonProperty("@odata.context")]
            public string odatacontext { get; set; }
            public List<Value> value { get; set; }
        }

        public class Value
        {
            public string Id { get; set; }
            public string Name { get; set; }
            public string Description { get; set; }
            public DateTime LastModified { get; set; }
            public DateTime PublicationDate { get; set; }
            public DateTime DateCreated { get; set; }
            public bool IncludeInSitemap { get; set; }
            public object SystemSourceKey { get; set; }
            public string UrlName { get; set; }
            public List<string> Category { get; set; }
            public bool ShowInView { get; set; }
            public int? Sequence { get; set; }
            public string ItemDefaultUrl { get; set; }
            public string Title { get; set; }
            public string TitleName { get; set; }
            public string DataTarget { get; set; }
            public string Answer { get; set; }
            public string FAQTitle { get; set; }
            public string ParentId { get; set; }
            public string Provider { get; set; }
        }

        public class FaqViewModel
        {
            public List<Value> CategoryRes { get; set; }
            public List<Value> FaqListRes { get; set; }
            public List<Value> FaqQueAnsRes { get; set; }
        }
    }
}