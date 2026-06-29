import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Enable JSON request body parsing
  app.use(express.json());

  // In-memory array to simulate database/spreadsheet storage when APPS_SCRIPT_URL is not set
  let localMemorySubmissions: any[] = [];

  // API Routes
  
  // Check if email has submitted
  app.post("/api/sheets/check", async (req, res) => {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const appsScriptUrl = process.env.APPS_SCRIPT_URL;

    if (appsScriptUrl) {
      try {
        const targetUrl = `${appsScriptUrl}?action=check&email=${encodeURIComponent(normalizedEmail)}`;
        const response = await fetch(targetUrl);
        if (response.ok) {
          const result = await response.json();
          return res.json(result);
        } else {
          console.error("Google Apps Script returned an error:", response.statusText);
        }
      } catch (err) {
        console.error("Failed to connect to Google Apps Script:", err);
      }
    }

    // Fallback to server-side in-memory submissions if Apps Script isn't configured/connected
    const found = localMemorySubmissions.find(
      (sub) => sub.email.toLowerCase() === normalizedEmail
    );
    if (found) {
      return res.json({ submitted: true, response: found });
    }
    return res.json({ submitted: false });
  });

  // Submit new response
  app.post("/api/sheets/submit", async (req, res) => {
    const { response } = req.body;
    if (!response || !response.email) {
      return res.status(400).json({ error: "Valid response object is required" });
    }

    const appsScriptUrl = process.env.APPS_SCRIPT_URL;

    if (appsScriptUrl) {
      try {
        const responseFromScript = await fetch(appsScriptUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(response),
        });

        if (responseFromScript.ok) {
          const result = await responseFromScript.json();
          if (result.success) {
            return res.json({ success: true });
          }
        } else {
          console.error("Google Apps Script append failed:", responseFromScript.statusText);
        }
      } catch (err) {
        console.error("Failed to append response to Google Apps Script:", err);
      }
    }

    // Fallback to in-memory submission if Apps Script is not configured
    const normalizedEmail = response.email.trim().toLowerCase();
    const index = localMemorySubmissions.findIndex(
      (sub) => sub.email.toLowerCase() === normalizedEmail
    );
    if (index !== -1) {
      localMemorySubmissions[index] = response;
    } else {
      localMemorySubmissions.push(response);
    }
    
    return res.json({ success: true, warning: "Saved in server memory. Configure APPS_SCRIPT_URL for Google Sheets." });
  });

  // Vite middleware for development or Static files for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
