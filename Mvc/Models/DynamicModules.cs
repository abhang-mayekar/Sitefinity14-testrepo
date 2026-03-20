using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Text.RegularExpressions;
using System.Xml;
using Telerik.Sitefinity;
using Telerik.Sitefinity.Data;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.DynamicModules.Builder;
using Telerik.Sitefinity.DynamicModules.Builder.Model;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Lifecycle;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Modules.Libraries;
using Telerik.Sitefinity.RelatedData;
using Telerik.Sitefinity.Utilities.TypeConverters;
using Telerik.Sitefinity.Versioning;

namespace SitefinityAPI
{
    public class DynamicModules
    {
        public static IQueryable<DynamicContent> GetDataItems(string type)
        {
            var dynamicModuleManager = DynamicModuleManager.GetManager();
            var applicationFormType = TypeResolutionService.ResolveType(type);
            var myFilteredCollection = dynamicModuleManager.GetDataItems(applicationFormType).Where(x => x.Status == ContentLifecycleStatus.Live && x.Visible);
            return myFilteredCollection;
        }

        //public static IQueryable<DynamicContent> GetLiveChildItems(this DynamicContent dynamicContent, string type)
        //{
        //    return dynamicContent.GetChildItems(TypeResolutionService.ResolveType(type)).Where(y => y.Status == ContentLifecycleStatus.Live && y.Visible);
        //}

        public static DynamicContent GetDataItem(string type,string title)
        {
            var dynamicModuleManager = DynamicModuleManager.GetManager();
            var applicationFormType = TypeResolutionService.ResolveType(type);
            var myFilteredCollection = dynamicModuleManager.GetDataItems(applicationFormType).FirstOrDefault(x => x.Status == ContentLifecycleStatus.Live && x.Visible && x.GetValue<string>("Title").Replace("&amp;","&")==title);
            return myFilteredCollection;
        }

        public static DynamicContent Create(string Type, Dictionary<string, object> values, DynamicContent ParentItem, List<Tuple<string, Guid>> relatedImages, List<Tuple<string, Guid>> relatedDocuments, List<Tuple<string, Guid>> relatedNews, List<Tuple<string, DynamicContent>> relatedDynamicContent)
        {
            var providerName = String.Empty;
            var transactionName = "SomeTr";
            var versionManager = VersionManager.GetManager(null, transactionName);
            var dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
            var applicationformType = TypeResolutionService.ResolveType(Type);
            var dc = dynamicModuleManager.CreateDataItem(applicationformType);
            if (values != null)
            {
                foreach (var key in values.Keys)
                {
                    dc.SetValue(key, values[key]);
                }
            }
            if (ParentItem != null)
            {
                dc.SetParent(dynamicModuleManager.Lifecycle.GetMaster(ParentItem) as DynamicContent);
            }
            if (relatedImages != null)
            {
                var imageManager = LibrariesManager.GetManager();
                foreach (var img in relatedImages)
                {
                    var imageItem = imageManager.GetImages().FirstOrDefault(i => i.Id == img.Item2);
                    if (imageItem != null)
                    {
                        // This is how we relate an item
                        dc.CreateRelation(imageItem, img.Item1);
                    }
                }
            }

            if (relatedDocuments != null)
            {
                var docManager = LibrariesManager.GetManager();
                foreach (var img in relatedDocuments)
                {
                    var doc = docManager.GetDocuments().FirstOrDefault(i => i.Id == img.Item2);
                    if (doc != null)
                    {
                        // This is how we relate an item
                        dc.CreateRelation(doc, img.Item1);
                    }
                }
            }

            if (relatedNews != null)
            {
                var newsManager = Telerik.Sitefinity.Modules.News.NewsManager.GetManager();
                foreach (var img in relatedNews)
                {
                    var news = newsManager.GetNewsItems().FirstOrDefault(i => i.Id == img.Item2);
                    if (news != null)
                    {
                        // This is how we relate an item
                        dc.CreateRelation(news, img.Item1);
                    }
                }
            }


            if (relatedDynamicContent != null)
            {
                foreach (var content in relatedDynamicContent)
                {
                    if (content != null)
                    {
                        // This is how we relate an item
                        dc.CreateRelation(content.Item2, content.Item1);
                    }
                }
            }

            string UrlName = Regex.Replace(((string)values["Title"]).ToLower(), @"[^\w\-\!\$\'\(\)\=\@\d_]+", "-");
            dc.SetString("UrlName", UrlName);
            dc.SetValue("Owner", Telerik.Sitefinity.Security.SecurityManager.GetCurrentUserId());
            dc.SetValue("PublicationDate", DateTime.UtcNow);
            dc.SetWorkflowStatus(dynamicModuleManager.Provider.ApplicationName, "Draft");


            // Create a version and commit the transaction in order changes to be persisted to data store
            versionManager.CreateVersion(dc, false);

            // We can now call the following to publish the item
            var publishedApplicationformItem = dynamicModuleManager.Lifecycle.Publish(dc) as DynamicContent;

            //You need to set appropriate workflow status
            publishedApplicationformItem.SetWorkflowStatus(dynamicModuleManager.Provider.ApplicationName, "Published");
            dc.SetWorkflowStatus(dynamicModuleManager.Provider.ApplicationName, "Published");
            // Create a version and commit the transaction in order changes to be persisted to data store
            versionManager.CreateVersion(publishedApplicationformItem, true);
            versionManager.CreateVersion(dc, true);

            TransactionManager.CommitTransaction(transactionName);
            return publishedApplicationformItem;
        }

        public static DynamicContent Update(DynamicContent dynamicContentItem, Dictionary<string, object> values, DynamicContent ParentItem, List<Tuple<string, Guid>> relatedImages, List<Tuple<string, Guid>> relatedDocuments, List<Tuple<string, Guid>> relatedNews, List<Tuple<string, DynamicContent>> relatedDynamicContent)
        {
            var providerName = String.Empty;
            var transactionName = "SomeTr";
            var versionManager = VersionManager.GetManager(null, transactionName);
            var dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);
            //var applicationformType = TypeResolutionService.ResolveType(Type);
            //var dc = dynamicModuleManager.CreateDataItem(applicationformType);
            DynamicContent dc = dynamicModuleManager.Lifecycle.CheckOut(dynamicModuleManager.Lifecycle.GetMaster(dynamicContentItem)) as DynamicContent;
            if (values != null)
            {
                foreach (var key in values.Keys)
                {
                    dc.SetValue(key, values[key]);
                }
            }
            if (ParentItem != null)
            {
                dc.SetParent(dynamicModuleManager.Lifecycle.GetMaster(ParentItem) as DynamicContent);
            }

            var allRelatedItems = new List<string>();
            if (relatedImages != null) { allRelatedItems=allRelatedItems.Union(relatedImages.Select(i => i.Item1)).ToList(); }
            if (relatedDocuments != null) { allRelatedItems = allRelatedItems.Union(relatedDocuments.Select(i => i.Item1)).ToList(); }
            if (relatedNews != null) { allRelatedItems = allRelatedItems.Union(relatedNews.Select(i => i.Item1)).ToList(); }
            if (relatedDynamicContent != null) { allRelatedItems = allRelatedItems.Union(relatedDynamicContent.Select(i => i.Item1)).ToList(); }

            foreach(var relation in allRelatedItems)
            {
                foreach(var dataitem in dc.GetRelatedItems(relation))
                {
                    dc.DeleteRelation(dataitem, relation);
                }
            } 


            if (relatedImages != null)
            {
                var imageManager = LibrariesManager.GetManager();
                foreach (var img in relatedImages)
                {
                    var imageItem = imageManager.GetImages().FirstOrDefault(i => i.Id == img.Item2);
                    if (imageItem != null)
                    {
                        // This is how we relate an item
                        dc.CreateRelation(imageItem, img.Item1);
                    }
                }
            }

            if (relatedDocuments != null)
            {
                var docManager = LibrariesManager.GetManager();
                foreach (var img in relatedDocuments)
                {
                    var doc = docManager.GetDocuments().FirstOrDefault(i => i.Id == img.Item2);
                    if (doc != null)
                    {
                        // This is how we relate an item
                        dc.CreateRelation(doc, img.Item1);
                    }
                }
            }

            if (relatedNews != null)
            {
                var newsManager = Telerik.Sitefinity.Modules.News.NewsManager.GetManager();
                foreach (var img in relatedNews)
                {
                    var news = newsManager.GetNewsItems().FirstOrDefault(i => i.Id == img.Item2);
                    if (news != null)
                    {
                        // This is how we relate an item
                        dc.CreateRelation(news, img.Item1);
                    }
                }
            }


            if (relatedDynamicContent != null)
            {
                foreach (var content in relatedDynamicContent)
                {
                    if (content != null)
                    {
                        // This is how we relate an item
                        dc.CreateRelation(content.Item2, content.Item1);
                    }
                }
            }

            ILifecycleDataItem checkInBranchItem = dynamicModuleManager.Lifecycle.CheckIn(dc);
            versionManager.CreateVersion(checkInBranchItem, false);
            dynamicModuleManager.Lifecycle.Publish(checkInBranchItem);
            versionManager.CreateVersion(checkInBranchItem, true);
            TransactionManager.CommitTransaction(transactionName);
            return checkInBranchItem as DynamicContent;
        }

        public static void Delete(Guid id, string type)
        {
            Type t = TypeResolutionService.ResolveType(type);
            var providerName = String.Empty;
            // Set a transaction name
            var transactionName = "someTransactionName";

            DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager(providerName, transactionName);

            // This is how you delete the applicationformItem
            dynamicModuleManager.DeleteDataItem(t, id);

            // Commit the transaction in order for the items to be actually persisted to data store
            TransactionManager.CommitTransaction(transactionName);
        }

        public static NameValueCollection GetChoices(string Type, string FieldName)
        {
            NameValueCollection choices = new NameValueCollection();
            var manager = ModuleBuilderManager.GetManager();
            var field = manager.Provider.GetDynamicModuleFields().Where(f => f.Name == FieldName && f.FieldNamespace == Type).Single();
            if (field != null)
            { 
                XmlDocument xml = new XmlDocument();
                xml.LoadXml(field.Choices);
                foreach (System.Xml.XmlElement choice in xml.SelectNodes("/choices/choice"))
                {
                    choices.Add(choice.Attributes["value"].Value, choice.Attributes["text"].Value);
                }
            }
            return choices;
        }
    }   
}