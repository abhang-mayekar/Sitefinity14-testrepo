using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Hosting;
using Telerik.Sitefinity.Warmup;

namespace AxisBank_Revamp.App_Code
{
    public class WarmupUrlsPlugin : IWarmupPlugin
    {

        #region Properties



        /// <summary>

        /// Gets the name of the warmup plug-in.

        /// </summary>

        /// <value>

        /// The name of the warmup plug-in.

        /// </value>

        public string Name { get; private set; }



        #endregion



        #region Public Methods



        /// <summary>

        /// Initializes the new instance of the warmup plug-in.

        /// </summary>

        /// <param name="name">The name of the plug-in instance.</param>

        /// <param name="parameters">Collection of parameters to initialize the instance with.</param>

        public void Initialize(string name, NameValueCollection parameters)

        {

            this.Name = name;



            var urlsFilePath = parameters[WarmupUrlsPlugin.PageUrlsFilePathKey];

            if (!urlsFilePath.IsNullOrEmpty())

            {

                var absolutePath = HostingEnvironment.MapPath(urlsFilePath);

                if (!File.Exists(absolutePath))

                    throw new FileNotFoundException("The specified file from the Warmup configuration was not found.", absolutePath);



                this.pageUrls = File.ReadAllLines(absolutePath).Where(l => !l.IsNullOrEmpty() && Uri.IsWellFormedUriString(l, UriKind.Absolute));

            }

        }



        /// <summary>

        /// Gets the URLs.

        /// </summary>

        /// <returns>

        /// The URLs collection.

        /// </returns>

        public IEnumerable<WarmupUrl> GetUrls()

        {

            return this.pageUrls.Select(u => new WarmupUrl(u) { Priority = WarmupPriority.High });

        }



        #endregion



        #region Fields and Constants



        private IEnumerable<string> pageUrls = Enumerable.Empty<string>();



        private const string PageUrlsFilePathKey = "urlsFilePath";



        #endregion
        

    }
    
}