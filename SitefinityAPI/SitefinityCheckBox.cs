using LinqToTwitter;
using System;
using System.Collections.Generic;
using System.Linq;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.GenericContent.Model;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Utilities.TypeConverters;

namespace AxisBank_Revamp.SitefinityAPI
{
    public class SitefinityCheckBox
    {
        public List<string> GetCheckboxListData(string dynamicContentTypeName, string CheckboxListField)
        {
            // Initialize the DynamicModuleManager
            DynamicModuleManager dynamicModuleManager = DynamicModuleManager.GetManager();

            // Define the type of the dynamic content item
            Type dynamicContentType = TypeResolutionService.ResolveType(dynamicContentTypeName);


            // Retrieve the dynamic content items
            var dynamicContentItems = dynamicModuleManager.GetDataItems(dynamicContentType)
                .Where(i => i.Status == ContentLifecycleStatus.Live && i.Visible);

            List<string> checkboxListValues = new List<string>();
            // Loop through the items and retrieve the checkbox list field data
            foreach (DynamicContent item in dynamicContentItems)
            {
                // Retrieve the checkbox list field value (assuming it's named "CheckboxListField")
                var checkboxListField = item.GetValue<ChoiceOption>(CheckboxListField);

                // The value will be a comma-separated string
                var values = checkboxListField.Text.Split(new[] { ',' }, StringSplitOptions.RemoveEmptyEntries);

                // Add the values to the list
                checkboxListValues.AddRange(values);
            }

            // Return the list of checkbox list values
            return checkboxListValues;
        }
    }
}

