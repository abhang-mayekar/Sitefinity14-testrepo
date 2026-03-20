
using Microsoft.Practices.EnterpriseLibrary.Data;
using Microsoft.Practices.EnterpriseLibrary.Data.Sql;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.Common;
using System.Data.SqlClient;
using System.IO;
using System.Threading.Tasks;
using System.Web.Hosting;
using Telerik.Sitefinity.Configuration;
using Telerik.Sitefinity.Data.Configuration;

namespace AxisBank_Revamp.Common
{
    public class CommonFunctions
    {
        static string keyVaultName = AppSettings.keyVaultName;
        static string secretNameDB = AppSettings.secretNameDB;
        static string connectionString=null;


        private readonly KeyVaultManager _keyVaultManager;
        //public static string GetDatabaseConnectionString()
        //{
        //    try
        //    {
        //        // Replace "your-database-secret-name" with the name of your database secret in Key Vault
        //        connectionString = KeyVaultManager.GetSecretFromKeyVault(keyVaultName, secretNameDB);

        //        return connectionString;
        //    }
        //    catch (Exception ex)
        //    {
        //        // Handle exceptions appropriately
        //        throw ex;
        //    }
        //}

        //public static Database dbAxis = new SqlDatabase(GetDatabaseConnectionString().ToString());
        //public static int ExecuteQuery(string spname, List<System.Data.SqlClient.SqlParameter> parameters)
        //{
        //    int retval = 0;

        //    using (DbCommand cmd = dbAxis.GetStoredProcCommand(spname))
        //    {
        //        cmd.CommandType = CommandType.StoredProcedure;
        //        cmd.CommandTimeout = 0;
        //        if (parameters != null)
        //            cmd.Parameters.AddRange(parameters.ToArray());
        //        retval = dbAxis.ExecuteNonQuery(cmd);
        //    }
        //    return retval;
        //}
        //public static DataSet GetDataSet(string spname, List<System.Data.SqlClient.SqlParameter> parameters)
        //{
        //    DataSet ds = null;

        //    using (DbCommand cmd = dbAxis.GetStoredProcCommand(spname))
        //    {
        //        cmd.CommandType = CommandType.StoredProcedure;
        //        cmd.CommandTimeout = 0;
        //        if (parameters != null)
        //            cmd.Parameters.AddRange(parameters.ToArray());
        //        ds = dbAxis.ExecuteDataSet(cmd);
        //    }
        //    return ds;
        //}
        public static string MapPath(string path)
        {
            string result = HostingEnvironment.MapPath(path);
            if (result == null || result == string.Empty)
            {
                result = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, path.Remove("~/").Replace("/", "\\"));
            }
            return result;
        }

        public static string GetConnectionString(string keys)
        {
            string strConnString = string.Empty;
            if (!String.IsNullOrEmpty(keys))
            {

                /*string file = HttpContext.Current.Server.MapPath("~/Config.json");
                //deserialize JSON from file  
                string Json = System.IO.File.ReadAllText(file);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                var jsonobject = ser.Deserialize<Dictionary<string, string>>(Json).Where(p => p.Key == keys).ToDictionary(p => p.Key, p => p.Value).ToList();
                strConnString = jsonobject != null && jsonobject.Count > 0 ? jsonobject[0].Value.ToString() : string.Empty;*/
            }
            else
            {
                DataConfig dataConfig = Config.Get<DataConfig>();
                strConnString = dataConfig.ConnectionStrings["Sitefinity"].ConnectionString;
            }


            //strConnString = ConfigurationManager.ConnectionStrings[keys].ConnectionString;

            return strConnString;
        }
        public static DataSet GetDataFromDB(object[] objParams, string SProcedure)
        {
            string connectionString = CommonFunctions.GetConnectionString(string.Empty);
            SqlConnection con = new SqlConnection(connectionString);
            SqlCommand com = new SqlCommand();
            SqlDataAdapter da = new SqlDataAdapter(com);
            DataSet ds = new DataSet();
            try
            {
                if (!string.IsNullOrEmpty(SProcedure))
                {
                    if (objParams != null)
                    {

                        com.Connection = con;
                        com.CommandType = CommandType.StoredProcedure;
                        com.CommandText = SProcedure;
                        com.CommandTimeout = 30;

                        if (con.State == ConnectionState.Closed || con.State == ConnectionState.Broken)
                        { con.Open(); }

                        SqlCommandBuilder.DeriveParameters(com);
                        int i = 1;
                        foreach (object param in objParams)
                        {
                            com.Parameters[i].Value = param;
                            i++;
                        }
                        da.Fill(ds);
                    }
                    else
                    {

                    }
                }
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(Convert.ToString(ex));
                throw ex;
            }
            finally
            {
                da.Dispose();
                con.Close();
            }
            return ds;
        }
    }
}