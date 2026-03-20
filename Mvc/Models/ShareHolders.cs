using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace AxisBank_Revamp.Mvc.Models
{
    public class ShareHolders
    {
        public List<ShareHolderDetails> ShareHolderDetails { get; set; }
        public List<ShareHolderCategory> ShareHolderCategory { get; set; }
    }

    public class ShareHolderDetails 
    { 
    public string Title {  get; set; }
    public string Content {  get; set; }
    public string ShareHolderDescription { get; set; }
    public string Years {  get; set; }
    public string Months {  get; set; }
    public string Frequency {  get; set; }
    public DateTime? PublishDate {  get; set; }
    public string URLLinks { get; set; }
    public string ItemDefaultUrl { get; set; }
    public List<PDF> PDF { get; set; }
    public decimal Sequence { get; set; }
    }
    public class PDF
    {
        public string Title { get; set; }
        public string Url { get; set; }
    }


    public class ShareHolderCategory 
    {     
    public string Title { get; set; }
    public string TargetURL { get; set; }
    public string IconDiv { get; set; }
    public string HtmlView { get; set; }
    public string Frequency { get; set; }
    public decimal Sequence { get; set; }
    }

}