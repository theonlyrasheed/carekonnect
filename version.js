const fs = require("fs");
const path = require("path");

/**
 * Increments the version number based on the type (major, minor, or patch).
 *
 * @param {string} currentVersion - The current version string (e.g., "0.14.9").
 * @param {string} type - The type of increment ("major", "minor", "patch").
 * @returns {string} - The incremented version string.
 */
function incrementVersion(currentVersion, type) {
  const versionParts = currentVersion.split(".").map(Number);
  
  // Check if the version is in a valid format
  if (versionParts.some(isNaN)) {
    throw new Error(`Invalid version format: "${currentVersion}"`);
  }

  const [major, minor, patch] = versionParts;

  switch (type) {
    case "major":
      return `${major + 1}.0.0`;
    case "minor":
      return `${major}.${minor + 1}.0`;
    case "patch":
      return `${major}.${minor}.${patch + 1}`;
    default:
      throw new Error(`Invalid increment type: ${type}. Use "major", "minor", or "patch".`);
  }
}

/**
 * Updates the versionKey in the content of the given file, preserving the format.
 *
 * @param {string} filePath - Path to the file containing the version.
 * @param {string} versionKey - The dynamic key (e.g., "version", "appVersion").
 * @param {string} newVersion - The new version to set.
 */
function updateVersionInFile(filePath, versionKey, newVersion) {
    
  const resolvedPath = path.resolve(__dirname, filePath);

  // Read the current file content
  let fileContent = fs.readFileSync(resolvedPath, "utf8");

  // Define regex to match the version key in multiple formats
  const versionRegex = new RegExp(
    `\\s*['"]?(${versionKey})\\s*[:=]?\\s*['"]?([^'"]+)['"]?\\s*['"]?([^'"]+)['"]`
  );

  // Format the new version entry
  const formattedVersion = `${newVersion}`;

  // Check if the versionRegex matches any occurrence of the versionKey
  if (versionRegex.test(fileContent)) {
    fileContent = fileContent.replace(versionRegex, (match, key, currentValue) => {
      if (match.includes("=")) {
        return `\n${key}=${formattedVersion}`; // Maintain `=` format if present
      }
      // Keep the format intact
      if (match.includes('"')) {
        return `\n"${key}": "${formattedVersion}"`; // Maintain double quotes if they exist
      }
      if (match.includes("'")) {
        return `\n'${key}': '${formattedVersion}'`; // Maintain single quotes if they exist
      }
      return match; // Fallback if none of the above formats match
    });
  } else {
    throw new Error(`${versionKey} field not found in the file.`);
  }

  // Write the updated content back to the file
  fs.writeFileSync(resolvedPath, fileContent, "utf8");

  console.log(`Updated ${versionKey} to ${newVersion} in ${filePath}`);
}

// Main script logic
function main(pathName) {
  const args = process.argv.slice(2);
  let versionKey = "version"; // Default to "version" if no key is provided
  let filePath;

  // Parse command-line arguments
  for (let key of args) {
    if (key.startsWith('-p:')) {
      filePath = key.replace('-p:', '');
    }
    if (key.startsWith('-v:')) {
      versionKey = key.replace('-v:', '');
    }
  }
  if (pathName && !filePath){
    filePath = pathName
  }

  if (!filePath) {
    console.log('Please specify file path');
    return;
  }
  
  // Get the current version from the file
  const resolvedPath = path.resolve(__dirname, filePath);
  let fileContent = fs.readFileSync(resolvedPath, "utf8");

  // Find the current version using regex
  const match = fileContent.match(new RegExp(
    `\\s*['"]?(${versionKey})\\s*[:=]?\\s*['"]?([^'"]+)['"]?\\s*['"]?([^'"]+)['"]`
)
);

  if (!match) {
    throw new Error(`Current ${versionKey} not found in the file.`);
  }
  const currentVersion = match[3];

  // Determine the type of increment
  let incrementType;
  if (args.includes("--major")) {
    incrementType = "major";
  } else if (args.includes("--minor")) {
    incrementType = "minor";
  } else if (args.includes("--patch")) {
    incrementType = "patch";
  } else {
    throw new Error("Please specify --major, --minor, or --patch.");
  }

  // Increment the version
  const newVersion = incrementVersion(currentVersion, incrementType);

  // Update the version in the file
  updateVersionInFile(filePath, versionKey, newVersion);
}


module.exports = { main }