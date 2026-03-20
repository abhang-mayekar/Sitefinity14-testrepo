using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data.SqlClient;
using System.Data;
using System.Linq;
using System.Text.RegularExpressions;
using System.Web;
using System.Xml;

namespace AxisBank_Revamp.App_Code
{
    public class Rewriter : IConfigurationSectionHandler
    {
        protected XmlNode _oRules = null;

        protected Rewriter() { }

       
        public string GetSubstitution(string zPath)
        {
            Regex oReg;

            foreach (XmlNode oNode in _oRules.SelectNodes("rule"))
            {
                oReg = new Regex(oNode.SelectSingleNode("url/text()").Value);
                Match oMatch = oReg.Match(zPath);

                if (oMatch.Success)
                {
                    return oReg.Replace(zPath, oNode.SelectSingleNode("rewrite/text()").Value);
                }
            }

            return zPath;
        }

        public static string ReadXML(string xmlpath)
        {
            string strRequestPath = string.Empty;
            strRequestPath = HttpContext.Current.Request.Path;
            Regex oReg;
            System.Xml.XmlDocument Document = new System.Xml.XmlDocument();
            Document.Load(xmlpath);
            foreach (XmlNode oNode in Document.SelectNodes("urlrewrites/rule"))
            {
                oReg = new Regex(oNode.SelectSingleNode("url/text()").Value);
                Match oMatch = oReg.Match(strRequestPath);

                if (oMatch.Success)
                {
                    return oReg.Replace(strRequestPath, oNode.SelectSingleNode("rewrite/text()").Value);
                }
            }
            return strRequestPath;
        }

        #region Implementation of IConfigurationSectionHandler
        public object Create(object parent, object configContext, XmlNode section)
        {
            _oRules = section;

            // TODO: Compile all Regular Expressions

            return this;
        }
        #endregion
    }

}