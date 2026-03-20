using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using AxisBank_Revamp.Common;
using AxisBank_Revamp.SitefinityAPI;
using Newtonsoft.Json.Linq;
using Telerik.Sitefinity.DynamicModules.Builder;
using Telerik.Sitefinity.Mvc;
using Telerik.Sitefinity.Utilities.TypeConverters;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [ControllerToolboxItem(Name = "SingleLearningHub", Title = "SingleLearningHub", SectionName = "MVC")]
    public class SingleLearningHubController : Controller
    {
        string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public string Age_Group { get; set; }
        public string Financial_Goals { get; set; }

        private List<string> AgeGroup = new List<string>();
        private List<string> FinancialGoal = new List<string>();
        private List<string> FinancialLiteracy = new List<string>();
        // GET: SingleLearningHub
        public ActionResult Index()
        {
            try
            {
                if (Age_Group != "")
                {
                    ViewBag.lifeStage = Age_Group;
                }
                if (Financial_Goals != "")
                {
                    ViewBag.financialGoal = Financial_Goals;
                }

                AgeGroup = GetChoiceTexts("Telerik.Sitefinity.DynamicTypes.Model.AxisBlog.Axisblogpost", "AgeGroup");
                FinancialGoal = GetChoiceTexts("Telerik.Sitefinity.DynamicTypes.Model.AxisBlog.Axisblogpost", "FinancialGoal");
                FinancialLiteracy = GetChoiceTexts("Telerik.Sitefinity.DynamicTypes.Model.AxisBlog.Axisblogpost", "FinancialLiteracy");

                // Blogs
                var BlogsapiData = Blogs.GetAllBlogPostsWithoutPagination();
                var BlogsArray = JArray.FromObject(BlogsapiData);
                var Blogsresult = ProcessBlogChoices(BlogsArray);
                dynamic dataBlog = Blogsresult.Data;
                ViewBag.BlogsData = dataBlog.BlogsData;

                // Video
                var VideosapiData = Blogs.GetAllBlogVideosWithoutPagination();
                var VideoArray = JArray.FromObject(VideosapiData);
                var Videoresult = ProcessVideoChoices(VideoArray);
                dynamic dataVideo = Videoresult.Data;
                ViewBag.VideoData = dataVideo.VideoData;

                // Quiz
                var QuizapiData = Blogs.GetAllQuizWithoutPagination();
                var QuizArray = JArray.FromObject(QuizapiData);
                var Quizresult = ProcessQuizChoices(QuizArray);
                dynamic dataQuiz = Quizresult.Data;
                ViewBag.QuizData = dataQuiz.QuizData;                
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tSingleLearningHubIndex");
            }
            return View();
        }


        #region Convert Blog Choices

        public JsonResult ProcessBlogChoices(JArray jsonData)
        {           
            try
            {
                #region Age Group
                var lstAGcat = new List<string>();
                var lstAG = new Dictionary<string, int>();
                var lstAFcount = new List<string>();

                foreach (var item in jsonData)
                {
                    int filterValue = item["AgeGroup"].Value<int>();
                    string binary = Convert.ToString(filterValue, 2).PadLeft(AgeGroup.Count, '0');
                    binary = new string(binary.Reverse().ToArray());

                    var filters = new List<string>();

                    for (int x = 0; x < binary.Length; x++)
                    {
                        if (binary[x] == '1')
                        {
                            string filter = AgeGroup[x];
                            filters.Add(filter);

                            if (!lstAGcat.Contains(filter))
                                lstAGcat.Add(filter);

                            lstAFcount.Add(filter);
                        }
                    }

                    item["AgeGroup"] = string.Join(", ", filters);
                }

                foreach (string filter in lstAFcount)
                {
                    if (lstAG.ContainsKey(filter))
                        lstAG[filter]++;
                    else
                        lstAG[filter] = 1;
                }

                #endregion Age Group

                #region Financial Goal
                var lstLGcat = new List<string>();
                var lstLG = new Dictionary<string, int>();
                var lstLGcount = new List<string>();

                foreach (var item in jsonData)
                {
                    int filterValue = item["FinancialGoal"].Value<int>();
                    string binary = Convert.ToString(filterValue, 2).PadLeft(FinancialGoal.Count, '0');
                    binary = new string(binary.Reverse().ToArray());

                    var filters = new List<string>();

                    for (int x = 0; x < binary.Length; x++)
                    {
                        if (binary[x] == '1')
                        {
                            string filter = FinancialGoal[x];
                            filters.Add(filter);

                            if (!lstLGcat.Contains(filter))
                                lstLGcat.Add(filter);

                            lstLGcount.Add(filter);
                        }
                    }
                    item["FinancialGoal"] = string.Join(", ", filters);
                }

                foreach (string filter in lstLGcount)
                {
                    if (lstLG.ContainsKey(filter))
                        lstLG[filter]++;
                    else
                        lstLG[filter] = 1;
                }

                #endregion Financial Goal

                #region Financial Literacy
                var lstFLcat = new List<string>();
                var lstFL = new Dictionary<string, int>();
                var lstFLcount = new List<string>();

                foreach (var item in jsonData)
                {
                    int filterValue = item["FinancialLiteracy"].Value<int>();
                    string binary = Convert.ToString(filterValue, 2).PadLeft(FinancialLiteracy.Count, '0');
                    binary = new string(binary.Reverse().ToArray());

                    var filters = new List<string>();

                    for (int x = 0; x < binary.Length; x++)
                    {
                        if (binary[x] == '1')
                        {
                            string filter = FinancialLiteracy[x];
                            filters.Add(filter);

                            if (!lstFLcat.Contains(filter))
                                lstFLcat.Add(filter);

                            lstFLcount.Add(filter);
                        }
                    }
                    item["FinancialLiteracy"] = string.Join(", ", filters);
                }

                foreach (string filter in lstFLcount)
                {
                    if (lstFL.ContainsKey(filter))
                        lstFL[filter]++;
                    else
                        lstFL[filter] = 1;
                }

                #endregion Financial Literacy

                return Json(new
                {
                    BlogsData = jsonData
                });
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tProcessBlogChoices");
                return Json(new { BlogsData = new JArray() });
            }
        }

        #endregion Convert Blog Choices

        #region Convert Video Choices

        public JsonResult ProcessVideoChoices(JArray jsonData)
        {            
            try
            {
                #region Age Group
                var lstAGcat = new List<string>();
                var lstAG = new Dictionary<string, int>();
                var lstAFcount = new List<string>();

                foreach (var item in jsonData)
                {
                    int filterValue = item["AgeGroup"].Value<int>();
                    string binary = Convert.ToString(filterValue, 2).PadLeft(AgeGroup.Count, '0');
                    binary = new string(binary.Reverse().ToArray());

                    var filters = new List<string>();

                    for (int x = 0; x < binary.Length; x++)
                    {
                        if (binary[x] == '1')
                        {
                            string filter = AgeGroup[x];
                            filters.Add(filter);

                            if (!lstAGcat.Contains(filter))
                                lstAGcat.Add(filter);

                            lstAFcount.Add(filter);
                        }
                    }
                    item["AgeGroup"] = string.Join(", ", filters);
                }

                foreach (string filter in lstAFcount)
                {
                    if (lstAG.ContainsKey(filter))
                        lstAG[filter]++;
                    else
                        lstAG[filter] = 1;
                }

                #endregion Age Group

                #region Financial Goal
                var lstLGcat = new List<string>();
                var lstLG = new Dictionary<string, int>();
                var lstLGcount = new List<string>();

                foreach (var item in jsonData)
                {
                    int filterValue = item["FinancialGoal"].Value<int>();
                    string binary = Convert.ToString(filterValue, 2).PadLeft(FinancialGoal.Count, '0');
                    binary = new string(binary.Reverse().ToArray());

                    var filters = new List<string>();

                    for (int x = 0; x < binary.Length; x++)
                    {
                        if (binary[x] == '1')
                        {
                            string filter = FinancialGoal[x];
                            filters.Add(filter);

                            if (!lstLGcat.Contains(filter))
                                lstLGcat.Add(filter);

                            lstLGcount.Add(filter);
                        }
                    }
                    item["FinancialGoal"] = string.Join(", ", filters);
                }

                foreach (string filter in lstLGcount)
                {
                    if (lstLG.ContainsKey(filter))
                        lstLG[filter]++;
                    else
                        lstLG[filter] = 1;
                }

                #endregion Financial Goal

                #region Financial Literacy
                var lstFLcat = new List<string>();
                var lstFL = new Dictionary<string, int>();
                var lstFLcount = new List<string>();

                foreach (var item in jsonData)
                {
                    int filterValue = item["FinancialLiteracy"].Value<int>();
                    string binary = Convert.ToString(filterValue, 2).PadLeft(FinancialLiteracy.Count, '0');
                    binary = new string(binary.Reverse().ToArray());

                    var filters = new List<string>();

                    for (int x = 0; x < binary.Length; x++)
                    {
                        if (binary[x] == '1')
                        {
                            string filter = FinancialLiteracy[x];
                            filters.Add(filter);

                            if (!lstFLcat.Contains(filter))
                                lstFLcat.Add(filter);

                            lstFLcount.Add(filter);
                        }
                    }
                    item["FinancialLiteracy"] = string.Join(", ", filters);
                }

                foreach (string filter in lstFLcount)
                {
                    if (lstFL.ContainsKey(filter))
                        lstFL[filter]++;
                    else
                        lstFL[filter] = 1;
                }

                #endregion Financial Literacy

                return Json(new
                {
                    VideoData = jsonData
                });
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tProcessVideoChoices");
                return Json(new { VideoData = new JArray() });
            }
        }

        #endregion Convert Video Choices

        #region Convert Video Choices

        public JsonResult ProcessQuizChoices(JArray jsonData)
        {           
            try
            {
                #region Age Group
                var lstAGcat = new List<string>();
                var lstAG = new Dictionary<string, int>();
                var lstAFcount = new List<string>();

                foreach (var item in jsonData)
                {
                    int filterValue = item["AgeGroup"].Value<int>();
                    string binary = Convert.ToString(filterValue, 2).PadLeft(AgeGroup.Count, '0');
                    binary = new string(binary.Reverse().ToArray());

                    var filters = new List<string>();

                    for (int x = 0; x < binary.Length; x++)
                    {
                        if (binary[x] == '1')
                        {
                            string filter = AgeGroup[x];
                            filters.Add(filter);

                            if (!lstAGcat.Contains(filter))
                                lstAGcat.Add(filter);

                            lstAFcount.Add(filter);
                        }
                    }

                    item["AgeGroup"] = string.Join(", ", filters);
                }

                foreach (string filter in lstAFcount)
                {
                    if (lstAG.ContainsKey(filter))
                        lstAG[filter]++;
                    else
                        lstAG[filter] = 1;
                }

                #endregion Age Group

                #region Financial Goal
                var lstLGcat = new List<string>();
                var lstLG = new Dictionary<string, int>();
                var lstLGcount = new List<string>();

                foreach (var item in jsonData)
                {
                    int filterValue = item["FinancialGoal"].Value<int>();
                    string binary = Convert.ToString(filterValue, 2).PadLeft(FinancialGoal.Count, '0');
                    binary = new string(binary.Reverse().ToArray());

                    var filters = new List<string>();

                    for (int x = 0; x < binary.Length; x++)
                    {
                        if (binary[x] == '1')
                        {
                            string filter = FinancialGoal[x];
                            filters.Add(filter);

                            if (!lstLGcat.Contains(filter))
                                lstLGcat.Add(filter);

                            lstLGcount.Add(filter);
                        }
                    }

                    item["FinancialGoal"] = string.Join(", ", filters);
                }

                foreach (string filter in lstLGcount)
                {
                    if (lstLG.ContainsKey(filter))
                        lstLG[filter]++;
                    else
                        lstLG[filter] = 1;
                }

                #endregion Financial Goal

                #region Financial Literacy
                var lstFLcat = new List<string>();
                var lstFL = new Dictionary<string, int>();
                var lstFLcount = new List<string>();

                foreach (var item in jsonData)
                {
                    int filterValue = item["FinancialLiteracy"].Value<int>();
                    string binary = Convert.ToString(filterValue, 2).PadLeft(FinancialLiteracy.Count, '0');
                    binary = new string(binary.Reverse().ToArray());

                    var filters = new List<string>();

                    for (int x = 0; x < binary.Length; x++)
                    {
                        if (binary[x] == '1')
                        {
                            string filter = FinancialLiteracy[x];
                            filters.Add(filter);

                            if (!lstFLcat.Contains(filter))
                                lstFLcat.Add(filter);

                            lstFLcount.Add(filter);
                        }
                    }

                    item["FinancialLiteracy"] = string.Join(", ", filters);
                }

                foreach (string filter in lstFLcount)
                {
                    if (lstFL.ContainsKey(filter))
                        lstFL[filter]++;
                    else
                        lstFL[filter] = 1;
                }

                #endregion Financial Literacy

                return Json(new
                {
                    QuizData = jsonData
                });
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tProcessQuizChoices");
                return Json(new { QuizData = new JArray() });
            }
        }

        #endregion Convert Video Choices


        private List<string> GetChoiceTexts(string dynamicTypeFullName, string fieldName)
        {
            var type = TypeResolutionService.ResolveType(dynamicTypeFullName);
            var moduleName = type.Namespace.Split('.').Last();

            var module = ModuleBuilderManager.GetModules()
                .FirstOrDefault(m => m.Name.Equals(moduleName, StringComparison.OrdinalIgnoreCase));          
            try
            {
                if (module == null)
                    return new List<string>();

                var contentType = module.Types
                    .FirstOrDefault(t => t.FullTypeName.Equals(dynamicTypeFullName, StringComparison.OrdinalIgnoreCase));

                if (contentType == null)
                    return new List<string>();

                var field = contentType.Fields
                    .FirstOrDefault(f => f.Name.Equals(fieldName, StringComparison.OrdinalIgnoreCase));

                if (field == null || string.IsNullOrEmpty(field.Choices))
                    return new List<string>();

                var result = new List<string>();
                var xml = System.Xml.Linq.XElement.Parse(field.Choices);
                foreach (var choice in xml.Elements("choice"))
                {
                    var text = choice.Attribute("text")?.Value;
                    if (!string.IsNullOrEmpty(text))
                    {
                        result.Add(System.Net.WebUtility.HtmlDecode(text));
                    }
                }
                return result;
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetChoiceTexts");
                return new List<string>();
            }
            
        }
    }
}