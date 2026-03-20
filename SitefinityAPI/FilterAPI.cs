using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Hosting;

namespace AxisBank_Revamp.SitefinityAPI
{
    public class FilterAPI
    {
        public static class ApiRoutes
        {
            public static string CreditCardAPI;
            public static string SavingsAccountAPI;
            public static string CurrentAccountAPI;
            public static string DebitCardAPI;

           

            public static void LoadRoutes()
            {
                string filePath = HostingEnvironment.MapPath("~/App_Data/API.json");
                if (!File.Exists(filePath))
                    throw new FileNotFoundException("API configuration file not found at: " + filePath);

                string json = File.ReadAllText(filePath);
                var routes = JsonConvert.DeserializeObject<Dictionary<string, string>>(json);

                CreditCardAPI = routes.ContainsKey("CreditCardAPI") ? routes["CreditCardAPI"] : "";
                SavingsAccountAPI = routes.ContainsKey("SavingsAccountAPI") ? routes["SavingsAccountAPI"] : "";
                CurrentAccountAPI = routes.ContainsKey("CurrentAccountAPI") ? routes["CurrentAccountAPI"] : "";
                DebitCardAPI = routes.ContainsKey("DebitCardAPI") ? routes["DebitCardAPI"] : "";
              
            }
        }
    }
}