using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.ComponentModel;
using System.Data;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text;
using System.Web;
using System.Web.Mvc;
using System.Web.SessionState;
using System.Xml.Serialization;

namespace AxisBank_Revamp.Common
{
    public static class ExtentionMethods
    {
        public static byte[] ToBytes(this Stream input)
        {
            using (var ms = new MemoryStream())
            {
                input.CopyTo(ms);
                return ms.ToArray();
            }
        }
        public static MemoryStream ToStream(this byte[] data)
        {
            using (var ms = new MemoryStream(data))
            {
                return ms;
            }
        }
        public static string ToJsonString(this object obj, JsonSerializerSettings jsonSerializerSettings = null)
        {
            if (jsonSerializerSettings == null)
            {
                jsonSerializerSettings = new JsonSerializerSettings()
                {
                    NullValueHandling = NullValueHandling.Ignore
                };
            }
            return JsonConvert.SerializeObject(obj, jsonSerializerSettings);
        }
        public static T DeserializeJson<T>(this string input, JsonSerializerSettings jsonSerializerSettings = null)
        {
            return jsonSerializerSettings == null ? JsonConvert.DeserializeObject<T>(input) : JsonConvert.DeserializeObject<T>(input, jsonSerializerSettings);
        }
        public static T FromXml<T>(this string xml)
        {
            if (string.IsNullOrEmpty(xml)) return default(T);

            T result;
            var xmlSer = new XmlSerializer(typeof(T));
            using (var str = new StringReader(xml))
            {
                result = (T)xmlSer.Deserialize(str);
            }

            return result;
        }
        public static string ToXml(this object obj)
        {
            if (obj == null) return null;

            string result;
            var xmlSer = new XmlSerializer(obj.GetType());
            using (var m = new MemoryStream())
            {
                xmlSer.Serialize(m, obj);
                result = Encoding.UTF8.GetString(m.GetBuffer()).Replace("\0", "");
            }

            return result;
        }
        public static Stream ToStream(this string str)
        {
            return new MemoryStream(str.ToBytes());
        }
        public static byte[] ToBytes(this string str)
        {
            return Encoding.UTF8.GetBytes(str);
        }
        public static string ToString(this Stream stream)
        {
            var reader = new StreamReader(stream);
            return reader.ReadToEnd();
        }
        public static T? GetValue<T>(this HttpSessionState session, string key)
            where T : struct
        {
            return (T?)session[key];
        }
        public static T? GetValue<T>(this System.Web.Caching.Cache cache, string key)
            where T : struct
        {
            return (T?)cache[key];
        }

        public static bool IsSafari(this System.Web.HttpBrowserCapabilitiesBase browser)
        {
            return browser.Browser.ToLower().Equals("safari");
        }
        public static bool IsFirefox(this System.Web.HttpBrowserCapabilitiesBase browser)
        {
            return browser.Browser.ToLower().Equals("firefox");
        }
        public static bool IsIE(this System.Web.HttpBrowserCapabilitiesBase browser)
        {
            return browser.Browser.ToLower().Equals("ie");
        }
        public static NameValueCollection ParseQueryString(this string queryString)
        {
            if (!string.IsNullOrEmpty(queryString))
            {
                return HttpUtility.ParseQueryString(queryString);
            }

            return new NameValueCollection();
        }
        public static string ToQueryString(this NameValueCollection collection)
        {
            if (collection != null && collection.Count > 0)
            {
                return string.Join("&", collection.AllKeys.Select(a =>
                    $"{HttpUtility.UrlEncode(a)}={HttpUtility.UrlEncode(collection[a])}"));
            }

            return "";
        }
        public static DataSet ToDataSet<TModel>(this IList<TModel> collection)
        {
            var dts = new DataSet();

            var properties = TypeDescriptor.GetProperties(typeof(TModel));
            var table = new DataTable();
            foreach (PropertyDescriptor prop in properties)
            {
                table.Columns.Add(prop.Name, Nullable.GetUnderlyingType(prop.PropertyType) ?? prop.PropertyType);
            }

            foreach (TModel item in collection)
            {
                var row = table.NewRow();
                foreach (PropertyDescriptor prop in properties)
                {
                    row[prop.Name] = prop.GetValue(item) ?? DBNull.Value;
                }

                table.Rows.Add(row);
            }

            dts.Tables.Add(table);

            return dts;
        }
        public static string GetSecureQueryString(string qs)
        {
            var newQs = "";
            if (!string.IsNullOrEmpty(qs))
            {
                newQs = System.Web.HttpUtility.UrlDecode(qs);
                if (System.Text.RegularExpressions.Regex.Match(newQs, "[<';>]").Success)
                {
                    newQs = "";
                }
            }
            return newQs;
        }
        public static string GetSecure(this NameValueCollection obj, string name)
        {
            return GetSecureQueryString(obj[name]);
        }
        public static string ToString(this NameValueCollection obj, bool secure)
        {
            return secure ? GetSecureQueryString(obj.ToString()) : obj.ToString();
        }
        public static string ToCamelCasing(this string value)
        {
            if (!string.IsNullOrEmpty(value))
            {
                return value.Substring(0, 1).ToUpper() + value.Substring(1, value.Length - 1);
            }

            return value;
        }
        public static double? ToDouble(this string value, string culture = "en-US")
        {
            try
            {
                return double.Parse(value, new CultureInfo(culture));
            }
            catch
            {
                return null;
            }
        }
        public static bool? ToBoolean(this string value)
        {
            bool valor = false;
            return bool.TryParse(value, out valor) ? (bool?)valor : null;
        }
        public static int? ToInt32(this string value)
        {
            int valor = 0;
            return int.TryParse(value, out valor) ? (int?)valor : null;
        }
        public static long? ToInt64(this string value)
        {
            long valor = 0;
            return long.TryParse(value, out valor) ? (long?)valor : null;
        }
        public static Guid? ToGuid(this string value)
        {
            var valor = Guid.Empty;
            return Guid.TryParse(value, out valor) ? (Guid?)valor : null;
        }
        public static Guid ToGuid(this string value, Guid defaultValue)
        {
            var valor = Guid.Empty;
            return Guid.TryParse(value, out valor) ? valor : defaultValue;
        }
        public static string FormatFirstLetterUpperCase(this string value, string culture = "en-US")
        {
            return CultureInfo.GetCultureInfo(culture).TextInfo.ToTitleCase(value);
        }
        public static string FillLeftWithZeros(this string value, int decimalDigits)
        {
            if (!string.IsNullOrEmpty(value))
            {
                var sb = new StringBuilder();
                sb.Append(value);
                var s = value.Split(',');
                for (var i = s[s.Length - 1].Length; i < decimalDigits; i++)
                {
                    sb.Append("0");
                }

                value = sb.ToString();
            }

            return value;
        }
        public static string FormatWithDecimalDigits(this string value, bool removeCurrencySymbol, bool returnZero, int? decimalDigits)
        {
            if (value.IsNullOrEmpty()) return value;

            if (!value.IndexOf(",", StringComparison.Ordinal).Equals(-1))
            {
                var s = value.Split(',');
                if (s.Length.Equals(2) && s[1].Length > 0)
                {
                    value = s[0] + "," + s[1].Substring(0, s[1].Length >= decimalDigits.Value ? decimalDigits.Value : s[1].Length);
                }
            }

            return decimalDigits.HasValue ? value.FillLeftWithZeros(decimalDigits.Value) : value;
        }
        public static string Remove(this string input, string strToRemove)
        {
            if (input.IsNullOrEmpty())
            {
                return null;
            }

            return input.Replace(strToRemove, "");
        }
        public static string FormatWithoutDecimalDigits(this string value, bool removeCurrencySymbol, bool returnZero, int? decimalDigits, CultureInfo culture)
        {
            if (removeCurrencySymbol)
            {
                value = value.Remove(culture.NumberFormat.CurrencySymbol).Trim();
            }

            return value;
        }
        public static bool Between(this DateTime dt, DateTime rangeBeg, DateTime rangeEnd)
        {
            return dt.Ticks >= rangeBeg.Ticks && dt.Ticks <= rangeEnd.Ticks;
        }
        public static int CalculateAge(this DateTime dateTime)
        {
            var age = DateTime.Now.Year - dateTime.Year;
            if (DateTime.Now < dateTime.AddYears(age))
                age--;
            return age;
        }

        public static string RenderRazorViewToString(this Controller controller, string viewName, object model)
        {
            controller.ViewData.Model = model;
            using (var sw = new StringWriter())
            {
                var viewResult = ViewEngines.Engines.FindPartialView(controller.ControllerContext, viewName);
                var viewContext = new ViewContext(controller.ControllerContext, viewResult.View, controller.ViewData, controller.TempData, sw);
                viewResult.View.Render(viewContext, sw);
                viewResult.ViewEngine.ReleaseView(controller.ControllerContext, viewResult.View);
                return sw.GetStringBuilder().ToString();
            }
        }
    }
}