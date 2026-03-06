// Step 1: Declare a global variable
let browser = "Chrome";

// Step 2: Create a function that accepts a callback
function checkBrowserVersion(callback: { (version: any): void; (arg0: string): void; }) {
  setTimeout(function() {
    console.log("Unknown function");
  }, 3000);

  // Pass browser to the callback
  callback(browser);
}

// Step 3: Write a callback function that accepts a parameter
function logBrowserVersion(version: string) {
  console.log("Browser version using callback: " + version);
}

// Step 4: Call checkBrowserVersion and pass the callback
checkBrowserVersion(logBrowserVersion);
