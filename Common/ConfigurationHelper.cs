using System;
using System.Configuration;
using System.Linq;
using System.Xml.Linq;
using AxisBank_Revamp.Common;
using Azure.Identity;
using Azure.Security.KeyVault.Secrets;

public static class ConfigurationHelper
{
    private static SecretClient SecretClient { get; set; }
    static string keyVaultName = AppSettings.keyVaultName;
    static string secretNameDB = AppSettings.secretNameDB;
    static ConfigurationHelper()
    {
        var keyVaultName = AppSettings.keyVaultName;
        if (string.IsNullOrEmpty(keyVaultName))
        {
            throw new Exception("KeyVaultName environment variable is not set.");
        }

        // Initialize the SecretClient to access Azure Key Vault
        SecretClient = new SecretClient(new Uri($"https://{keyVaultName}.vault.azure.net/"), new DefaultAzureCredential());
    }

    //public static void ReplacePlaceholders(string dataConfigPath)
    //{
    //    // Load the DataConfig.config file
    //    //XDocument doc = XDocument.Load(dataConfigPath);

    //    // Find all connectionString elements
    //    //var connectionStrings = doc.Descendants("add")
    //    //                           .Where(e => e.Attribute("connectionString") != null);

    //    XDocument doc = XDocument.Load(dataConfigPath);

    //    //// Find the placeholder element in the connectionStrings section
    //    //var placeholderElement = doc.Descendants("connectionStrings")
    //    //                            .FirstOrDefault()?.Attributes().FirstOrDefault();

    //    //if (placeholderElement != null && placeholderElement.Value.Contains("{"))
    //    //{
    //    var connectionStringsElement = doc.Descendants("connectionStrings").FirstOrDefault();

    //    if (connectionStringsElement != null)
    //    {
    //        // Look for the placeholder within connectionStrings element
    //        var placeholderElement = connectionStringsElement.Nodes()
    //            .OfType<XText>()
    //            .FirstOrDefault(x => x.Value.Contains("{"));

    //        var placeholder = placeholderElement.Value.Trim('{', '}', ' ', '\n', '\r','\t');

    //        // Fetch the entire <add> element string from Azure Key Vault
    //        string secretValue = KeyVaultManager.GetSecretFromKeyVault(AppSettings.keyVaultName, placeholder);

    //        if (!string.IsNullOrEmpty(secretValue))
    //        {
    //            // Parse the secret value into an XElement
    //            var newConnectionStringElement = XElement.Parse(secretValue);

    //            // Replace the placeholder with the actual <add> element
    //            placeholderElement.ReplaceWith(newConnectionStringElement);
    //        }
    //        else
    //        {
    //            throw new Exception($"Secret '{placeholder}' not found in Azure Key Vault.");
    //        }
    //    }
    //    else
    //    {
    //        throw new Exception("No valid placeholder found in DataConfig.config.");
    //    }
    //    doc.Save(dataConfigPath);
    //    //foreach (var connectionStringElement in connectionStrings)
    //    //{
    //    //    var connectionString = connectionStringElement.Attribute("connectionString").Value;

    //    //    // Find the placeholder element in the connectionStrings section
    //    //    var placeholderElement = doc.Descendants("connectionStrings")
    //    //                                .FirstOrDefault()?.Elements().FirstOrDefault();

    //    //    if (placeholderElement != null && placeholderElement.Value.Contains("{"))
    //    //    {
    //    //        var placeholder = placeholderElement.Value.Trim('{', '}');

    //    //        // Fetch the entire <add> element string from Azure Key Vault
    //    //        string secretValue = KeyVaultManager.GetSecretFromKeyVault(AppSettings.keyVaultName, placeholder);

    //    //        if (!string.IsNullOrEmpty(secretValue))
    //    //        {
    //    //            // Parse the secret value into an XElement
    //    //            var newConnectionStringElement = XElement.Parse(secretValue);

    //    //            // Replace the placeholder with the actual <add> element
    //    //            placeholderElement.ReplaceWith(newConnectionStringElement);
    //    //        }
    //    //        else
    //    //        {
    //    //            throw new Exception($"Secret '{placeholder}' not found in Azure Key Vault.");
    //    //        }
    //    //    }
    //    //    else
    //    //    {
    //    //        throw new Exception("No valid placeholder found in DataConfig.config.");
    //    //    }

    //    //    // Save the updated DataConfig.config file
    //    //    // doc.Save(configFilePath);

    //    //    //// Check if the connection string contains a placeholder
    //    //    //if (connectionString.Contains("{"))
    //    //    //{
    //    //    //    var placeholder = ExtractPlaceholder(connectionString);
    //    //    //    var secretValue = KeyVaultManager.GetSecretFromKeyVault(AppSettings.keyVaultName, placeholder);

    //    //    //    if (!string.IsNullOrEmpty(secretValue.ToString()))
    //    //    //    {
    //    //    //        // Replace the placeholder with the secret value
    //    //    //        //connectionStringElement.Attribute("connectionString").Value = connectionString.Replace($"{{{placeholder}}}", secretValue.ToString());
    //    //    //        var newConnectionStringElement = XElement.Parse(secretValue);

    //    //    //        // Replace the placeholder with the actual <add> element
    //    //    //        placeholderElement.ReplaceWith(newConnectionStringElement);
    //    //    //    }
    //    //    //    else
    //    //    //    {
    //    //    //        throw new Exception($"Secret for placeholder '{placeholder}' not found in Azure Key Vault.");
    //    //    //    }
    //    //}



    //    //foreach (ConnectionStringSettings connectionString in ConfigurationManager.ConnectionStrings)
    //    //{
    //    //    if (connectionString.ConnectionString.Contains("{"))
    //    //    {
    //    //        var placeholder = ExtractPlaceholder(connectionString.ConnectionString);
    //    //        var secretValue = GetSecretFromKeyVault(placeholder);

    //    //        if (!string.IsNullOrEmpty(secretValue))
    //    //        {
    //    //            connectionString.ConnectionString = connectionString.ConnectionString.Replace($"{{{placeholder}}}", secretValue);
    //    //        }
    //    //        else
    //    //        {
    //    //            throw new Exception($"Secret for placeholder '{placeholder}' not found in Azure Key Vault.");
    //    //        }
    //    //    }
    //    //}
    //}

    private static string GetSecretFromKeyVault(string secretName)
    {
        try
        {
            // Fetch the secret value from Azure Key Vault
            KeyVaultSecret secret = SecretClient.GetSecret(secretName);
            return secret.Value;
        }
        catch (Exception ex)
        {
            // Handle exceptions (e.g., secret not found)
            Console.WriteLine($"Error retrieving secret '{secretName}' from Azure Key Vault: {ex.Message}");
            return null;
        }
    }

    private static string ExtractPlaceholder(string connectionString)
    {
        var startIndex = connectionString.IndexOf("{") + 1;
        var endIndex = connectionString.IndexOf("}");
        return connectionString.Substring(startIndex, endIndex - startIndex);
    }
}
