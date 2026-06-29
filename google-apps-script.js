/**
 * GOOGLE APPS SCRIPT FOR CAC BUDDY MAPPING
 * 
 * INSTRUCTIONS:
 * 1. Open your target Google Sheet.
 * 2. Click "Extensions" -> "Apps Script" in the top menu.
 * 3. Delete any default code in Code.gs and paste this entire script.
 * 4. Click "Save" (the floppy disk icon).
 * 5. Click "Deploy" (blue button at top-right) -> "New deployment".
 * 6. Under "Select type" click the gear icon and choose "Web app".
 * 7. Configure:
 *    - Description: CAC Buddy Mapping Sync
 *    - Execute as: Me (your-google-account)
 *    - Who has access: Anyone
 * 8. Click "Deploy".
 * 9. Copy the "Web app" URL (this is your APPS_SCRIPT_URL).
 * 10. Add this URL to your AI Studio secrets / environment variables as:
 *     APPS_SCRIPT_URL="https://script.google.com/macros/s/.../exec"
 */

function doGet(e) {
  var action = e.parameter.action;
  var email = e.parameter.email;
  
  if (action === "check") {
    if (!email) {
      return createJsonResponse({ error: "Email parameter is required" });
    }
    
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = sheet.getDataRange().getValues();
    
    // Header check (create headers if sheet is completely empty)
    if (data.length <= 1 && (!data[0] || data[0].length === 0)) {
      initializeSheetHeaders(sheet);
      return createJsonResponse({ submitted: false });
    }
    
    var emailIndex = 2; // Column C is Email (0-indexed index 2)
    
    for (var i = 1; i < data.length; i++) {
      var row = data[i];
      if (row[emailIndex] && row[emailIndex].toString().trim().toLowerCase() === email.trim().toLowerCase()) {
        // Map row back to StudentResponse structure
        var response = {
          timestamp: row[0],
          name: row[1],
          email: row[2],
          preIsbIndustry: row[3],
          preIsbFunction: row[4],
          p1Cluster: row[5],
          p1Industry: row[6],
          p1Function: row[7],
          p2Cluster: row[8],
          p2Industry: row[9],
          p2Function: row[10],
          p3Cluster: row[11],
          p3Industry: row[12],
          p3Function: row[13]
        };
        return createJsonResponse({ submitted: true, response: response });
      }
    }
    
    return createJsonResponse({ submitted: false });
  }
  
  return createJsonResponse({ error: "Invalid action" });
}

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = sheet.getDataRange().getValues();
    
    // Initialize headers if empty
    if (data.length <= 1 && (!data[0] || data[0].length === 0)) {
      initializeSheetHeaders(sheet);
    }
    
    // Resolve "Other" values to put in the single column for cleaner data
    var preIsbInd = (payload.preIsbIndustry === 'Other' && payload.preIsbIndustryOther) ? payload.preIsbIndustryOther : (payload.preIsbIndustry || "");
    var preIsbFn = (payload.preIsbFunction === 'Other' && payload.preIsbFunctionOther) ? payload.preIsbFunctionOther : (payload.preIsbFunction || "");
    var p1Fn = (payload.p1Function === 'Other' && payload.p1FunctionOther) ? payload.p1FunctionOther : (payload.p1Function || "");
    var p2Fn = (payload.p2Function === 'Other' && payload.p2FunctionOther) ? payload.p2FunctionOther : (payload.p2Function || "");
    var p3Fn = (payload.p3Function === 'Other' && payload.p3FunctionOther) ? payload.p3FunctionOther : (payload.p3Function || "");

    // Map StudentResponse to column array
    var rowData = [
      payload.timestamp || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      payload.name || "",
      payload.email || "",
      preIsbInd,
      preIsbFn,
      payload.p1Cluster || "",
      payload.p1Industry || "",
      p1Fn,
      payload.p2Cluster || "",
      payload.p2Industry || "",
      p2Fn,
      payload.p3Cluster || "",
      payload.p3Industry || "",
      p3Fn
    ];
    
    // Check if user already submitted to overwrite, or append
    var emailIndex = 2; // Column C is Email (index 2)
    var existingRowIndex = -1;
    var emailToCheck = (payload.email || "").trim().toLowerCase();
    
    if (emailToCheck) {
      for (var i = 1; i < data.length; i++) {
        var row = data[i];
        if (row[emailIndex] && row[emailIndex].toString().trim().toLowerCase() === emailToCheck) {
          existingRowIndex = i + 1; // 1-indexed row number in Sheets
          break;
        }
      }
    }
    
    if (existingRowIndex !== -1) {
      // Overwrite existing row
      var range = sheet.getRange(existingRowIndex, 1, 1, rowData.length);
      range.setValues([rowData]);
    } else {
      // Append new row
      sheet.appendRow(rowData);
    }
    
    return createJsonResponse({ success: true, action: existingRowIndex !== -1 ? "update" : "append" });
  } catch (error) {
    return createJsonResponse({ success: false, error: error.toString() });
  }
}

function initializeSheetHeaders(sheet) {
  var headers = [
    "Timestamp",
    "Name",
    "Email",
    "Pre-ISB Industry",
    "Pre-ISB Function",
    "P1 Cluster",
    "P1 Industry",
    "P1 Function",
    "P2 Cluster",
    "P2 Industry",
    "P2 Function",
    "P3 Cluster",
    "P3 Industry",
    "P3 Function"
  ];
  sheet.appendRow(headers);
  // Freeze header row and make it bold
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  sheet.setFrozenRows(1);
}

function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
