using System;
using System.ServiceModel.Channels;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.Services;
using Telerik.Sitefinity.Web;
using Telerik.Sitefinity.Web.DataResolving;
using Telerik.Sitefinity.Web.UrlEvaluation;
using Telerik.Sitefinity.Modules.Pages;
namespace AxisBank_Revamp
{
    /// <summary>
    /// Custom DynamicContentUrlEvaluator to force 404 when dynamic content does not exist.
    /// </summary>
    public class CustomDynamicContentUrlEvaluator : DynamicContentUrlEvaluator
    {
        public override bool TryResolveUrl(RequestContext requestContext, string url, out object dataItem)
        {
            // Call base Sitefinity logic to resolve the dynamic content item
            bool found = base.TryResolveUrl(requestContext, url, out dataItem);

            // If the URL could not be resolved OR the item is null => return 404
            if (!found || dataItem == null)
            {
                Force404();
                return false;
            }

            // Extra safety check: if it's a DynamicContent item, ensure it's published/live
            if (dataItem is DynamicContent dynamicItem)
            {
                if (!dynamicItem.Status.Equals("Live", StringComparison.OrdinalIgnoreCase))
                {
                    Force404();
                    return false;
                }
            }

            return true; // Item exists and is live
        }
        /// <summary>
        /// Sets the HTTP response to 404 using Sitefinity's PageNotFoundManager.
        /// </summary>
        private void Force404()
        {
            SystemManager.RunWithElevatedPrivilegeDelegate value = () =>
                        {
                            PageNotFoundManager.Set404StatusCode(HttpContext.Current);
                        };
            SystemManager.RunWithElevatedPrivilege(value);
        }
    }
}