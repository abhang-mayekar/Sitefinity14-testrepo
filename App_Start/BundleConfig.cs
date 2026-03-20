using AxisBank_Revamp.Common;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Hosting;
using System.Web.Optimization;

namespace AxisBank_Revamp
{
    public class BundleConfig
    {
        public static void RegisterBundles(BundleCollection bundles)
        {
            SetBundles(bundles);
            BundleTable.EnableOptimizations = true;
        }

        private static void SetBundles(BundleCollection bundles)
        {
            bundles.Clear();
            string path = HostingEnvironment.MapPath("~/App_Data/BundleConfig.json");
            string bundleConfigJson = File.ReadAllText(path);
            var bundleConfig = bundleConfigJson.DeserializeJson<Bundle[]>();

            foreach (var bundle in bundleConfig)
            {
                if (bundle.Type.ToLower() == "css")
                {
                    var b = new StyleBundle(bundle.outputFileName);
                    bundle.inputFiles.ToList().ForEach(x => b.Include(x, new CssRewriteUrlTransform()));
                    bundles.Add(b);
                }
                else if (bundle.Type.ToLower() == "js")
                {
                    var b = new ScriptBundle(bundle.outputFileName);
                    b.Include(bundle.inputFiles);
                    bundles.Add(b);
                }
            }
            HttpContext.Current.Cache.AddFileDependentCache("bundleing", 1, path);
        }
    }

    class Bundle
    {
        public string Type { get; set; }
        public string outputFileName { get; set; }
        public string[] inputFiles { get; set; }
    }
}
