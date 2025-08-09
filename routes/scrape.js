// // const express = require("express");
// // const router = express.Router();
// // const { scrapeByLocation } = require("../scraper/zomatoScraper");
// // console.log("hello route")
// // // GET /api/data/location?city=kolkata&area=park-street&limit=5
// // router.get("/location", async (req, res) => {
// //   const { city, area, limit } = req.query;
// //   console.log("city", "limit", city, limit)

// //   if (!city) return res.status(400).json({ error: "city parameter is required" });

// //   try {
// //     const max = parseInt(limit) || parseInt(process.env.AREA_LIMIT) || 5;
// //     console.log("max", max)
// //     const data = await scrapeByLocation(city, area || "", max);
// //     res.json({ message: `${data.length} results for ${city}`, data });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: "Scraping failed", details: err.message });
// //   }
// // });




// // module.exports = router;
// // const express = require("express");
// // const router = express.Router();
// // const { scrapeByLocation } = require("../scraper/zomatoScraper");
// // const puppeteer = require("puppeteer-extra");
// // const Stealth = require("puppeteer-extra-plugin-stealth");
// // puppeteer.use(Stealth());

// // // Sleep helper to replace page.waitForTimeout
// // const sleep = ms => new Promise(r => setTimeout(r, ms));

// // router.get("/location", async (req, res) => {
// //   const { city, area, limit } = req.query;
// //   if (!city) return res.status(400).json({ error: "city parameter is required" });

// //   try {
// //     const max = parseInt(limit) || parseInt(process.env.AREA_LIMIT) || 5;
// //     const links = await scrapeByLocation(city, area || "", max);

// //     const browser = await puppeteer.launch({
// //       headless: true,
// //       args: ["--no-sandbox", "--disable-setuid-sandbox"],
// //     });
// //     const page = await browser.newPage();

// //     const details = [];

// //     for (const link of links) {
// //       await page.goto(link, { waitUntil: "networkidle2" });
// //       await sleep(1000);

// //       if (details.length === 0) {
// //     const html = await page.content();
// //     console.log("===== DEBUG HTML START =====");
// //     console.log(html);
// //     console.log("===== DEBUG HTML END =====");
// //   }

// //       // 1. Name
// //       const name = await page.$eval("h1", el => el.innerText.trim()).catch(() => "N/A");

// //       // 2. Address: Extract the line immediately after <h1>
// //       // const address = await page.evaluate(() => {
// //       //   const h1 = document.querySelector("h1");
// //       //   if (!h1 || !h1.nextSibling) return "N/A";
// //       //   const text = h1.nextSibling.textContent.trim();
// //       //   return text || "N/A";
// //       // });

// //       //const address = 0;
// //       const address = await page.evaluate(() => {
// //         // Try known selectors first
// //         let el = document.querySelector("[data-testid='address']");
// //         if (el) return el.innerText.trim();

// //         el = document.querySelector("address");
// //         if (el) return el.innerText.trim();

// //         // Fallback: search text nodes containing "Address"
// //         const allEls = Array.from(document.querySelectorAll("p, span, div"));
// //         for (const e of allEls) {
// //           if (e.innerText && e.innerText.toLowerCase().includes("address")) {
// //             return e.innerText.trim();
// //           }
// //         }
// //         return "N/A";
// //       });

// // // phone

// //           const phone = await page.$eval("a[href^='tel:']", el => el.innerText.trim()).catch(() => "N/A");
// //       details.push({ link, name, address, phone });
// //     }

// //     await browser.close();
// //     res.json({
// //       message: `Fetched details for ${details.length} restaurants in ${city}`,
// //       details,
// //     });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: "Failed to fetch restaurant details", message: err.message });
// //   }
// // });

// // module.exports = router;



// // const express = require("express");
// // const router = express.Router();
// // const { scrapeByLocation } = require("../scraper/zomatoScraper");
// // const puppeteer = require("puppeteer-extra");
// // const Stealth = require("puppeteer-extra-plugin-stealth");
// // const cheerio = require("cheerio");

// // puppeteer.use(Stealth());

// // // Sleep helper
// // const sleep = ms => new Promise(r => setTimeout(r, ms));

// // router.get("/location", async (req, res) => {
// //   const { city, area, limit } = req.query;
// //   if (!city) return res.status(400).json({ error: "city parameter is required" });

// //   try {
// //     const max = parseInt(limit) || parseInt(process.env.AREA_LIMIT) || 5;
// //     const links = await scrapeByLocation(city, area || "", max);

// //     const browser = await puppeteer.launch({
// //       headless: true,
// //       args: ["--no-sandbox", "--disable-setuid-sandbox"],
// //     });
// //     const page = await browser.newPage();

// //     const details = [];

// //     for (const link of links) {
// //       await page.goto(link, { waitUntil: "networkidle2" });
// //       await sleep(1000);

// //       // 1. Restaurant Name
// //       const name = await page.$eval("h1", el => el.innerText.trim()).catch(() => "N/A");

// //       // 2. Address Fetch Logic
// //       let address = await page.evaluate(() => {
// //         // Direct selectors Zomato sometimes uses
// //         let el = document.querySelector("[data-testid='restaurant-address']");
// //         if (el) return el.innerText.trim();

// //         el = document.querySelector("address");
// //         if (el) return el.innerText.trim();

// //         el = document.querySelector(".sc-bLQqVy");
// //         if (el) return el.innerText.trim();

// //         return null; // Continue to Cheerio parsing
// //       });

// //       // If direct selectors failed, parse HTML with Cheerio
// //       if (!address) {
// //         const html = await page.content();
// //         const $ = cheerio.load(html);

// //         address =
// //           $("address").text().trim() ||
// //           $("[data-testid='restaurant-address']").text().trim() ||
// //           $(".sc-bLQqVy").first().text().trim();

// //         // Fallback: search for short text containing "Floor" or "Area"
// //         if (!address) {
// //           $("*").each((_, el) => {
// //             const text = $(el).text().trim();
// //             if (
// //               /address/i.test(text) ||
// //               /floor/i.test(text) ||
// //               /area/i.test(text)
// //             ) {
// //               if (text.length > 10 && text.length < 200) {
// //                 address = text;
// //                 return false; // stop loop
// //               }
// //             }
// //           });
// //         }
// //       }

// //       if (!address) address = "N/A";

// //       // 3. Phone Number
// //       const phone = await page.$eval("a[href^='tel:']", el => el.innerText.trim()).catch(() => "N/A");

// //       details.push({ link, name, address, phone });
// //     }

// //     await browser.close();

// //     res.json({
// //       message: `Fetched details for ${details.length} restaurants in ${city}`,
// //       details,
// //     });

// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: "Failed to fetch restaurant details", message: err.message });
// //   }
// // });

// // module.exports = router;



// // const express = require("express");
// // const router = express.Router();
// // const { scrapeByLocation } = require("../scraper/zomatoScraper");
// // const puppeteer = require("puppeteer-extra");
// // const Stealth = require("puppeteer-extra-plugin-stealth");
// // const cheerio = require("cheerio");

// // puppeteer.use(Stealth());

// // // Sleep helper
// // const sleep = ms => new Promise(r => setTimeout(r, ms));

// // router.get("/location", async (req, res) => {
// //   const { city, area, limit } = req.query;
// //   if (!city) return res.status(400).json({ error: "city parameter is required" });

// //   try {
// //     const max = parseInt(limit) || parseInt(process.env.AREA_LIMIT) || 5;
// //     const links = await scrapeByLocation(city, area || "", max);

// //     const browser = await puppeteer.launch({
// //       headless: true,
// //       args: ["--no-sandbox", "--disable-setuid-sandbox"],
// //     });
// //     const page = await browser.newPage();

// //     const details = [];

// //     for (const link of links) {
// //       await page.goto(link, { waitUntil: "networkidle0" });
// //       await sleep(1500); // Give React components time to render

// //       // 1. Restaurant Name
// //       const name = await page.$eval("h1", el => el.innerText.trim()).catch(() => "N/A");

// //       // 2. Address — robust extraction
// //       let address = null;

// //       // First, try a clean DOM extraction
// //       address = await page.evaluate(() => {
// //         let el =
// //           document.querySelector("[data-testid='restaurant-address']") ||
// //           document.querySelector("address");

// //         if (el) {
// //           // Remove any nested elements that are not part of address
// //           el.querySelectorAll("span, svg, div").forEach(e => e.remove());
// //           return el.innerText.trim();
// //         }
// //         return null;
// //       });

// //       // If that fails, use Cheerio for multiple attempts
// //       if (!address) {
// //         const html = await page.content();
// //         const $ = cheerio.load(html);

// //         // Try known stable patterns
// //         address =
// //           $("address").first().text().trim() ||
// //           $("[data-testid='restaurant-address']").first().text().trim();

// //         // If still empty, find paragraph/div containing 'Address' label
// //         if (!address) {
// //           $("p, div").each((_, el) => {
// //             const text = $(el).text().trim();
// //             if (
// //               /address/i.test(text) &&
// //               !/ratings|reviews|star/i.test(text) && // Exclude rating containers
// //               text.length > 10 &&
// //               text.length < 200
// //             ) {
// //               address = text;
// //               return false; // Stop loop
// //             }
// //           });
// //         }
// //       }

// //       if (!address) address = "N/A";

// //       // 3. Phone Number
// //       const phone = await page.$eval("a[href^='tel:']", el => el.innerText.trim()).catch(() => "N/A");

// //       details.push({ link, name, address, phone });
// //     }

// //     await browser.close();

// //     res.json({
// //       message: `Fetched details for ${details.length} restaurants in ${city}`,
// //       details,
// //     });

// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({
// //       error: "Failed to fetch restaurant details",
// //       message: err.message,
// //     });
// //   }
// // });

// // module.exports = router;




// // const express = require("express");
// // const router = express.Router();
// // const { scrapeByLocation } = require("../scraper/zomatoScraper");
// // const puppeteer = require("puppeteer-extra");
// // const Stealth = require("puppeteer-extra-plugin-stealth");
// // const cheerio = require("cheerio");

// // puppeteer.use(Stealth());

// // // Sleep helper
// // const sleep = ms => new Promise(r => setTimeout(r, ms));

// // router.get("/location", async (req, res) => {
// //   const { city, area, limit } = req.query;
// //   if (!city) return res.status(400).json({ error: "city parameter is required" });

// //   try {
// //     const max = parseInt(limit) || parseInt(process.env.AREA_LIMIT) || 5;
// //     const links = await scrapeByLocation(city, area || "", max);

// //     const browser = await puppeteer.launch({
// //       headless: true,
// //       args: ["--no-sandbox", "--disable-setuid-sandbox"],
// //     });

// //     const page = await browser.newPage();
// //     // Use a desktop UA to get the desktop layout consistently
// //     await page.setUserAgent(
// //       "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114 Safari/537.36"
// //     );

// //     const details = [];

// //     for (const link of links) {
// //       await page.goto(link, { waitUntil: "networkidle0" });
// //       // wait for the header to be present; this is where the name + address area renders
// //       await page.waitForSelector("h1", { timeout: 8000 }).catch(() => {});

// //       // Small delay so React can finish rendering header area
// //       await sleep(600);

// //       // Robust DOM-based address extraction:
// //       let address = await page.evaluate(() => {
// //         const SCOREOUT = text => /report an error|reviews are better|view menus in app|continue in app|continue in browser|booking|book a table|order online|reviews|menu/i.test(text);

// //         // Address-like heuristic: comma + any of these keywords OR contains digit + street-like words
// //         const isAddressLike = text => {
// //           if (!text) return false;
// //           const t = text.trim();
// //           if (t.length < 8 || t.length > 300) return false;
// //           if (!/,/.test(t) && !/\d/.test(t)) {
// //             // also accept if it contains strong keywords without comma
// //             return /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata|delhi|mumbai/i.test(t);
// //           }
// //           return /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata|delhi|mumbai/i.test(t) || /\d+/.test(t);
// //         };

// //         const h1 = document.querySelector("h1");
// //         if (h1) {
// //           // Walk siblings right after h1 to find the address block
// //           let node = h1.nextElementSibling;
// //           let attempt = 0;
// //           while (node && attempt < 10) { // limit how many siblings we scan
// //             const txt = (node.innerText || "").trim();
// //             const lower = txt.toLowerCase();

// //             // Skip obviously non-address blocks (ratings, buttons, price, call, share etc.)
// //             if (!txt || SCOREOUT(txt)) {
// //               node = node.nextElementSibling;
// //               attempt++;
// //               continue;
// //             }
// //             if (/^\₹|^₹|^call\b|^share\b|^direction\b|^view gallery\b|^reviews\b/i.test(txt)) {
// //               node = node.nextElementSibling;
// //               attempt++;
// //               continue;
// //             }

// //             // If this sibling looks address-like, return it
// //             if (isAddressLike(txt)) {
// //               // remove inner child hints like "copy" or "direction" if present
// //               // join lines but remove short tokens like "copy"
// //               const cleaned = txt.split("\n")
// //                 .map(s => s.trim())
// //                 .filter(s => s && !/^(copy|direction|call|share)$/i.test(s))
// //                 .join(", ");
// //               return cleaned;
// //             }

// //             // As another heuristic: sometimes the address is inside a child element inside this sibling
// //             // Look for child elements that individually look address-like
// //             const children = Array.from(node.querySelectorAll("p, span, div, a"));
// //             for (const c of children) {
// //               const ctxt = (c.innerText || "").trim();
// //               if (ctxt && isAddressLike(ctxt) && !SCOREOUT(ctxt)) {
// //                 return ctxt;
// //               }
// //             }

// //             node = node.nextElementSibling;
// //             attempt++;
// //           }
// //         }

// //         // If we didn't find via h1 siblings, try finding a top-level "Direction" or "info-line" grouping
// //         const possibleLabels = Array.from(document.querySelectorAll("div, p, span"));
// //         for (let i = 0; i < Math.min(possibleLabels.length, 200); i++) {
// //           const el = possibleLabels[i];
// //           const t = (el.innerText || "").trim();
// //           if (!t) continue;
// //           if (t.length > 10 && t.length < 300 && /direction|copy|open|closed|for two|₹|call/i.test(t) === false) {
// //             if (isAddressLike(t) && !/report an error|continue in app|view menus in app/i.test(t)) {
// //               return t;
// //             }
// //           }
// //         }

// //         return null;
// //       });

// //       // If DOM evaluation failed, fallback to Cheerio but with strict filtering:
// //       if (!address) {
// //         const html = await page.content();
// //         const $ = cheerio.load(html);

// //         // Search near top of body for address-like text and exclude known junk
// //         let found = null;

// //         // limit search to first 80 elements to prefer header area over modals/footer
// //         const elems = $("body *").slice(0, 80);
// //         elems.each((i, el) => {
// //           if (found) return;
// //           const text = $(el).text().trim();
// //           if (!text || text.length < 8 || text.length > 300) return;
// //           const lower = text.toLowerCase();
// //           if (/report an error|continue in app|view menus in app|reviews are better|send otp|sign in|log in/.test(lower)) return;
// //           // heuristics: comma + street/area/floor/road OR digits + street-like keywords
// //           if (/,/.test(text) && /street|road|floor|lane|area|chowringhee|park street|drive|avenue|kolkata|delhi|mumbai/i.test(text)) {
// //             found = text.replace(/\s+/g, " ").trim();
// //             return;
// //           }
// //           if (/\d/.test(text) && /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata/i.test(text)) {
// //             found = text.replace(/\s+/g, " ").trim();
// //             return;
// //           }
// //         });

// //         address = found || null;
// //       }

// //       if (!address) address = "N/A";

// //       // Phone number
// //       const phone = await page.$eval("a[href^='tel:']", el => el.innerText.trim()).catch(() => "N/A");

// //       details.push({ link, name: await page.$eval("h1", el => el.innerText.trim()).catch(() => "N/A"), address, phone });
// //     }

// //     await browser.close();

// //     res.json({
// //       message: `Fetched details for ${details.length} restaurants in ${city}`,
// //       details,
// //     });

// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: "Failed to fetch restaurant details", message: err.message });
// //   }
// // });

// // module.exports = router;


// // const express = require("express");
// // const puppeteer = require("puppeteer-extra");
// // const Stealth = require("puppeteer-extra-plugin-stealth");
// // const cheerio = require("cheerio");
// // puppeteer.use(Stealth());
// // const router = express.Router();
// // const sleep = ms => new Promise(r => setTimeout(r, ms));

// // const launchBrowser = () =>
// //   puppeteer.launch({
// //     headless: true, // or "new" if on >= Chrome 118
// //     args: [
// //       "--no-sandbox",
// //       "--disable-setuid-sandbox",
// //       "--disable-dev-shm-usage",
// //       "--disable-gpu",
// //       "--window-size=1280,800",
// //       "--lang=en-IN,en;q=0.9"
// //     ]
// //   });

// // async function getDetailsForLink(page, link) {
// //   await page.setUserAgent(
// //     "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
// //   );
// //   await page.setExtraHTTPHeaders({ "Accept-Language": "en-IN,en;q=0.9" });
// //   await page.setViewport({ width: 1280, height: 800 });

// //   // Navigate and give React some time
// //   await page.goto(link, { waitUntil: "domcontentloaded", timeout: 60000 });

// //   // Nudge lazy stuff
// //   await page.evaluate(() => window.scrollBy(0, window.innerHeight));
// //   await sleep(1000);

// //   // Prefer JSON-LD – most reliable in prod
// //   await page.waitForSelector("script[type='application/ld+json']", { timeout: 10000 }).catch(() => {});
// //   const html = await page.content();
// //   const $ = cheerio.load(html);

// //   let name = "N/A", address = "N/A", phone = "N/A";

// //   // Parse Restaurant JSON-LD (handles arrays & multiple scripts)
// //   $("script[type='application/ld+json']").each((_, el) => {
// //     try {
// //       let data = JSON.parse($(el).text());
// //       const arr = Array.isArray(data) ? data : [data];
// //       for (const d of arr) {
// //         if (d && (d["@type"] === "Restaurant" || (Array.isArray(d["@type"]) && d["@type"].includes("Restaurant")))) {
// //           name = d.name || name;
// //           if (d.address) {
// //             address = d.address.streetAddress ||
// //                       [d.address.houseNumber, d.address.streetAddress, d.address.addressLocality, d.address.addressRegion]
// //                         .filter(Boolean).join(", ") || address;
// //           }
// //           phone = (d.telephone || phone || "").toString().trim();
// //           break;
// //         }
// //       }
// //     } catch {}
// //   });

// //   // Fallback selectors if JSON-LD missing/different
// //   if (address === "N/A") {
// //     address =
// //       $("[data-testid='restaurant-address']").first().text().trim() ||
// //       $("address").first().text().trim() ||
// //       $(".sc-bLQqVy").first().text().trim() ||
// //       address;
// //   }

// //   // Name fallback
// //   if (name === "N/A") {
// //     const h1 = $("h1").first().text().trim();
// //     if (h1) name = h1;
// //   }

// //   // Phone fallback
// //   if (phone === "N/A") {
// //     phone = $("a[href^='tel:']").first().text().trim() || phone;
// //   }

// //   return { link, name, address, phone };
// // }

// // // In your route:
// // router.get("/location", async (req, res) => {
// //   const { city, area, limit } = req.query;
// //   if (!city) return res.status(400).json({ error: "city parameter is required" });

// //   try {
// //     const max = parseInt(limit) || parseInt(process.env.AREA_LIMIT) || 5;
// //     const links = await scrapeByLocation(city, area || "", max);

// //     const browser = await launchBrowser();
// //     const page = await browser.newPage();
// //     page.setDefaultNavigationTimeout(60000);
// //     page.setDefaultTimeout(30000);

// //     const details = [];
// //     for (const link of links) {
// //       try {
// //         details.push(await getDetailsForLink(page, link));
// //       } catch (e) {
// //         details.push({ link, name: "N/A", address: "N/A", phone: "N/A", error: e.message });
// //       }
// //     }
// //     await browser.close();

// //     res.json({
// //       message: `Fetched details for ${details.length} restaurants in ${city}`,
// //       details,
// //     });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: "Failed to fetch restaurant details", message: err.message });
// //   }
// // });





// const express = require("express");
// const router = express.Router();
// const { scrapeByLocation } = require("../scraper/zomatoScraper");
// const puppeteer = require("puppeteer-extra");
// const Stealth = require("puppeteer-extra-plugin-stealth");
// const cheerio = require("cheerio");
// const axios = require("axios");

// puppeteer.use(Stealth());

// // Sleep helper
// const sleep = ms => new Promise(r => setTimeout(r, ms));

// const DEFAULT_HEADERS = {
//   "User-Agent":
//     "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
//     "(KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
//   "Accept-Language": "en-IN,en;q=0.9",
// };

// // JSON-LD parser (your getInfo adapted to return { Name, Address, Phone } or null)
// async function getInfo(url) {
//   try {
//     const resp = await axios.get(url, {
//       headers: DEFAULT_HEADERS,
//       timeout: 15000,
//       maxRedirects: 5,
//       validateStatus: s => s >= 200 && s < 400,
//     });

//     const $ = cheerio.load(resp.data);
//     const scripts = $("script[type='application/ld+json']");

//     if (!scripts.length) {
//       return null;
//     }

//     let restaurant = null;

//     scripts.each((_, el) => {
//       if (restaurant) return;
//       let text = $(el).contents().text().trim();
//       if (!text) return;

//       try {
//         const parsed = JSON.parse(text);
//         const candidates = Array.isArray(parsed) ? parsed : [parsed];

//         for (const obj of candidates) {
//           if (!obj) continue;
//           const t = obj["@type"];
//           const types = Array.isArray(t) ? t : t ? [t] : [];
//           if (types.includes("Restaurant")) {
//             restaurant = obj;
//             break;
//           }
//         }
//       } catch (_) {}
//     });

//     if (!restaurant) {
//       // fallback: look inside @graph arrays
//       scripts.each((_, el) => {
//         if (restaurant) return;
//         try {
//           const parsed = JSON.parse($(el).contents().text().trim());
//           const graph = parsed && parsed["@graph"];
//           if (Array.isArray(graph)) {
//             for (const obj of graph) {
//               const t = obj && obj["@type"];
//               const types = Array.isArray(t) ? t : t ? [t] : [];
//               if (types.includes("Restaurant")) {
//                 restaurant = obj;
//                 break;
//               }
//             }
//           }
//         } catch (_) {}
//       });
//     }

//     if (!restaurant) return null;

//     const name = (restaurant.name || "").toString().trim() || null;

//     // Address handling
//     let address = null;
//     const addr = restaurant.address || {};
//     if (typeof addr === "string") {
//       address = addr.trim();
//     } else if (addr && typeof addr === "object") {
//       address =
//         (addr.streetAddress || "").toString().trim() ||
//         [addr.houseNumber, addr.streetAddress, addr.addressLocality, addr.addressRegion, addr.postalCode]
//           .filter(Boolean)
//           .map(x => x.toString().trim())
//           .join(", ") ||
//         null;
//     }

//     let phone = (restaurant.telephone || "").toString().trim();
//     if (!phone) {
//       // fallback: try tel: link in DOM
//       const tel = $("a[href^='tel:']").first().text().trim();
//       if (tel) phone = tel;
//     }
//     if (!phone) phone = null;

//     return { Name: name || null, Address: address || null, Phone: phone || null };
//   } catch (e) {
//     console.error(`[getInfo ERROR] ${url} — ${e.message}`);
//     return null;
//   }
// }

// // Heuristic DOM address extraction (runs inside page.evaluate)
// function domAddressExtractionScript() {
//   return (() => {
//     const SCOREOUT = text => /report an error|reviews are better|view menus in app|continue in app|continue in browser|booking|book a table|order online|reviews|menu|send otp|sign in|log in/i.test(text);

//     const isAddressLike = text => {
//       if (!text) return false;
//       const t = text.trim();
//       if (t.length < 8 || t.length > 300) return false;
//       if (!/,/.test(t) && !/\d/.test(t)) {
//         return /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata|delhi|mumbai/i.test(t);
//       }
//       return /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata|delhi|mumbai/i.test(t) || /\d+/.test(t);
//     };

//     const extractFromNode = node => {
//       if (!node) return null;
//       const txt = (node.innerText || "").trim();
//       if (!txt || SCOREOUT(txt)) return null;

//       // prefer child-level p/span that look address-like
//       const children = Array.from(node.querySelectorAll("p, span, div, a"));
//       for (const c of children) {
//         const ctxt = (c.innerText || "").trim();
//         if (ctxt && isAddressLike(ctxt) && !SCOREOUT(ctxt)) {
//           return ctxt;
//         }
//       }

//       if (isAddressLike(txt)) {
//         const cleaned = txt.split("\n")
//           .map(s => s.trim())
//           .filter(s => s && !/^(copy|direction|call|share)$/i.test(s))
//           .join(", ");
//         return cleaned;
//       }
//       return null;
//     };

//     const h1 = document.querySelector("h1");
//     if (h1) {
//       let node = h1.nextElementSibling;
//       let attempt = 0;
//       while (node && attempt < 12) {
//         const maybe = extractFromNode(node);
//         if (maybe) return maybe;
//         node = node.nextElementSibling;
//         attempt++;
//       }
//     }

//     // broader fallback: scan first N elements in DOM looking for address-like text
//     const candidates = Array.from(document.querySelectorAll("p, div, span, a")).slice(0, 200);
//     for (const el of candidates) {
//       const t = (el.innerText || "").trim();
//       if (!t) continue;
//       if (t.length < 8 || t.length > 300) continue;
//       if (SCOREOUT(t)) continue;
//       if (isAddressLike(t)) return t;
//     }

//     return null;
//   })();
// }

// router.get("/location", async (req, res) => {
//   const { city, area, limit } = req.query;
//   if (!city) return res.status(400).json({ error: "city parameter is required" });

//   try {
//     const max = parseInt(limit) || parseInt(process.env.AREA_LIMIT) || 5;
//     const links = await scrapeByLocation(city, area || "", max);

//     // Launch Puppeteer once (we may not use it for every link, but it's available)
//     const browser = await puppeteer.launch({
//       headless: true,
//       args: ["--no-sandbox", "--disable-setuid-sandbox"],
//     });

//     const page = await browser.newPage();
//     await page.setUserAgent(DEFAULT_HEADERS["User-Agent"]);

//     const details = [];

//     for (const link of links) {
//       // 1) First try JSON-LD via axios+cheerio (fast, no browser)
//       const info = await getInfo(link);

//       let name = info && info.Name ? info.Name : null;
//       let address = info && info.Address ? info.Address : null;
//       let phone = info && info.Phone ? info.Phone : null;

//       // If any important piece is missing, navigate with Puppeteer and fill gaps
//       if (!name || !address || !phone) {
//         try {
//           await page.goto(link, { waitUntil: "networkidle0", timeout: 30000 });
//         } catch (e) {
//           // navigation failed: continue and use whatever we have
//           console.warn(`[WARN] navigation failed for ${link}: ${e.message}`);
//         }

//         // Ensure header area has time to render
//         await page.waitForSelector("h1", { timeout: 8000 }).catch(() => {});
//         await sleep(500); // small extra wait

//         // if name missing, grab from h1
//         if (!name) {
//           name = await page.$eval("h1", el => el.innerText.trim()).catch(() => null);
//         }

//         // if address missing, use DOM heuristics
//         if (!address) {
//           address = await page.evaluate(domAddressExtractionScript).catch(() => null);
//           if (address) {
//             address = address.replace(/\s+/g, " ").trim();
//           }
//         }

//         // if phone missing, try tel: links on page
//         if (!phone) {
//           phone = await page.$eval("a[href^='tel:']", el => el.innerText.trim()).catch(() => null);
//           if (phone) phone = phone.trim();
//         }
//       }

//       // final normalization/fallbacks
//       if (!name) name = "N/A";
//       if (!address) address = "N/A";
//       if (!phone) phone = "N/A";

//       details.push({ link, name, address, phone });
//     }

//     await browser.close();

//     res.json({
//       message: `Fetched details for ${details.length} restaurants in ${city}`,
//       details,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to fetch restaurant details", message: err.message });
//   }
// });

// module.exports = router;




// const express = require("express");
// const router = express.Router();
// const { scrapeByLocation } = require("../scraper/zomatoScraper");
// const puppeteer = require("puppeteer-extra");
// const Stealth = require("puppeteer-extra-plugin-stealth");
// const cheerio = require("cheerio");
// const axios = require("axios");

// puppeteer.use(Stealth());

// // Sleep helper
// const sleep = ms => new Promise(r => setTimeout(r, ms));

// const DEFAULT_HEADERS = {
//   "User-Agent":
//     "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
//     "(KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
//   "Accept-Language": "en-IN,en;q=0.9",
// };

// // JSON-LD parser
// async function getInfo(url) {
//   try {
//     const resp = await axios.get(url, {
//       headers: DEFAULT_HEADERS,
//       timeout: 15000,
//       maxRedirects: 5,
//       validateStatus: s => s >= 200 && s < 400,
//     });

//     const $ = cheerio.load(resp.data);
//     const scripts = $("script[type='application/ld+json']");

//     if (!scripts.length) {
//       return null;
//     }

//     let restaurant = null;

//     scripts.each((_, el) => {
//       if (restaurant) return;
//       let text = $(el).contents().text().trim();
//       if (!text) return;
//       try {
//         const parsed = JSON.parse(text);
//         const candidates = Array.isArray(parsed) ? parsed : [parsed];
//         for (const obj of candidates) {
//           if (!obj) continue;
//           const t = obj["@type"];
//           const types = Array.isArray(t) ? t : t ? [t] : [];
//           if (types.includes("Restaurant")) {
//             restaurant = obj;
//             break;
//           }
//         }
//       } catch (_) {
//         // ignore parse errors here
//       }
//     });

//     if (!restaurant) {
//       // fallback: search inside @graph arrays
//       scripts.each((_, el) => {
//         if (restaurant) return;
//         try {
//           const parsed = JSON.parse($(el).contents().text().trim());
//           const graph = parsed && parsed["@graph"];
//           if (Array.isArray(graph)) {
//             for (const obj of graph) {
//               const t = obj && obj["@type"];
//               const types = Array.isArray(t) ? t : t ? [t] : [];
//               if (types.includes("Restaurant")) {
//                 restaurant = obj;
//                 break;
//               }
//             }
//           }
//         } catch (_) {
//           // ignore
//         }
//       });
//     }

//     if (!restaurant) return null;

//     const name = (restaurant.name || "").toString().trim() || null;

//     // Address handling
//     let address = null;
//     const addr = restaurant.address || {};
//     if (typeof addr === "string") {
//       address = addr.trim();
//     } else if (addr && typeof addr === "object") {
//       address =
//         (addr.streetAddress || "").toString().trim() ||
//         [addr.houseNumber, addr.streetAddress, addr.addressLocality, addr.addressRegion, addr.postalCode]
//           .filter(Boolean)
//           .map(x => x.toString().trim())
//           .join(", ") ||
//         null;
//     }

//     let phone = (restaurant.telephone || "").toString().trim();
//     if (!phone) {
//       const tel = $("a[href^='tel:']").first().text().trim();
//       if (tel) phone = tel;
//     }
//     if (!phone) phone = null;

//     return { Name: name || null, Address: address || null, Phone: phone || null };
//   } catch (e) {
//     console.error(`[getInfo ERROR] ${url} — ${e.message}`);
//     return null;
//   }
// }

// // DOM extraction function passed to page.evaluate directly
// function domAddressExtraction() {
//   const SCOREOUT = text =>
//     /report an error|reviews are better|view menus in app|continue in app|continue in browser|booking|book a table|order online|reviews|menu|send otp|sign in|log in/i.test(
//       text
//     );

//   const isAddressLike = text => {
//     if (!text) return false;
//     const t = text.trim();
//     if (t.length < 8 || t.length > 300) return false;
//     if (!/,/.test(t) && !/\d/.test(t)) {
//       return /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata|delhi|mumbai/i.test(t);
//     }
//     return /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata|delhi|mumbai/i.test(t) || /\d+/.test(t);
//   };

//   const extractFromNode = node => {
//     if (!node) return null;
//     const txt = (node.innerText || "").trim();
//     if (!txt || SCOREOUT(txt)) return null;

//     const children = Array.from(node.querySelectorAll("p, span, div, a"));
//     for (const c of children) {
//       const ctxt = (c.innerText || "").trim();
//       if (ctxt && isAddressLike(ctxt) && !SCOREOUT(ctxt)) {
//         return ctxt;
//       }
//     }

//     if (isAddressLike(txt)) {
//       const cleaned = txt
//         .split("\n")
//         .map(s => s.trim())
//         .filter(s => s && !/^(copy|direction|call|share)$/i.test(s))
//         .join(", ");
//       return cleaned;
//     }
//     return null;
//   };

//   const h1 = document.querySelector("h1");
//   if (h1) {
//     let node = h1.nextElementSibling;
//     let attempt = 0;
//     while (node && attempt < 12) {
//       const maybe = extractFromNode(node);
//       if (maybe) return maybe;
//       node = node.nextElementSibling;
//       attempt++;
//     }
//   }



// perfect code ache s raho

//   const candidates = Array.from(document.querySelectorAll("p, div, span, a")).slice(0, 200);
//   for (const el of candidates) {
//     const t = (el.innerText || "").trim();
//     if (!t) continue;
//     if (t.length < 8 || t.length > 300) continue;
//     if (SCOREOUT(t)) continue;
//     if (isAddressLike(t)) return t;
//   }

//   return null;
// }

// router.get("/location", async (req, res) => {
//   const startAll = Date.now();
//   const { city, area, limit } = req.query;
//   const now = () => new Date().toISOString();

//   console.log(`[${now()}] /location called with city='${city}', area='${area || ""}', limit='${limit || "unset"}'`);

//   if (!city) return res.status(400).json({ error: "city parameter is required" });

//   try {
//     const max = parseInt(limit) || parseInt(process.env.AREA_LIMIT) || 5;
//     console.log(`[${now()}] Will fetch up to ${max} links for city='${city}'`);
//     const links = await scrapeByLocation(city, area || "", max);

//     console.log(`[${now()}] scrapeByLocation returned ${links.length} links:`);
//     links.forEach((l, idx) => console.log(`  [${idx + 1}] ${l}`));

//     const browser = await puppeteer.launch({
//       headless: true,
//       args: ["--no-sandbox", "--disable-setuid-sandbox"],
//     });

//     const page = await browser.newPage();
//     await page.setUserAgent(DEFAULT_HEADERS["User-Agent"]);

//     const details = [];

//     for (let i = 0; i < links.length; i++) {
//       const link = links[i];
//       const linkStart = Date.now();
//       console.log(`\n[${now()}] === Processing (${i + 1}/${links.length}) ===`);
//       console.log(`[${now()}] Link: ${link}`);

//       let info = null;
//       try {
//         console.log(`[${now()}] Attempting JSON-LD extraction (axios) for link ${i + 1}`);
//         info = await getInfo(link);
//         console.log(`[${now()}] JSON-LD result:`, info);
//       } catch (e) {
//         console.warn(`[${now()}] JSON-LD extraction failed for ${link}: ${e.message}`);
//       }

//       let name = info && info.Name ? info.Name : null;
//       let address = info && info.Address ? info.Address : null;
//       let phone = info && info.Phone ? info.Phone : null;

//       if (!name || !address || !phone) {
//         try {
//           console.log(`[${now()}] Navigating with Puppeteer to fill missing fields for ${link}`);
//           await page.goto(link, { waitUntil: "networkidle0", timeout: 30000 });
//           console.log(`[${now()}] Navigation successful for ${link}`);
//         } catch (e) {
//           console.warn(`[${now()}] navigation failed for ${link}: ${e.message}`);
//         }

//         await page.waitForSelector("h1", { timeout: 8000 }).catch(() => {});
//         await sleep(500);

//         if (!name) {
//           try {
//             name = await page.$eval("h1", el => el.innerText.trim()).catch(() => null);
//             console.log(`[${now()}] Name extracted from DOM: ${name}`);
//           } catch (e) {
//             console.warn(`[${now()}] Failed to extract name from DOM: ${e.message}`);
//           }
//         }

//         if (!address) {
//           try {
//             console.log(`[${now()}] Attempting DOM heuristic address extraction for ${link}`);
//             address = await page.evaluate(domAddressExtraction).catch(() => null);
//             if (address) address = address.replace(/\s+/g, " ").trim();
//             console.log(`[${now()}] DOM heuristic result: ${address}`);
//           } catch (e) {
//             console.warn(`[${now()}] DOM address extraction failed: ${e.message}`);
//           }
//         }

//         if (!phone) {
//           try {
//             phone = await page.$eval("a[href^='tel:']", el => el.innerText.trim()).catch(() => null);
//             if (phone) phone = phone.trim();
//             console.log(`[${now()}] Phone extracted from DOM: ${phone}`);
//           } catch (e) {
//             console.warn(`[${now()}] Phone extraction failed: ${e.message}`);
//           }
//         }
//       } else {
//         console.log(`[${now()}] All fields found via JSON-LD, no Puppeteer fallback needed.`);
//       }

//       if (!name) name = "N/A";
//       if (!address) address = "N/A";
//       if (!phone) phone = "N/A";

//       const linkTimeMs = Date.now() - linkStart;
//       console.log(`[${now()}] Finished (${i + 1}/${links.length}) — name: ${name}; address: ${address}; phone: ${phone}; time: ${linkTimeMs}ms`);

//       const result = { link, name, address, phone };
//       details.push(result);
//       console.log(`[${now()}] Result [${i + 1}]:`, JSON.stringify(result));
//     }

//     await browser.close();

//     const totalMs = Date.now() - startAll;
//     console.log(`\n[${now()}] Completed processing ${details.length} links in ${totalMs}ms`);
//     console.log(`[${now()}] Final results:`);
//     details.forEach((d, idx) => console.log(`  [${idx + 1}] ${d.name} | ${d.address} | ${d.phone}`));

//     res.json({
//       message: `Fetched details for ${details.length} restaurants in ${city}`,
//       details,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to fetch restaurant details", message: err.message });
//   }
// });

// module.exports = router;









// routes/location.js


// const express = require("express");
// const router = express.Router();
// const { scrapeByLocation } = require("../scraper/zomatoScraper");
// const puppeteer = require("puppeteer-extra");
// const Stealth = require("puppeteer-extra-plugin-stealth");
// const cheerio = require("cheerio");
// const axios = require("axios");

// puppeteer.use(Stealth());

// // Sleep helper
// const sleep = ms => new Promise(r => setTimeout(r, ms));

// const DEFAULT_HEADERS = {
//   "User-Agent":
//     "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
//     "(KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
//   "Accept-Language": "en-IN,en;q=0.9",
// };

// // -----------------------------
// // JSON-LD extractor (axios)
// // -----------------------------
// async function getInfo(url) {
//   try {
//     const resp = await axios.get(url, {
//       headers: DEFAULT_HEADERS,
//       timeout: 15000,
//       maxRedirects: 5,
//       validateStatus: s => s >= 200 && s < 400,
//     });

//     const $ = cheerio.load(resp.data);
//     const scripts = $("script[type='application/ld+json']");

//     if (!scripts.length) {
//       return null;
//     }

//     let restaurant = null;

//     scripts.each((_, el) => {
//       if (restaurant) return;
//       let text = $(el).contents().text().trim();
//       if (!text) return;
//       try {
//         const parsed = JSON.parse(text);
//         const candidates = Array.isArray(parsed) ? parsed : [parsed];
//         for (const obj of candidates) {
//           if (!obj) continue;
//           const t = obj["@type"];
//           const types = Array.isArray(t) ? t : t ? [t] : [];
//           if (types.includes("Restaurant")) {
//             restaurant = obj;
//             break;
//           }
//         }
//       } catch (_) {
//         // ignore parse errors here
//       }
//     });

//     if (!restaurant) {
//       // fallback: search inside @graph arrays
//       scripts.each((_, el) => {
//         if (restaurant) return;
//         try {
//           const parsed = JSON.parse($(el).contents().text().trim());
//           const graph = parsed && parsed["@graph"];
//           if (Array.isArray(graph)) {
//             for (const obj of graph) {
//               const t = obj && obj["@type"];
//               const types = Array.isArray(t) ? t : t ? [t] : [];
//               if (types.includes("Restaurant")) {
//                 restaurant = obj;
//                 break;
//               }
//             }
//           }
//         } catch (_) {
//           // ignore
//         }
//       });
//     }

//     if (!restaurant) return null;

//     const name = (restaurant.name || "").toString().trim() || null;

//     // Address handling
//     let address = null;
//     const addr = restaurant.address || {};
//     if (typeof addr === "string") {
//       address = addr.trim();
//     } else if (addr && typeof addr === "object") {
//       address =
//         (addr.streetAddress || "").toString().trim() ||
//         [addr.houseNumber, addr.streetAddress, addr.addressLocality, addr.addressRegion, addr.postalCode]
//           .filter(Boolean)
//           .map(x => x.toString().trim())
//           .join(", ") ||
//         null;
//     }

//     let phone = (restaurant.telephone || "").toString().trim();
//     if (!phone) {
//       const tel = $("a[href^='tel:']").first().text().trim();
//       if (tel) phone = tel;
//     }
//     if (!phone) phone = null;

//     return { Name: name || null, Address: address || null, Phone: phone || null };
//   } catch (e) {
//     console.error(`[getInfo ERROR] ${url} — ${e.message}`);
//     return null;
//   }
// }

// // -----------------------------
// // DOM heuristics for address/name/phone
// // -----------------------------
// function domAddressExtraction() {
//   const SCOREOUT = text =>
//     /report an error|reviews are better|view menus in app|continue in app|continue in browser|booking|book a table|order online|reviews|menu|send otp|sign in|log in/i.test(
//       text
//     );

//   const isAddressLike = text => {
//     if (!text) return false;
//     const t = text.trim();
//     if (t.length < 8 || t.length > 300) return false;
//     if (!/,/.test(t) && !/\d/.test(t)) {
//       return /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata|delhi|mumbai/i.test(t);
//     }
//     return /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata|delhi|mumbai/i.test(t) || /\d+/.test(t);
//   };

//   const extractFromNode = node => {
//     if (!node) return null;
//     const txt = (node.innerText || "").trim();
//     if (!txt || SCOREOUT(txt)) return null;

//     const children = Array.from(node.querySelectorAll("p, span, div, a"));
//     for (const c of children) {
//       const ctxt = (c.innerText || "").trim();
//       if (ctxt && isAddressLike(ctxt) && !SCOREOUT(ctxt)) {
//         return ctxt;
//       }
//     }

//     if (isAddressLike(txt)) {
//       const cleaned = txt
//         .split("\n")
//         .map(s => s.trim())
//         .filter(s => s && !/^(copy|direction|call|share)$/i.test(s))
//         .join(", ");
//       return cleaned;
//     }
//     return null;
//   };

//   const h1 = document.querySelector("h1");
//   if (h1) {
//     let node = h1.nextElementSibling;
//     let attempt = 0;
//     while (node && attempt < 12) {
//       const maybe = extractFromNode(node);
//       if (maybe) return maybe;
//       node = node.nextElementSibling;
//       attempt++;
//     }
//   }

//   const candidates = Array.from(document.querySelectorAll("p, div, span, a")).slice(0, 200);
//   for (const el of candidates) {
//     const t = (el.innerText || "").trim();
//     if (!t) continue;
//     if (t.length < 8 || t.length > 300) continue;
//     if (SCOREOUT(t)) continue;
//     if (isAddressLike(t)) return t;
//   }

//   return null;
// }

// // -----------------------------
// // /location route - concurrency + page pool
// // -----------------------------
// router.get("/location", async (req, res) => {
//   const startAll = Date.now();
//   const { city, area, limit } = req.query;
//   const now = () => new Date().toISOString();

//   console.log(`[${now()}] /location called with city='${city}', area='${area || ""}', limit='${limit || "unset"}'`);

//   if (!city) return res.status(400).json({ error: "city parameter is required" });

//   // concurrency env defaults
//   const httpConcurrency = Math.max(2, Math.min(64, parseInt(process.env.HTTP_CONCURRENCY || "20")));
//   const puppeteerConcurrency = Math.max(1, Math.min(8, parseInt(process.env.PUPPETEER_CONCURRENCY || "4")));

//   try {
//     const max = parseInt(limit) || parseInt(process.env.AREA_LIMIT) || 5;
//     console.log(`[${now()}] Will fetch up to ${max} links for city='${city}'`);
//     const links = await scrapeByLocation(city, area || "", max);

//     console.log(`[${now()}] scrapeByLocation returned ${links.length} links:`);
//     links.forEach((l, idx) => console.log(`  [${idx + 1}] ${l}`));

//     console.log(`[${now()}] Using httpConcurrency=${httpConcurrency}, puppeteerConcurrency=${puppeteerConcurrency}`);

//     // Launch browser and create a small pool of pages for fallback use
//     const browser = await puppeteer.launch({
//       headless: true,
//       args: ["--no-sandbox", "--disable-setuid-sandbox"],
//     });

//     // create limited pages pool for fallback use
//     const pages = [];
//     for (let p = 0; p < puppeteerConcurrency; p++) {
//       const pg = await browser.newPage();
//       await pg.setUserAgent(DEFAULT_HEADERS["User-Agent"]);
//       // optionally block heavy assets to speed up fallbacks
//       try {
//         await pg.setRequestInterception(true);
//         pg.on("request", req => {
//           const r = req.resourceType();
//           if (r === "image" || r === "stylesheet" || r === "font") req.abort();
//           else req.continue();
//         });
//       } catch (e) {
//         // older puppeteer versions or interception disabled - ignore
//       }
//       pages.push(pg);
//     }

//     // Simple semaphore to limit Puppeteer fallback concurrency
//     class Semaphore {
//       constructor(count) {
//         this.count = count;
//         this._queue = [];
//       }
//       async acquire() {
//         if (this.count > 0) {
//           this.count -= 1;
//           return;
//         }
//         await new Promise(resolve => this._queue.push(resolve));
//       }
//       release() {
//         if (this._queue.length) {
//           const r = this._queue.shift();
//           r();
//         } else {
//           this.count += 1;
//         }
//       }
//     }
//     const fallbackSem = new Semaphore(puppeteerConcurrency);

//     async function doPuppeteerFallback(link) {
//       await fallbackSem.acquire();
//       const page = pages.shift();
//       try {
//         const start = Date.now();
//         try {
//           await page.goto(link, { waitUntil: "networkidle2", timeout: 30000 });
//         } catch (e) {
//           // try less strict if networkidle2 fails
//           try { await page.goto(link, { waitUntil: "domcontentloaded", timeout: 30000 }); } catch (_) {}
//         }

//         // wait for basic content
//         await page.waitForSelector("h1", { timeout: 8000 }).catch(() => {});
//         await sleep(400);

//         let name = null;
//         try {
//           name = await page.$eval("h1", el => el.innerText && el.innerText.trim()).catch(() => null);
//         } catch (_) { name = null; }

//         let address = null;
//         try {
//           address = await page.evaluate(domAddressExtraction).catch(() => null);
//           if (address) address = address.replace(/\s+/g, " ").trim();
//         } catch (_) { address = null; }

//         let phone = null;
//         try {
//           phone = await page.$eval("a[href^='tel:']", el => el.innerText && el.innerText.trim()).catch(() => null);
//         } catch (_) { phone = null; }

//         const took = Date.now() - start;
//         console.log(`[${now()}] Puppeteer fallback for ${link} done in ${took}ms`);

//         return { Name: name || null, Address: address || null, Phone: phone || null };
//       } finally {
//         pages.push(page);
//         fallbackSem.release();
//       }
//     }

//     // process a single link: try JSON-LD axios first, then Puppeteer fallback if needed
//     async function processLink(link, index) {
//       const linkStart = Date.now();
//       console.log(`\n[${now()}] Processing (${index + 1}/${links.length}) ${link}`);

//       let info = null;
//       try {
//         info = await getInfo(link);
//         console.log(`[${now()}] JSON-LD result for ${index + 1}:`, info);
//       } catch (e) {
//         console.warn(`[${now()}] getInfo threw for ${link}: ${e.message}`);
//         info = null;
//       }

//       let name = info && info.Name ? info.Name : null;
//       let address = info && info.Address ? info.Address : null;
//       let phone = info && info.Phone ? info.Phone : null;

//       // only do Puppeteer fallback if any of the core fields are missing
//       if (!name || !address || !phone) {
//         console.log(`[${now()}] Missing fields (name:${!!name} address:${!!address} phone:${!!phone}) - using Puppeteer fallback`);
//         try {
//           const fb = await doPuppeteerFallback(link);
//           name = name || fb.Name || null;
//           address = address || fb.Address || null;
//           phone = phone || fb.Phone || null;
//         } catch (e) {
//           console.warn(`[${now()}] Puppeteer fallback error for ${link}: ${e.message}`);
//         }
//       } else {
//         console.log(`[${now()}] All fields found via JSON-LD for ${link}`);
//       }

//       if (!name) name = "N/A";
//       if (!address) address = "N/A";
//       if (!phone) phone = "N/A";

//       const linkTimeMs = Date.now() - linkStart;
//       console.log(`[${now()}] Finished (${index + 1}) — name: ${name}; address: ${address}; phone: ${phone}; time: ${linkTimeMs}ms`);

//       return { link, name, address, phone };
//     }

//     // Worker-pool style: spawn `httpConcurrency` workers that pick next index
//     const results = [];
//     let nextIndex = 0;

//     async function workerLoop(workerId) {
//       while (true) {
//         const i = nextIndex++;
//         if (i >= links.length) break;
//         try {
//           const r = await processLink(links[i], i);
//           results.push(r);
//         } catch (e) {
//           console.error(`[${now()}] Worker ${workerId} failed on index ${i}: ${e.message}`);
//           results.push({ link: links[i], name: "N/A", address: "N/A", phone: "N/A" });
//         }
//       }
//       console.log(`[${now()}] Worker ${workerId} finished`);
//     }

//     // start workers
//     await Promise.all(Array.from({ length: httpConcurrency }, (_, id) => workerLoop(id + 1)));

//     // close pages and browser
//     await Promise.all(pages.map(pg => pg.close().catch(() => {})));
//     await browser.close();

//     // final logging
//     const totalMs = Date.now() - startAll;
//     console.log(`\n[${now()}] Completed processing ${results.length} links in ${totalMs}ms`);
//     results.forEach((d, idx) => console.log(`  [${idx + 1}] ${d.name} | ${d.address} | ${d.phone}`));

//     res.json({
//       message: `Fetched details for ${results.length} restaurants in ${city}`,
//       details: results,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to fetch restaurant details", message: err.message });
//   }
// });

// module.exports = router;




// routes/location.js
const express = require("express");
const router = express.Router();
const { scrapeByLocation } = require("../scraper/zomatoScraper");
const puppeteer = require("puppeteer-extra");
const Stealth = require("puppeteer-extra-plugin-stealth");
const cheerio = require("cheerio");
const axios = require("axios");

puppeteer.use(Stealth());

// Sleep helper
const sleep = ms => new Promise(r => setTimeout(r, ms));

const DEFAULT_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
    "(KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  "Accept-Language": "en-IN,en;q=0.9",
};

// -----------------------------
// JSON-LD extractor (axios)
// -----------------------------
async function getInfo(url) {
  try {
    const resp = await axios.get(url, {
      headers: DEFAULT_HEADERS,
      timeout: 15000,
      maxRedirects: 5,
      validateStatus: s => s >= 200 && s < 400,
    });

    const $ = cheerio.load(resp.data);
    const scripts = $("script[type='application/ld+json']");

    if (!scripts.length) {
      return null;
    }

    let restaurant = null;

    scripts.each((_, el) => {
      if (restaurant) return;
      let text = $(el).contents().text().trim();
      if (!text) return;
      try {
        const parsed = JSON.parse(text);
        const candidates = Array.isArray(parsed) ? parsed : [parsed];
        for (const obj of candidates) {
          if (!obj) continue;
          const t = obj["@type"];
          const types = Array.isArray(t) ? t : t ? [t] : [];
          if (types.includes("Restaurant")) {
            restaurant = obj;
            break;
          }
        }
      } catch (_) {
        // ignore parse errors here
      }
    });

    if (!restaurant) {
      // fallback: search inside @graph arrays
      scripts.each((_, el) => {
        if (restaurant) return;
        try {
          const parsed = JSON.parse($(el).contents().text().trim());
          const graph = parsed && parsed["@graph"];
          if (Array.isArray(graph)) {
            for (const obj of graph) {
              const t = obj && obj["@type"];
              const types = Array.isArray(t) ? t : t ? [t] : [];
              if (types.includes("Restaurant")) {
                restaurant = obj;
                break;
              }
            }
          }
        } catch (_) {
          // ignore
        }
      });
    }

    if (!restaurant) return null;

    const name = (restaurant.name || "").toString().trim() || null;

    // Address handling
    let address = null;
    const addr = restaurant.address || {};
    if (typeof addr === "string") {
      address = addr.trim();
    } else if (addr && typeof addr === "object") {
      address =
        (addr.streetAddress || "").toString().trim() ||
        [addr.houseNumber, addr.streetAddress, addr.addressLocality, addr.addressRegion, addr.postalCode]
          .filter(Boolean)
          .map(x => x.toString().trim())
          .join(", ") ||
        null;
    }

    let phone = (restaurant.telephone || "").toString().trim();
    if (!phone) {
      const tel = $("a[href^='tel:']").first().text().trim();
      if (tel) phone = tel;
    }
    if (!phone) phone = null;

    return { Name: name || null, Address: address || null, Phone: phone || null };
  } catch (e) {
    console.error(`[getInfo ERROR] ${url} — ${e.message}`);
    return null;
  }
}

// -----------------------------
// DOM heuristics for address/name/phone
// -----------------------------
function domAddressExtraction() {
  const SCOREOUT = text =>
    /report an error|reviews are better|view menus in app|continue in app|continue in browser|booking|book a table|order online|reviews|menu|send otp|sign in|log in/i.test(
      text
    );

  const isAddressLike = text => {
    if (!text) return false;
    const t = text.trim();
    if (t.length < 8 || t.length > 300) return false;
    if (!/,/.test(t) && !/\d/.test(t)) {
      return /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata|delhi|mumbai/i.test(t);
    }
    return /street|road|floor|lane|area|chowringhee|park street|drive|avenue|colony|kolkata|delhi|mumbai/i.test(t) || /\d+/.test(t);
  };

  const extractFromNode = node => {
    if (!node) return null;
    const txt = (node.innerText || "").trim();
    if (!txt || SCOREOUT(txt)) return null;

    const children = Array.from(node.querySelectorAll("p, span, div, a"));
    for (const c of children) {
      const ctxt = (c.innerText || "").trim();
      if (ctxt && isAddressLike(ctxt) && !SCOREOUT(ctxt)) {
        return ctxt;
      }
    }

    if (isAddressLike(txt)) {
      const cleaned = txt
        .split("\n")
        .map(s => s.trim())
        .filter(s => s && !/^(copy|direction|call|share)$/i.test(s))
        .join(", ");
      return cleaned;
    }
    return null;
  };

  const h1 = document.querySelector("h1");
  if (h1) {
    let node = h1.nextElementSibling;
    let attempt = 0;
    while (node && attempt < 12) {
      const maybe = extractFromNode(node);
      if (maybe) return maybe;
      node = node.nextElementSibling;
      attempt++;
    }
  }

  const candidates = Array.from(document.querySelectorAll("p, div, span, a")).slice(0, 200);
  for (const el of candidates) {
    const t = (el.innerText || "").trim();
    if (!t) continue;
    if (t.length < 8 || t.length > 300) continue;
    if (SCOREOUT(t)) continue;
    if (isAddressLike(t)) return t;
  }

  return null;
}

// helper: parse rendered HTML for JSON-LD (same heuristics as getInfo)
function parseRenderedJsonLd(html) {
  const $ = cheerio.load(html || "");
  const scripts = $("script[type='application/ld+json']");
  if (!scripts.length) return null;
  let restaurant = null;

  scripts.each((_, el) => {
    if (restaurant) return;
    const text = $(el).contents().text().trim();
    if (!text) return;
    try {
      const parsed = JSON.parse(text);
      const candidates = Array.isArray(parsed) ? parsed : [parsed];
      for (const obj of candidates) {
        if (!obj) continue;
        const t = obj["@type"];
        const types = Array.isArray(t) ? t : t ? [t] : [];
        if (types.includes("Restaurant")) {
          restaurant = obj;
          break;
        }
      }
    } catch (_) {}
  });

  if (!restaurant) {
    scripts.each((_, el) => {
      if (restaurant) return;
      try {
        const parsed = JSON.parse($(el).contents().text().trim());
        const graph = parsed && parsed["@graph"];
        if (Array.isArray(graph)) {
          for (const obj of graph) {
            const t = obj && obj["@type"];
            const types = Array.isArray(t) ? t : t ? [t] : [];
            if (types.includes("Restaurant")) {
              restaurant = obj;
              break;
            }
          }
        }
      } catch (_) {}
    });
  }

  if (!restaurant) return null;

  const name = (restaurant.name || "").toString().trim() || null;
  let address = null;
  const addr = restaurant.address || {};
  if (typeof addr === "string") address = addr.trim();
  else if (addr && typeof addr === "object") {
    address = (addr.streetAddress || "").toString().trim()
      || [addr.houseNumber, addr.streetAddress, addr.addressLocality, addr.addressRegion, addr.postalCode]
        .filter(Boolean).map(x => x.toString().trim()).join(", ") || null;
  }
  let phone = (restaurant.telephone || "").toString().trim() || null;
  return { Name: name || null, Address: address || null, Phone: phone || null };
}

// -----------------------------
// /location route - concurrency + page pool + secondary pass
// -----------------------------
router.get("/location", async (req, res) => {
  const startAll = Date.now();
  const { city, area, limit } = req.query;
  const now = () => new Date().toISOString();

  console.log(`[${now()}] /location called with city='${city}', area='${area || ""}', limit='${limit || "unset"}'`);

  if (!city) return res.status(400).json({ error: "city parameter is required" });

  // concurrency env defaults
  const httpConcurrency = Math.max(2, Math.min(64, parseInt(process.env.HTTP_CONCURRENCY || "20")));
  const puppeteerConcurrency = Math.max(1, Math.min(8, parseInt(process.env.PUPPETEER_CONCURRENCY || "4")));

  try {
    const max = parseInt(limit) || parseInt(process.env.AREA_LIMIT) || 5;
    console.log(`[${now()}] Will fetch up to ${max} links for city='${city}'`);
    const links = await scrapeByLocation(city, area || "", max);

    console.log(`[${now()}] scrapeByLocation returned ${links.length} links:`);
    links.forEach((l, idx) => console.log(`  [${idx + 1}] ${l}`));

    console.log(`[${now()}] Using httpConcurrency=${httpConcurrency}, puppeteerConcurrency=${puppeteerConcurrency}`);

    // Launch browser and create a small pool of pages for fallback use
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    // create limited pages pool for fallback use
    const pages = [];
    for (let p = 0; p < puppeteerConcurrency; p++) {
      const pg = await browser.newPage();
      await pg.setUserAgent(DEFAULT_HEADERS["User-Agent"]);
      // optionally block heavy assets to speed up fallbacks
      try {
        await pg.setRequestInterception(true);
        pg.on("request", req => {
          const r = req.resourceType();
          if (r === "image" || r === "stylesheet" || r === "font") req.abort();
          else req.continue();
        });
      } catch (e) {
        // older puppeteer versions or interception disabled - ignore
      }
      pages.push(pg);
    }

    // Simple semaphore to limit Puppeteer fallback concurrency
    class Semaphore {
      constructor(count) {
        this.count = count;
        this._queue = [];
      }
      async acquire() {
        if (this.count > 0) {
          this.count -= 1;
          return;
        }
        await new Promise(resolve => this._queue.push(resolve));
      }
      release() {
        if (this._queue.length) {
          const r = this._queue.shift();
          r();
        } else {
          this.count += 1;
        }
      }
    }
    const fallbackSem = new Semaphore(puppeteerConcurrency);

    async function doPuppeteerFallback(link) {
      await fallbackSem.acquire();
      const page = pages.shift();
      try {
        const start = Date.now();
        try {
          await page.goto(link, { waitUntil: "networkidle2", timeout: 30000 });
        } catch (e) {
          // try less strict if networkidle2 fails
          try { await page.goto(link, { waitUntil: "domcontentloaded", timeout: 30000 }); } catch (_) {}
        }

        // wait for basic content
        await page.waitForSelector("h1", { timeout: 8000 }).catch(() => {});
        await sleep(400);

        let name = null;
        try {
          name = await page.$eval("h1", el => el.innerText && el.innerText.trim()).catch(() => null);
        } catch (_) { name = null; }

        let address = null;
        try {
          address = await page.evaluate(domAddressExtraction).catch(() => null);
          if (address) address = address.replace(/\s+/g, " ").trim();
        } catch (_) { address = null; }

        let phone = null;
        try {
          phone = await page.$eval("a[href^='tel:']", el => el.innerText && el.innerText.trim()).catch(() => null);
        } catch (_) { phone = null; }

        const took = Date.now() - start;
        console.log(`[${now()}] Puppeteer fallback for ${link} done in ${took}ms`);

        return { Name: name || null, Address: address || null, Phone: phone || null };
      } finally {
        pages.push(page);
        fallbackSem.release();
      }
    }

    // process a single link: try JSON-LD axios first, then Puppeteer fallback if needed
    async function processLink(link, index) {
      const linkStart = Date.now();
      console.log(`\n[${now()}] Processing (${index + 1}/${links.length}) ${link}`);

      let info = null;
      try {
        info = await getInfo(link);
        console.log(`[${now()}] JSON-LD result for ${index + 1}:`, info);
      } catch (e) {
        console.warn(`[${now()}] getInfo threw for ${link}: ${e.message}`);
        info = null;
      }

      let name = info && info.Name ? info.Name : null;
      let address = info && info.Address ? info.Address : null;
      let phone = info && info.Phone ? info.Phone : null;

      // only do Puppeteer fallback if any of the core fields are missing
      if (!name || !address || !phone) {
        console.log(`[${now()}] Missing fields (name:${!!name} address:${!!address} phone:${!!phone}) - using Puppeteer fallback`);
        try {
          const fb = await doPuppeteerFallback(link);
          name = name || fb.Name || null;
          address = address || fb.Address || null;
          phone = phone || fb.Phone || null;
        } catch (e) {
          console.warn(`[${now()}] Puppeteer fallback error for ${link}: ${e.message}`);
        }
      } else {
        console.log(`[${now()}] All fields found via JSON-LD for ${link}`);
      }

      if (!name) name = "N/A";
      if (!address) address = "N/A";
      if (!phone) phone = "N/A";

      const linkTimeMs = Date.now() - linkStart;
      console.log(`[${now()}] Finished (${index + 1}) — name: ${name}; address: ${address}; phone: ${phone}; time: ${linkTimeMs}ms`);

      return { link, name, address, phone };
    }

    // Worker-pool style: spawn `httpConcurrency` workers that pick next index
    const results = [];
    let nextIndex = 0;

    async function workerLoop(workerId) {
      while (true) {
        const i = nextIndex++;
        if (i >= links.length) break;
        try {
          const r = await processLink(links[i], i);
          results.push(r);
        } catch (e) {
          console.error(`[${now()}] Worker ${workerId} failed on index ${i}: ${e.message}`);
          results.push({ link: links[i], name: "N/A", address: "N/A", phone: "N/A" });
        }
      }
      console.log(`[${now()}] Worker ${workerId} finished`);
    }

    // start workers
    await Promise.all(Array.from({ length: httpConcurrency }, (_, id) => workerLoop(id + 1)));

    // AFTER initial pass: collect failed links (any field = "N/A")
    const failedLinks = results.filter(r => r.name === "N/A" || r.address === "N/A" || r.phone === "N/A").map(r => r.link);
    console.log(`[${now()}] Secondary pass required for ${failedLinks.length} links`);

    // Secondary full Puppeteer scraping pass (more exhaustive) using page pool
    async function fullPuppeteerScrape(linksToScrape) {
      if (!linksToScrape || !linksToScrape.length) return [];

      const scraped = [];
      let idx = 0;

      // worker that uses page pool
      async function poolWorker(workerId) {
        while (true) {
          const i = idx++;
          if (i >= linksToScrape.length) break;
          const link = linksToScrape[i];
          await fallbackSem.acquire(); // reuse same semaphore / pages pool
          const page = pages.shift();
          try {
            console.log(`[${now()}] [FullScrape Worker ${workerId}] Navigating to ${link}`);
            try {
              await page.goto(link, { waitUntil: "networkidle2", timeout: 60000 });
            } catch (e) {
              try { await page.goto(link, { waitUntil: "domcontentloaded", timeout: 30000 }); } catch (_) {}
            }
            await page.waitForSelector("h1", { timeout: 8000 }).catch(() => {});
            await sleep(400);

            // First try: parse JSON-LD from rendered HTML
            const html = await page.content();
            let parsed = parseRenderedJsonLd(html);

            // If JSON-LD didn't yield full data, attempt DOM heuristics
            if (!parsed || (!parsed.Name && !parsed.Address && !parsed.Phone)) {
              let name = null, address = null, phone = null;
              try {
                name = await page.$eval("h1", el => el.innerText && el.innerText.trim()).catch(() => null);
              } catch (_) {}
              try {
                address = await page.evaluate(domAddressExtraction).catch(() => null);
                if (address) address = address.replace(/\s+/g, " ").trim();
              } catch (_) {}
              try {
                phone = await page.$eval("a[href^='tel:']", el => el.innerText && el.innerText.trim()).catch(() => null);
                if (!phone) {
                  // try meta or text fallback
                  const maybe = await page.$eval("meta[property='og:phone_number']", el => el.content).catch(() => null);
                  if (maybe) phone = maybe;
                }
              } catch (_) {}
              parsed = parsed || {};
              parsed.Name = parsed.Name || name || null;
              parsed.Address = parsed.Address || address || null;
              parsed.Phone = parsed.Phone || phone || null;
            }

            // Normalize nulls
            parsed = {
              Name: parsed && parsed.Name ? parsed.Name : null,
              Address: parsed && parsed.Address ? parsed.Address : null,
              Phone: parsed && parsed.Phone ? parsed.Phone : null
            };

            console.log(`[${now()}] [FullScrape Worker ${workerId}] got for ${link}:`, parsed);
            scraped.push({ link, ...parsed });
          } catch (e) {
            console.warn(`[${now()}] [FullScrape Worker ${workerId}] error for ${link}: ${e.message}`);
            scraped.push({ link, Name: null, Address: null, Phone: null });
          } finally {
            pages.push(page);
            fallbackSem.release();
          }
        }
        console.log(`[${now()}] FullScrape worker ${workerId} finished`);
      }

      // spawn workers equal to puppeteerConcurrency (or smaller if fewer links)
      const workers = Math.max(1, Math.min(puppeteerConcurrency, linksToScrape.length));
      await Promise.all(Array.from({ length: workers }, (_, id) => poolWorker(id + 1)));
      return scraped;
    }

    // run secondary pass
    if (failedLinks.length) {
      const scraped = await fullPuppeteerScrape(failedLinks);

      // merge scraped results back into `results`
      const scrapedMap = new Map();
      for (const s of scraped) scrapedMap.set(s.link, s);

      for (let i = 0; i < results.length; i++) {
        const r = results[i];
        if (r.name === "N/A" || r.address === "N/A" || r.phone === "N/A") {
          const s = scrapedMap.get(r.link);
          if (s) {
            // prefer scraped non-null values
            r.name = (r.name === "N/A" && s.Name) ? s.Name : r.name;
            r.address = (r.address === "N/A" && s.Address) ? s.Address : r.address;
            r.phone = (r.phone === "N/A" && s.Phone) ? s.Phone : r.phone;
            // final fallback: set "N/A" if still null
            if (!r.name) r.name = "N/A";
            if (!r.address) r.address = "N/A";
            if (!r.phone) r.phone = "N/A";
          }
        }
      }
    }

    // close pages and browser
    await Promise.all(pages.map(pg => pg.close().catch(() => {})));
    await browser.close();

    // final logging
    const totalMs = Date.now() - startAll;
    console.log(`\n[${now()}] Completed processing ${results.length} links in ${totalMs}ms`);
    results.forEach((d, idx) => console.log(`  [${idx + 1}] ${d.name} | ${d.address} | ${d.phone}`));

    res.json({
      message: `Fetched details for ${results.length} restaurants in ${city}`,
      details: results,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch restaurant details", message: err.message });
  }
});

module.exports = router;
