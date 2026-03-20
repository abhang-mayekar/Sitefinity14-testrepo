using Azure.Identity;
using Azure.Security.KeyVault.Secrets;
using Microsoft.Azure.KeyVault;
using Microsoft.IdentityModel.Clients.ActiveDirectory;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using System.Text;
using System.Threading.Tasks;
using System.Web;
using System.Web.Mvc;
using Telerik.Sitefinity.Configuration;

namespace AxisBank_Revamp
{
    public class KeyVaultManager
    {
        //        private const string CLIENT_ID = "1c11e292-42b5-46b4-9cd3-b4520127036d";
        //    private const string CLIENT_SECRET = "_ML8Q~CjqIJHdGcMBuEFdWnqVWkxXE_cFK17eaLz";
        //    private const string BASE_URI = "https://axisbankdevkeyvault.vault.azure.net/";
        //    private KeyVaultClient client;

        //    public KeyVaultClient Client
        //    {
        //        get
        //        {
        //            if (this.client == null)
        //            {
        //                this.client = new KeyVaultClient(new KeyVaultClient.AuthenticationCallback(GetToken));
        //            }

        //            return this.client;
        //        }
        //    }

        //    public override SecretDataMode Mode
        //    {
        //        get { return SecretDataMode.Link; }
        //    }

        //    public override string Resolve(string key)
        //    {
        //        try
        //        {
        //            var result = this.Client.GetSecretAsync(BASE_URI + @"/secrets/" + key).Result;
        //            if (result != null)
        //            {
        //                return result.Value;
        //            }

        //            return null;
        //        }
        //        catch (Exception e)
        //        {
        //            // TODO: Log
        //            return null;
        //        }
        //    }

        //    public override string GenerateKey(string value)
        //    {
        //        return Regex.Replace(value, "[^0-9a-zA-Z-]", "-"); // Azure KeyVault only accepts letters, numbers and dashes in the name so replace everything else with a dash
        //    }

        //    private async Task<string> GetToken(string authority, string resource, string scope)
        //    {
        //        var authContext = new AuthenticationContext(authority);
        //        ClientCredential clientCred = new ClientCredential(CLIENT_ID, CLIENT_SECRET);
        //        var result = await authContext.AcquireTokenAsync(resource, clientCred);

        //        if (result == null)
        //            throw new InvalidOperationException("Failed to obtain the JWT token");

        //        return result.AccessToken;
        //    }

        //    public byte[] GetHash(string inputString)
        //    {
        //        HashAlgorithm algorithm = SHA256.Create();
        //        return algorithm.ComputeHash(Encoding.UTF8.GetBytes(inputString));
        //    }

        //    public string GetHashString(string inputString)
        //    {
        //        StringBuilder sb = new StringBuilder();
        //        foreach (byte b in GetHash(inputString))
        //            sb.Append(b.ToString("X2"));

        //        return sb.ToString();
        //    }
        //}
        //}

        private static string path = AppDomain.CurrentDomain.BaseDirectory + @"CustomErrorLog\";
        public static string GetSecretFromKeyVault(string keyVaultName, string secretName)
        {
            try
            {
                var vaultUri = $"{keyVaultName}";

                var credential = new DefaultAzureCredential();
                var client = new SecretClient(new Uri(vaultUri), credential);

                KeyVaultSecret secret = client.GetSecret(secretName);

                return secret.Value;
            }
            catch (Exception ex)
            {
                string logMessage = $"{DateTime.Now}: {ex.Message}\n{ex.StackTrace}\n\n";
                System.IO.File.AppendAllText(path + "log.txt", logMessage);
                throw new Exception(logMessage);
            }
        }
    }
}