using AxisBank_Revamp.Common;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Data;
using System.Dynamic;
using System.IO;
using System.Linq;
using System.Text.RegularExpressions;
using System.Web;
using System.Web.Mvc;
using ExcelDataReader;
using Newtonsoft.Json;

namespace AxisBank_Revamp.Mvc.Controllers
{
    [RoutePrefix("RmContactDetails")]

    [Route("{action}")]
    [CustomErrorHandler]
    public class RmContactDetailsController : Controller
    {
        // GET: RmContactDetails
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
                    message = Rm_Upload(hpf, CommonFunctions.MapPath(@"/UploadedExcelFiles"));
                }
                else
                {
                    message = "Only excel files can be uploaded.";
                }
                return Json(new { Status = 0, Message = message });
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tUpload");

                message = "File could not be uploaded. Please contact administrator. ";
                return Json(new { Status = 1, Message = message });
            }

        }

        public string Rm_Upload(HttpPostedFileBase hpf, string filepath)
        {
            string message = ""; int result = 0; string[] cols = "City,Label_Cdoe,Label_Company,Csm_Code,Csm_Name,Email,Bank_Mobile,Url_Link".Split(',');
            if (hpf.ContentLength == 0)
                message = "Invalid file.";

            var ext = Path.GetExtension(hpf.FileName).ToLower();
            if (ext.Equals(".xls") || ext.Equals(".xlsx") || ext.Equals(".csv"))
            {
                filepath = SaveUploadedFiles(filepath, hpf);
                try
                {

                    var ds = GetDataFromExcelReader(filepath, true, true);
                    if (ds != null && ds.Rows.Count > 0)
                    {
                        var dt = ds;
                        foreach (var col in cols)
                        {
                            if (!dt.Columns.Contains(col))
                            {
                                message = "Invalid Columns in file.";
                                result = -3;
                                break;
                            }
                        }

                        List<string> validateExcelData = new List<string>();
                        validateExcelData = ValidateExcelData(dt);

                        if (validateExcelData.Count == 0)
                        {
                            //result = result == 0 ? InsertExcelDataInDB(ds.Tables[0]) : result
                            result = InsertExcelDataInDB(dt);
                            if (result > 0)
                            {
                                message = "File successfully uploaded";
                            }
                            else
                            {
                                message = "File could not be uploaded. Please contact administrator.";
                                System.IO.File.Delete(filepath);
                            }
                        }
                        else
                        {
                            message = validateExcelData.ToJsonString();
                            System.IO.File.Delete(filepath);
                        }

                    }
                    else
                    {
                        message = "File does not contain any data.";
                        System.IO.File.Delete(filepath);
                    }
                }
                catch (Exception ex)
                {
                    CustomLogs.WriteFullLog(ex + "\tRm_Upload");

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

        public static DataTable GetDataFromExcelReader(string filepath, bool useheaderrow = true, bool removeRowsWithBlankValues = true)
        {
            string[] extensions = ".xls,.xlsx,.csv".Split(',');
            string ext = null;
            DataTable dtExcelData = null;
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
                            var dsExcelData = reader.AsDataSet(new ExcelDataSetConfiguration()
                            {
                                UseColumnDataType = false, // Force to read as string values (actually as objects, but no type inference)
                                ConfigureDataTable = (tableReader) => new ExcelDataTableConfiguration()
                                {
                                    UseHeaderRow = useheaderrow
                                }
                            });

                            var originalTable = dsExcelData.Tables[0];

                            // Clone the original structure but without data and set all columns dataType to string before importing rows
                            dtExcelData = originalTable.Clone();

                            foreach (DataColumn col in dtExcelData.Columns)
                            {
                                col.DataType = typeof(string);
                            }

                            // Import rows converting each value to string manually to avoid type conflict
                            foreach (DataRow row in originalTable.Rows)
                            {
                                var newRow = dtExcelData.NewRow();
                                for (int i = 0; i < dtExcelData.Columns.Count; i++)
                                {
                                    newRow[i] = row[i]?.ToString() ?? string.Empty;
                                }
                                dtExcelData.Rows.Add(newRow);
                            }
                        }

                        if (removeRowsWithBlankValues && dtExcelData != null)
                        {
                            List<DataRow> rowsToRemove = new List<DataRow>();
                            foreach (DataRow dRow in dtExcelData.Rows)
                            {
                                for (int index = 0; index < dtExcelData.Columns.Count; index++)
                                {
                                    if (index != 7)
                                    {
                                        if (string.IsNullOrWhiteSpace(dRow[index]?.ToString()))
                                        {
                                            rowsToRemove.Add(dRow);
                                            break;
                                        }
                                    }
                                }
                            }
                            foreach (DataRow row in rowsToRemove)
                            {
                                dtExcelData.Rows.Remove(row);
                            }
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(ex + "\tGetDataFromExcelReader");
                throw;
            }

            return dtExcelData;
        }


        public int InsertExcelDataInDB(DataTable dt)
        {
            int res = 0;
            SqlConnection con = null;
            try
            {
                con = new SqlConnection(CommonFunctions.GetConnectionString(string.Empty));
                con.Open();
                SqlCommand cmdAdd = new SqlCommand("usp_insert_rm_contact_details", con);
                cmdAdd.CommandType = CommandType.StoredProcedure;

                SqlParameter para = cmdAdd.Parameters.AddWithValue("@tbl_rm_Contact_details", dt);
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

        public List<SelectListItem> GetCityForRM(string labelCode)
        {
            List<SelectListItem> lst = new List<SelectListItem>();


            try
            {
                DataSet ds = new DataSet();
                object[] obj = new object[2];
                obj[0] = "city_dropdown";
                obj[1] = labelCode;
                ds = CommonFunctions.GetDataFromDB(obj, "usp_commonRM_contact_details");

                if (ds != null && ds.Tables.Count > 0 && ds.Tables[0].Rows.Count > 0)
                {
                    foreach (DataRow item in ds.Tables[0].Rows)
                    {
                        lst.Add(new SelectListItem()
                        {
                            Text = Convert.ToString(item[0]),
                            Value = Convert.ToString(item[0])
                        });
                    }
                }

            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(Convert.ToString(ex));
            }
            return lst;
        }

        [HttpPost]
        public JsonResult RmContactDetail(string labelCode, string rmCity)
        {
            string type = string.Empty;
            string labelCode1 = string.Empty;
            string cityVal = string.Empty;
            string cmd = "rm_details";
            if (string.IsNullOrEmpty(labelCode))
            {
                return Json(new { Status = 1, Data = "LabelCode session value is missing." });
            }

            if (string.IsNullOrEmpty(rmCity))
            {
                return Json(new { Status = 1, Data = "City parameter is missing." });
            }

            try
            {
                var list = new List<dynamic>();
                DataSet ds = new DataSet();
                object[] obj = new object[3];
                obj[0] = cmd;
                obj[1] = Convert.ToString(labelCode);
                obj[2] = rmCity;

                try
                {
                    ds = CommonFunctions.GetDataFromDB(obj, "usp_commonRM_contact_details");
                }
                catch (Exception ex)
                {
                    return Json(new { Status = 1, Data = "DB based Error.", errorMsg = ex.Message, stackTrace = ex.StackTrace });
                }


                if (ds != null && ds.Tables.Count > 0 && ds.Tables[0].Rows.Count > 0)
                {
                    try
                    {
                        foreach (DataRow item in ds.Tables[0].Rows)
                        {
                            dynamic row = new ExpandoObject();
                            row.Name = Convert.ToString(item[0]);
                            row.Email = Convert.ToString(item[1]);
                            row.Contact = Convert.ToString(item[2]);
                            // Add the object to the dynamic output list
                            list.Add(row);
                        }
                        return Json(new { Status = 0, Data = list, objects = obj });
                    }
                    catch (Exception ex)
                    {
                        return Json(new { Status = 1, Data = "Binding went wrong.", errorMsg = ex.Message, stackTrace = ex.StackTrace });
                    }




                }
                else
                {

                    return Json(new { Status = 102, Data = "Data not found.", datasets = ds.Tables.Count, objects = obj });
                }

            }
            catch (Exception ex)
            {
                CustomLogs.WriteFullLog(Convert.ToString(ex));
                return Json(new { Status = 1, Data = "Somthing went wrong.", errorMsg = ex.Message, stackTrace = ex.StackTrace });
            }

        }

        public List<string> ValidateExcelData(DataTable dt)
        {
            int errorLine = 1;
            List<string> lst_error = new List<string>();
            foreach (DataRow i in dt.Rows)
            {
                errorLine++;
                bool validCsmCode = Regex.IsMatch(i[3].ToString(), @"^[0-9]+$");
                if (!validCsmCode)
                {
                    lst_error.Add("Cms_code is not valid at row number " + errorLine);
                }

                bool validCsmName = Regex.IsMatch(i[4].ToString(), @"^[a-zA-Z\s]+$");
                if (!validCsmName)
                {
                    lst_error.Add("Cms_name is not valid at row number " + errorLine);
                }

                bool validEmail = Regex.IsMatch(i[5].ToString(), @"^([\w\.\-]+)@([\w\-]+)((\.(\w){2,3})+)$");

                if (!validEmail)
                {
                    lst_error.Add("Mail id not valid at row number " + errorLine);
                }

                bool validContact = Regex.IsMatch(i[6].ToString(), @"^[0-9]{10}$");
                if (!validContact)
                {
                    lst_error.Add("Mobile number is not valid at row number " + errorLine);
                }
            }
            return lst_error;
        }




    }
}