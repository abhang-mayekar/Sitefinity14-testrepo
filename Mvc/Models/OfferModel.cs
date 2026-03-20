using Microsoft.OData.Edm;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace AxisBank_Revamp.Mvc.Models
{
    public class OfferModel
    {
        public List<OfferCard> OfferCards { get; set; }
        public List<OfferCategory> OfferCategories { get; set; }
    }
    public class OfferCard
    {
        public string GUID { get; set; }
        public string CouponCode { get; set; }
        public Button Button1 { get; set; }
        public Button Button1Href { get; set; }
        public string Title { get; set; }
        public string ExpiryDate { get; set; }
        public bool LimitedPeriodOffer { get; set; }
        public Button Button2 { get; set; }
        public string OfferDescription { get; set; }
        public string Logo_Webp_Image { get; set; }
        public string LogoImage { get; set; }
        public bool HandpickedOffer { get; set; }
        public decimal Sequence { get; set; }
        public List<OfferCategory> OfferCategory { get; set; }
        public string ItemDefaultUrl { get; set; }
        public string PublicationDate { get; set; }

    }

    public class Button
    {
        public string GUID { get; set; }
        public string href { get; set; }
        public string text { get; set; }
    }

    public class Brand
    {
        public string GUID { get; set; }
        public string Title { get; set; }
    }

    public class OfferCategory
    {
        public string GUID { get; set; }
        public string Title { get; set; }
        public string UrlName { get; set; }
        public string CategoryType { get; set; }
        public decimal Sequence { get; set; }
        public string ViewAll_URL { get; set; }
        
        
    }
}