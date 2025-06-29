const fs = require("fs");
const path = require("path");
const versonMain = require("./version");

/**
 * Updates the environment file with the provided key-value pairs and handles dynamic replacements.
 *
 * @param {Object} keys - An object containing the key-value pairs to update in the environment file.
 * @param {Object} replaceKeys - An object specifying dynamic key replacements.
 * @param {string} pathName - Path to the file to be updated.
 */
function buildEnvUpdate(keys, replaceKeys, pathName) {
  const envFilePath = path.resolve(__dirname, pathName);

  // Read the current content of the file
  let fileContent = fs.readFileSync(envFilePath, "utf8");

  // Handle dynamic replacements based on replaceKeys
  for (const [newKey, targetKey] of Object.entries(replaceKeys)) {
    // Match the exact target key
    const targetKeyRegex = new RegExp(`\\b${targetKey}\\b\\s*:\\s*["'](.*?)["']`);
    const targetMatch = fileContent.match(targetKeyRegex);
    const targetValue = targetMatch ? targetMatch[1] : "";

    // Create the replacement entry
    const replacementEntry = `${newKey}: ${JSON.stringify(targetValue)}`;
    const newKeyRegex = new RegExp(`\\b${newKey}\\b\\s*:\\s*["'].*?["']`);

    if (newKeyRegex.test(fileContent)) {
      // If the new key already exists, update its value
      fileContent = fileContent.replace(newKeyRegex, replacementEntry);
    } else {
      // If the new key does not exist, add it to the object
      fileContent = fileContent.replace(
        /export\s+const\s+environment\s*=\s*{/,
        `export const environment = {\n  ${replacementEntry},`
      );
    }
  }

  // Update or add the remaining keys
  for (const [key, value] of Object.entries(keys)) {
    // Match the exact key
    const keyRegex = new RegExp(`\\b${key}\\b\\s*:\\s*["'].*?["']`);
    const formattedEntry = `${key}: ${JSON.stringify(value)}`;

    if (keyRegex.test(fileContent)) {
      // If the key already exists, update its value
      fileContent = fileContent.replace(keyRegex, formattedEntry);
    } else {
      // If the key does not exist, add it to the object
      fileContent = fileContent.replace(
        /export\s+const\s+environment\s*=\s*{/,
        `export const environment = {\n  ${formattedEntry},`
      );
    }
  }

  // Write the updated content back to the file
  fs.writeFileSync(envFilePath, fileContent, "utf8");

  console.log(`${pathName} updated with keys:`, keys, "and replacements:", replaceKeys);
}

// Example usage
const keys = {
  SERVICE_NAME: process.env.ALLOW_SESSION_SERVICE_NAME || "Hex.EmmsDan.DefaultServiceName",
  BUILD_DATE: new Date().toUTCString(),
};

const replaceKeys = {
  PREV_BUILD_DATE: "BUILD_DATE",
};

// Update environment files
buildEnvUpdate(keys, replaceKeys, "env/env.dev.ts");
buildEnvUpdate(keys, replaceKeys, "env/env.prod.ts");
buildEnvUpdate(keys, replaceKeys, "env/env.staging.ts");
versonMain.main('app.json')
versonMain.main('package.json')