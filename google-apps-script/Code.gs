/**
 * Editkaro.in - Google Apps Script Web App Backend (V2 - Universal Parser)
 * Parses JSON, Form Data, and URL parameters automatically.
 * Appends entries to "Email Subscribers" and "Contact Messages".
 */

var SHEET_SUBSCRIBERS = "Email Subscribers";
var SHEET_MESSAGES = "Contact Messages";

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var payload = {};

    // 1. Read parameters if available
    if (e && e.parameter) {
      for (var key in e.parameter) {
        payload[key] = e.parameter[key];
      }
    }

    // 2. Read postData contents (JSON or URL-encoded)
    if (e && e.postData && e.postData.contents) {
      var contents = e.postData.contents.trim();
      if (contents.indexOf('{') === 0 || contents.indexOf('[') === 0) {
        try {
          var parsedJson = JSON.parse(contents);
          for (var jKey in parsedJson) {
            payload[jKey] = parsedJson[jKey];
          }
        } catch (jsonErr) {}
      } else {
        var parsedQs = parseQueryString(contents);
        for (var qKey in parsedQs) {
          payload[qKey] = parsedQs[qKey];
        }
      }
    }

    var formType = payload.formType || "contact";
    var timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    if (formType === "subscribe") {
      var email = payload.email || "";
      if (!email) {
        return createJsonResponse("error", "Email is required.");
      }

      var sheetSub = getOrCreateSheet(ss, SHEET_SUBSCRIBERS, ["Email", "Date"]);
      sheetSub.appendRow([email, timestamp]);
      return createJsonResponse("success", "Subscribed successfully!");

    } else {
      var name = payload.name || "Anonymous";
      var email = payload.email || "N/A";
      var phone = payload.phone || "N/A";
      var message = payload.message || "N/A";

      var sheetMsg = getOrCreateSheet(ss, SHEET_MESSAGES, ["Name", "Email", "Phone", "Message", "Date"]);
      sheetMsg.appendRow([name, email, phone, message, timestamp]);
      return createJsonResponse("success", "Message received successfully!");
    }

  } catch (error) {
    return createJsonResponse("error", "Server Error: " + error.toString());
  } finally {
    lock.releaseLock();
  }
}

function parseQueryString(queryString) {
  var params = {};
  if (!queryString) return params;
  var pairs = queryString.split('&');
  for (var i = 0; i < pairs.length; i++) {
    var pair = pairs[i].split('=');
    if (pair.length >= 1 && pair[0]) {
      var key = decodeURIComponent(pair[0]);
      var value = pair.length >= 2 ? decodeURIComponent(pair.slice(1).join('=').replace(/\+/g, ' ')) : '';
      params[key] = value;
    }
  }
  return params;
}

function doGet(e) {
  return HtmlService.createHtmlOutput("<h3>Editkaro.in Apps Script API Active!</h3>");
}

function getOrCreateSheet(spreadsheet, sheetName, headers) {
  var sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#8b5cf6");
    headerRange.setFontColor("#ffffff");
  }
  return sheet;
}

function createJsonResponse(status, message) {
  return ContentService.createTextOutput(JSON.stringify({ status: status, message: message }))
    .setMimeType(ContentService.MimeType.JSON);
}
