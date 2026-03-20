using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Services;
using Telerik.Sitefinity.Web.Events;

namespace AxisBank_Revamp
{

    public class HandleHttpStatusCodeAttribute : ActionFilterAttribute
    {
       
        public override void OnActionExecuted(ActionExecutedContext filterContext)
        {
            if (!HttpContext.Current.Items.Contains(HandleHttpStatusCodeAttribute.ChangeResponseStatusItemsKey))
            {
                if (SystemManager.IsDesignMode)
                {
                    return;
                }
                var item = new ChangeResponseStatusProxy()
                {
                    Status = this.Status,
                    StatusCode = this.StatusCode
                };
                HttpContext.Current.Items.Add(HandleHttpStatusCodeAttribute.ChangeResponseStatusItemsKey, item);
            }
        }

        public int StatusCode { get; set; }
        public string Status { get; set; }
        internal static void Register()
        {
            EventHub.Subscribe<IPagePreRenderCompleteEvent>(OnPagePreRenderCompleteEventHandler);
        }

        private static void OnPagePreRenderCompleteEventHandler(IPagePreRenderCompleteEvent @event)
        {
            if (HttpContext.Current.Items.Contains(HandleHttpStatusCodeAttribute.ChangeResponseStatusItemsKey))
            {
                var proxy = (ChangeResponseStatusProxy)HttpContext.Current.Items[HandleHttpStatusCodeAttribute.ChangeResponseStatusItemsKey];
                HttpContext.Current.Response.StatusCode = proxy.StatusCode;
                HttpContext.Current.Response.Status = proxy.Status;
            }
        }

        public const string ChangeResponseStatusItemsKey = "ChangeResponseStatus";
        public const string StatusItemsKey = "ChangeResponseStatus";
        public const string StatusCodeItemsKey = "ChangeResponseStatus";
    }
    internal class ChangeResponseStatusProxy
    {
        public int StatusCode { get; set; }

        public string Status { get; set; }
    }


}