using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Net.Http.Headers;
using System.Web;
using static SitefinityWebApp.Common.NewCommon;
using Telerik.Sitefinity.Data;
using Telerik.Sitefinity.DynamicModules.Model;
using Telerik.Sitefinity.DynamicModules;
using Telerik.Sitefinity.Lifecycle;
using Telerik.Sitefinity.Model;
using Telerik.Sitefinity.Utilities.TypeConverters;
using Telerik.Sitefinity.Versioning;
using System.Net.Http;
using Telerik.Sitefinity;
using System.IO;
using Telerik.Sitefinity.Modules.Libraries;
using System.Threading.Tasks;
using System.Web.Hosting;
using System.Text.RegularExpressions;
using Telerik.Sitefinity.Workflow;
using System.Net;
using System.Activities.Statements;
using Telerik.Sitefinity.Libraries.Model;
using Telerik.Sitefinity.Utilities;

namespace SitefinityWebApp.Mvc.Models
{
    public class FileName
    {

        public static void UPLOADImg(string imageUrl, string imageTitle)
        {
            LibrariesManager librariesManager = LibrariesManager.GetManager();
            //Album targetAlbum = librariesManager.GetAlbums().FirstOrDefault();
            //if (targetAlbum == null)
            //{
            //    targetAlbum = librariesManager.CreateAlbum();
            //    targetAlbum.Title = "BlogsImages";
            //    librariesManager.SaveChanges();
            //}
            Album targetAlbum = librariesManager.GetAlbums()
    .FirstOrDefault(a => a.Title == "BlogsImages")
    ?? CreateBlogsImagesAlbum(librariesManager);

            // if (targetAlbum.Title=="BlogsImg") {
            using (WebClient client = new WebClient())
            {
                try
                {
                    string fileName = Path.GetFileName(imageUrl);
                    string extension = Path.GetExtension(new Uri(imageUrl).LocalPath);
                    // Download image data
                    byte[] imageData = client.DownloadData(imageUrl);
                    //string imagePath = @"D:\nasa.png";
                    //byte[] imageData = File.ReadAllBytes(imagePath);

                    // Create image in Sitefinity
                    Image newImage = librariesManager.CreateImage();
                    newImage.Title = imageTitle;
                    newImage.Parent = targetAlbum;
                    librariesManager.RecompileAndValidateUrls(newImage);
                    // Upload the image
                    using (MemoryStream stream = new MemoryStream(imageData))                        
                    {
                        librariesManager.Upload(newImage, stream, extension);
                    }

                    librariesManager.SaveChanges();

                    Console.WriteLine($"Successfully imported: {fileName}");
                   // UPLOADWebpImg(imageUrl, imageTitle);
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Failed to import {imageUrl}: {ex.Message}");
                }

            }
            //}
        }

        public static void UPLOADWebpImg(string imageUrl, string imageTitle)
        {
            LibrariesManager librariesManager = LibrariesManager.GetManager();
            Album targetAlbum = librariesManager.GetAlbums()
    .FirstOrDefault(a => a.Title == "BlogsImages_Webp")
    ?? CreateBlogsWebpImagesAlbum(librariesManager);

            // if (targetAlbum.Title=="BlogsImg") {
            using (WebClient client = new WebClient())
            {
                try
                {
                    string fileName = Path.GetFileName(imageUrl);
                    string extension = Path.GetExtension(new Uri(imageUrl).LocalPath);
                    byte[] imageData = client.DownloadData(imageUrl);
                    Image newImage = librariesManager.CreateImage();
                    newImage.Title = imageTitle;
                    newImage.Parent = targetAlbum;
                    librariesManager.RecompileAndValidateUrls(newImage);
                    using (MemoryStream stream = new MemoryStream(imageData))
                    {
                        librariesManager.Upload(newImage, stream, ".webp");
                    }

                    librariesManager.SaveChanges();

                    Console.WriteLine($"Successfully imported: {fileName}");
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Failed to import {imageUrl}: {ex.Message}");
                }

            }
            //}
        }

        private static Album CreateBlogsWebpImagesAlbum(LibrariesManager manager)
        {
            Album album = manager.CreateAlbum();
            album.Title = "BlogsImages_Webp";
            manager.SaveChanges();
            return album;
        }

        private static Album CreateBlogsImagesAlbum(LibrariesManager manager)
        {
            Album album = manager.CreateAlbum();
            album.Title = "BlogsImages";
            manager.SaveChanges();
            return album;
        }
    }
}