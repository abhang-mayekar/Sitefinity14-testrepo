using AxisBank_Revamp.Common;
using ExcelDataReader;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Dynamic;
using System.IO;
using System.Linq;
using System.Text.RegularExpressions;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Frontend.Mvc.Infrastructure.Controllers.Attributes;


namespace AxisBank_Revamp.Mvc.Controllers
{
    [RoutePrefix("CBDCMarchantDetails")]
    [Route("{action}")]
    [CustomErrorHandler]
    [EnhanceViewEngines]
    public class CBDCMarchantController : Controller
    {
        // GET: CBCDMarchant
        private static List<string> validateExcelData;
        private static string successCount;
        public ActionResult Index()
        {
            return View();
        }

        [HttpPost]
        public JsonResult Upload()
        {
            string message;
            try
            {
                if (Request.Files.Count > 0)
                {
                    HttpPostedFileBase hpf = Request.Files[0] as HttpPostedFileBase;
                    message = CBDCMarchant_Upload(hpf, CommonFunctions.MapPath(@"/UploadedExcelFiles"));
                }
                else
                {
                    message = "Only excel files can be uploaded.";
                }
                return Json(new { Status = 0, Message = message, successCount = successCount });
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(Convert.ToString(ex + "\tUpload"));
                message = "File could not be uploaded. Please contact administrator. ";
                return Json(new { Status = 1, Message = message });
            }

        }


        public string CBDCMarchant_Upload(HttpPostedFileBase hpf, string filepath)
        {
            string message = ""; int result = 0; string[] cols = "State,City,Merchant Name,Merchant Address,Pincode".Split(',');
            if (hpf.ContentLength == 0)
                message = "Invalid file.";

            var ext = Path.GetExtension(hpf.FileName).ToLower();
            if (ext.Equals(".xls") || ext.Equals(".xlsx") || ext.Equals(".csv"))
            {
                filepath = SaveUploadedFiles(filepath, hpf);
                try
                {

                    var ds = GetDataFromExcelReader(filepath, true, true);
                    if (ds != null && ds.Tables.Count > 0 && ds.Tables[0].Rows.Count > 0)
                    {
                        var dt = ds.Tables[0];

                        foreach (var col in cols)
                        {
                            if (!dt.Columns.Contains(col))
                            {
                                message = "Invalid Columns in file.";
                                result = -3;
                                break;
                            }
                            //Rplace spce with hyphen if column contains space
                            dt.Columns[col].ColumnName.Replace(" ", "_");
                        }

                        //List<string> validateExcelData = new List<string>();
                        //validateExcelData = ValidateExcelData(dt);

                        //if (validateExcelData.Count == 0)
                        //{
                        result = result == 0 ? InsertExcelDataInDB(ds.Tables[0]) : result;
                        if (result > 0)
                        {
                            successCount = Convert.ToString(dt.Rows.Count);

                            if (validateExcelData.Count == 0)
                            {
                                message = successCount + " records successfully uploaded ";
                            }
                            else
                            {
                                message = validateExcelData.ToJsonString();
                            }
                        }
                        else
                        {
                            message = "File could not be uploaded. Please contact administrator.";
                            System.IO.File.Delete(filepath);
                        }
                        //}
                        //else
                        //{
                        //    message = validateExcelData.ToJsonString();
                        //    System.IO.File.Delete(filepath);
                        //}

                    }
                    else
                    {
                        message = "File does not contain any data.";
                        System.IO.File.Delete(filepath);
                    }
                }
                catch (Exception ex)
                {
                    CustomLogs.WriteFullLog(Convert.ToString(ex + "\tCBDC_Upload"));
                    System.IO.File.Delete(filepath);
                    throw;
                }
            }
            else
            {
                message = "Only excel files can be uploaded.";
            }
            return message;
        }
        public static string SaveUploadedFiles(string folderpath, HttpPostedFileBase hpf, bool appendDate = true, string newfilename = "")
        {
            string savedFileName;
            if (!Directory.Exists(folderpath))
                Directory.CreateDirectory(folderpath);

            string[] files = Directory.GetFiles(folderpath);
            foreach (var file in files)
            {
                System.IO.File.Delete(file);
            }
            savedFileName = Path.Combine(folderpath, !string.IsNullOrEmpty(newfilename) ? newfilename : Path.GetFileNameWithoutExtension(hpf.FileName) + (appendDate ? DateTime.Now.ToString("_yyyyMMddHHmmss") : "") + Path.GetExtension(hpf.FileName));
            hpf.SaveAs(savedFileName);
            return savedFileName;
        }
        public static DataSet GetDataFromExcelReader(string filepath, bool useheaderrow = true, bool usecolumndatatype = true, bool removeRowsWithBlankValues = true)
        {
            string[] extensions = ".xls,.xlsx,.csv".Split(','); string ext = null;
            DataSet dsExcelData = new DataSet();
            DataTable dtexcel = new DataTable();
            IExcelDataReader reader = null;
            try
            {
                if (extensions.Contains(ext = Path.GetExtension(filepath).ToLower()))
                {
                    using (var stream = new FileStream(filepath, FileMode.Open, FileAccess.Read))
                    {
                        switch (ext)
                        {
                            case ".xls":
                                reader = ExcelReaderFactory.CreateBinaryReader(stream);
                                break;
                            case ".xlsx":
                                reader = ExcelReaderFactory.CreateOpenXmlReader(stream);
                                break;
                            case ".csv":
                                reader = ExcelReaderFactory.CreateCsvReader(stream);
                                break;
                        }

                        using (reader)
                        {
                            dsExcelData = reader.AsDataSet(new ExcelDataSetConfiguration()
                            {
                                UseColumnDataType = usecolumndatatype,
                                ConfigureDataTable = (tableReader) => new ExcelDataTableConfiguration()
                                {
                                    UseHeaderRow = useheaderrow
                                }
                            });

                        }
                        var dt = dsExcelData.Tables[0];

                        CBDCMarchantController cBDCMarchantController = new CBDCMarchantController();
                        validateExcelData = cBDCMarchantController.ValidateExcelData(dt);
                        // writeError(validateExcelData);
                        if (removeRowsWithBlankValues)
                        {
                            List<System.Data.DataRow> removeRowIndex = new List<System.Data.DataRow>();
                            int RowCounter = 0;
                            foreach (System.Data.DataRow dRow in dsExcelData.Tables[0].Rows)
                            {
                                for (int index = 0; index < dsExcelData.Tables[0].Columns.Count; index++)
                                {
                                    if (dRow[index] == DBNull.Value)
                                    {
                                        removeRowIndex.Add(dRow);
                                        break;
                                    }
                                    else if (string.IsNullOrEmpty(dRow[index].ToString().Trim()))
                                    {
                                        removeRowIndex.Add(dRow);
                                        break;
                                    }
                                    if (index == 4)
                                    {
                                        if (!(Regex.IsMatch(dRow[index].ToString(), @"^[0-9]{6}$")))
                                        {
                                            removeRowIndex.Add(dRow);
                                            break;
                                        }
                                    }
                                }
                                RowCounter++;
                            }
                            foreach (System.Data.DataRow rowIndex in removeRowIndex)
                            {
                                dsExcelData.Tables[0].Rows.Remove(rowIndex);
                            }
                        }

                    }
                }
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(Convert.ToString(ex + "\tGetDataFromExcelReader"));
                throw ex;
            }
            finally
            {
                //if (reader != null)
                //{
                //    reader.Close();
                //    reader.Dispose();
                //}
            }
            return dsExcelData;
        }
        public int InsertExcelDataInDB(DataTable dt)
        {
            int res = 0;
            SqlConnection con = null;
            try
            {
                con = new SqlConnection(CommonFunctions.GetConnectionString(string.Empty));
                con.Open();
                SqlCommand cmdAdd = new SqlCommand("usp_insert_cbdcMerchant_details", con);
                cmdAdd.CommandType = CommandType.StoredProcedure;

                SqlParameter para = cmdAdd.Parameters.AddWithValue("@tbl_CBDC_Merchant_List", dt);
                para.SqlDbType = SqlDbType.Structured;
                res = cmdAdd.ExecuteNonQuery();

                con.Close();
            }
            catch (Exception exc)
            {
                CustomLogs.WriteFullLog(Convert.ToString(exc));
            }
            return res;
        }
        public List<string> ValidateExcelData(DataTable dt)
        {
            int errorLine = 1;
            List<string> lst_error = new List<string>();
            foreach (DataRow i in dt.Rows)
            {
                errorLine++;
                bool validPin = Regex.IsMatch(i[4].ToString(), @"^[0-9]{6}$");
                if (!validPin)
                {
                    lst_error.Add("Pincode is not valid at row number " + errorLine);
                }

                bool validState = string.IsNullOrWhiteSpace(i[0].ToString());//Regex.IsMatch(, @"^"); 
                if (validState)
                {
                    lst_error.Add("State can't be blank at row number " + errorLine);
                }

                bool validCity = string.IsNullOrWhiteSpace(i[1].ToString());

                if (validCity)
                {
                    lst_error.Add("City can't be blank at row number " + errorLine);
                }

                bool validMerchantName = string.IsNullOrWhiteSpace(i[2].ToString());
                if (validMerchantName)
                {
                    lst_error.Add("Merchant Name can't be blank at row number " + errorLine);
                }

                bool validMerchantAdd = string.IsNullOrWhiteSpace(i[3].ToString());
                if (validMerchantAdd)
                {
                    lst_error.Add("Merchant Address can't be blank at row number " + errorLine);
                }
            }
            return lst_error;
        }
        public DataSet GetDataFromDB(object[] objParams, string SProcedure)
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


        [HttpPost]
        public JsonResult GetCBDC_Dropdownlist(MerchantDetails merchantDetails, string cmd)
        {
            string result = "";
            try
            {
                var list = new List<dynamic>();
                var nameList = new List<dynamic>();
                DataSet ds = new DataSet();
                object[] obj = new object[5];
                obj[0] = cmd;
                obj[1] = merchantDetails.state;
                obj[2] = merchantDetails.city;
                obj[3] = merchantDetails.pincode;
                obj[4] = merchantDetails.merchantName;

                ds = GetDataFromDB(obj, "[dbo].[usp_Get_cbdcMerchant_details]");

                if (ds != null && ds.Tables.Count > 0 && ds.Tables[0].Rows.Count > 0)
                {
                    foreach (DataRow item in ds.Tables[0].Rows)
                    {
                        dynamic row = new ExpandoObject();
                        row.Dropvalue = Convert.ToString(item[0]);
                        if (item.ItemArray.Length > 1)
                        {
                            row.name = Convert.ToString(item[1]);
                        }
                        // Add the object to the dynamic output list
                        list.Add(row);
                    }
                    if (ds.Tables.Count > 1)
                    {
                        foreach (DataRow item in ds.Tables[1].Rows)
                        {
                            dynamic row = new ExpandoObject();
                            row.Dropvalue = Convert.ToString(item[0]);
                            row.MerchantAddress = Convert.ToString(item[1]);
                            // Add the object to the dynamic output list
                            nameList.Add(row);
                        }
                    }

                    //result = JsonConvert.SerializeObject(new { Status = 0, Data = list, Data2 = nameList });
                    var res = Json(new { Status = 0, Data = list, Data2 = nameList }, JsonRequestBehavior.AllowGet);
                    res.MaxJsonLength = int.MaxValue;
                    return res;

                }
                else
                {
                    return Json(new { Status = 101, Data = "Data not found." });
                }

            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(Convert.ToString(ex));
                return Json(new { Status = 1, Data = "Somthing went wrong." });
            }
        }

        [HttpPost]
        public JsonResult GetCBDC_Merchantlist(MerchantDetails merchantDetails, int pageNumber, int pageSize)
        {
            try
            {
                var list = new List<dynamic>();
                var nameList = new List<dynamic>();
                DataSet ds = new DataSet();
                object[] obj = new object[6];
                obj[0] = merchantDetails.state;
                obj[1] = merchantDetails.city;
                obj[2] = merchantDetails.pincode;
                obj[3] = merchantDetails.merchantName;
                obj[4] = pageNumber;
                obj[5] = pageSize;

                ds = GetDataFromDB(obj, "[dbo].[usp_Get_cbdcMerchantList_details]");

                if (ds != null && ds.Tables.Count > 0 && ds.Tables[0].Rows.Count > 0)
                {
                    foreach (DataRow item in ds.Tables[0].Rows)
                    {
                        dynamic row = new ExpandoObject();
                        row.State = Convert.ToString(item[0]);
                        row.City = Convert.ToString(item[1]);
                        row.Merchant_Name = Convert.ToString(item[2]);
                        row.Merchant_Address = Convert.ToString(item[3]);
                        row.Pincode = Convert.ToString(item[4]);

                        // Add the object to the dynamic output list
                        list.Add(row);
                    }
                    return Json(new { Status = 0, Data = list }, JsonRequestBehavior.AllowGet);
                }
                else
                {
                    return Json(new { Status = 101, Data = "Data not found." });
                }

            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(Convert.ToString(ex));
                return Json(new { Status = 1, Data = "Somthing went wrong." });
            }
        }
    }
    public class MerchantDetails
    {
        public string state { get; set; }
        public string city { get; set; }
        public string pincode { get; set; }
        public string merchantName { get; set; }
        public string merchantAdress { get; set; }
    }
}