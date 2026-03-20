using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace AxisBank_Revamp.Mvc.Models
{
    public class ComparedCardTitleModel
    {
        public List<ComparedCards> CompareCardTitle { get; set; }
        public List<ComparedCards> allCardData { get; set; }
    }
    public class ComparedCards
    {
        public string AnnualFeesContent { get; set; }
        public string AnnualFeeWaiverContent { get; set; }
        public string AnnualFeeAmount { get; set; }
        public string ApplyNow { get; set; }
        public string AvgBalReqContent { get; set; }
        public string BirthdayMonthContent { get; set; }
        public string CardImage { get; set; }
        public string CashWithdrawContent { get; set; }
        public string ChargesContent { get; set; }
        public string ChequeDDPOContent { get; set; }
        public string DCAnnualFeesContent { get; set; }
        public string DCIssuanceFeeContent { get; set; }
        public string DiningDelightContent { get; set; }
        public string DiningDelightsContent { get; set; }
        public string DiningOutContent { get; set; }
        public string EntertaimentContent { get; set; }
        public string EntertainmentContent { get; set; }
        public string FuelSurchargeContent { get; set; }
        public string InitialFundingContent { get; set; }
        public string InsuranceBenefitsContent { get; set; }
        public string InsuranceContent { get; set; }
        public string JoiningFeeAmount { get; set; }
        public string JoiningFeeContent { get; set; }
        public string JoiningFeesContent { get; set; }
        public string LossCardLiabilityContent { get; set; }
        public string LoungeAccessContent { get; set; }
        public string MonCashDepLimitContent { get; set; }
        public string MonQuaAvgBalContent { get; set; }
        public string MovieDealsContent { get; set; }
        public string MovieMealsContent { get; set; }
        public string NeftRtgsTranContent { get; set; }
        public string OnlineTransactionContent { get; set; }
        public string OtherBenefitsContent { get; set; }
        public string RewardStructContent { get; set; }
        public string RewardStructureContent { get; set; }
        public string ShoppingContent { get; set; }
        public string SpecialFeaturesContent { get; set; }
        public decimal Sequence { get; set; }
        public string Title { get; set; }
        public string TransactionLimitContent { get; set; }
        public string WelcomeBenefitsContent { get; set; }
        public Buttons Button1 { get; set; }
        public Buttons Button2 { get; set; }
        public string Logo_Webp_Image { get; set; }
        public string LogoImage { get; set; }
        public string Categories { get; set; }
        //public int id {  get; set; }
    }


    public class Buttons
    {
        public string GUID { get; set; }
        public string href { get; set; }
        public string text { get; set; }
    }

}