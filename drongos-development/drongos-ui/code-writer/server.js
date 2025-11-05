const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");
const bodyParser = require("body-parser");
const { exec } = require("child_process");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

let outputProjectPath = path.join(
  __dirname,
  ""
);
console.log(outputProjectPath);

const csvFilePath = path.join(__dirname, "ALL_Layouts.csv");

const materialModuleMap = {
  // Buttons and Indicators
  "mat-button": "MatButtonModule",
  "mat-icon-button": "MatButtonModule",
  "mat-checkbox": "MatCheckboxModule",
  "mat-radio-button": "MatRadioModule",
  "mat-slide-toggle": "MatSlideToggleModule",
  "mat-badge": "MatBadgeModule",
  "mat-icon": "MatIconModule",

  // Navigation
  "mat-toolbar": "MatToolbarModule",
  "mat-sidenav": "MatSidenavModule",
  "mat-menu": "MatMenuModule",
  "mat-tab-group": "MatTabsModule",

  // Form Controls
  "mat-form-field": "MatFormFieldModule",
  "mat-input": "MatInputModule",
  "mat-select": "MatSelectModule",
  "mat-slider": "MatSliderModule",
  "mat-datepicker": "MatDatepickerModule",
  "mat-native-datepicker": "MatNativeDateModule",
  "mat-autocomplete": "MatAutocompleteModule",
  "mat-label": "MatFormFieldModule",

  // Layout
  "mat-grid-list": "MatGridListModule",
  "mat-card": "MatCardModule",
  "mat-divider": "MatDividerModule",
  "mat-list": "MatListModule",
  "mat-expansion-panel": "MatExpansionModule",
  "mat-card-content": "MatCardModule",

  // Popups & Modals
  "mat-dialog": "MatDialogModule",
  "mat-snack-bar": "MatSnackBarModule",
  "mat-tooltip": "MatTooltipModule",
  
  // Tables
  "mat-table": "MatTableModule",
  "mat-paginator": "MatPaginatorModule",
  "mat-sort": "MatSortModule",

  // Progress Indicators
  "mat-progress-bar": "MatProgressBarModule",
  "mat-progress-spinner": "MatProgressSpinnerModule",

  // Stepper
  "mat-stepper": "MatStepperModule",

  // Other
  "mat-chips": "MatChipsModule",
  "mat-button-toggle": "MatButtonToggleModule",
  "mat-tree": "MatTreeModule",
  "mat-toolbar-row": "MatToolbarModule",
  "mat-nav-list": "MatListModule",
  
  // Forms (Additional)
  "mat-slide-toggle": "MatSlideToggleModule",
  "mat-radio-group": "MatRadioModule",
};

// Function to find Material modules used in the HTML
function findMaterialModules(html) {
  const foundModules = new Set();

  for (const tag in materialModuleMap) {
    const regex = new RegExp(`<${tag}(\\s|>)`, "g");
    if (regex.test(html)) {
      foundModules.add(materialModuleMap[tag]);
    }
  }

  return Array.from(foundModules);
}

// Helper function to map modules to their correct import paths
function mapToMaterialImports(modules) {
  const materialImportPaths = {
    MatButtonModule: '@angular/material/button',
    MatIconModule: '@angular/material/icon',
    MatCheckboxModule: '@angular/material/checkbox',
    MatRadioModule: '@angular/material/radio',
    MatSlideToggleModule: '@angular/material/slide-toggle',
    MatBadgeModule: '@angular/material/badge',
    MatToolbarModule: '@angular/material/toolbar',
    MatSidenavModule: '@angular/material/sidenav',
    MatMenuModule: '@angular/material/menu',
    MatTabsModule: '@angular/material/tabs',
    MatFormFieldModule: '@angular/material/form-field',
    MatInputModule: '@angular/material/input',
    MatSelectModule: '@angular/material/select',
    MatSliderModule: '@angular/material/slider',
    MatDatepickerModule: '@angular/material/datepicker',
    MatNativeDateModule: '@angular/material/core',
    MatAutocompleteModule: '@angular/material/autocomplete',
    MatGridListModule: '@angular/material/grid-list',
    MatCardModule: '@angular/material/card',
    MatDividerModule: '@angular/material/divider',
    MatListModule: '@angular/material/list',
    MatExpansionModule: '@angular/material/expansion',
    MatDialogModule: '@angular/material/dialog',
    MatSnackBarModule: '@angular/material/snack-bar',
    MatTooltipModule: '@angular/material/tooltip',
    MatTableModule: '@angular/material/table',
    MatPaginatorModule: '@angular/material/paginator',
    MatSortModule: '@angular/material/sort',
    MatProgressBarModule: '@angular/material/progress-bar',
    MatProgressSpinnerModule: '@angular/material/progress-spinner',
    MatStepperModule: '@angular/material/stepper',
    MatChipsModule: '@angular/material/chips',
    MatButtonToggleModule: '@angular/material/button-toggle',
    MatTreeModule: '@angular/material/tree',
  };

  return modules.map(module => `import { ${module} } from '${materialImportPaths[module]}';`);
}

app.post("/update-react-code", (req, res) => {
  const { tsx, jsFramework, cssFramework} = req.body;

  console.log("Received TSX:", tsx);

  // Determine the output project path based on frameworks
  if (jsFramework === 'React' && cssFramework === 'Bootstrap') {
    outputProjectPath = path.join(__dirname, `../../storybook-react-bootstrap/src/output`);
  }
  else {
    outputProjectPath = path.join(__dirname, `../../storybook-react-mui/src/output`);
  }

  try {
    // Write TSX file
    if (tsx && typeof tsx === "string") {
      fs.writeFileSync(
        path.join(outputProjectPath, "code-generator-output.tsx"),
        tsx,
        { encoding: "utf-8" }
      );
      console.log("TSX file written successfully.");
    } else {
      console.log("No TSX provided, skipping TSX file write.");
    }

    res.status(200).send("Files written successfully.");
  } catch (error) {
    console.error("Error writing files:", error);
    res.status(500).send("Error writing files.");
  }
});


// Route to update angular code and trigger a project rebuild
app.post("/update-angular-code", (req, res) => {
  const { html, css, ts ,jsFramework , cssFramework} = req.body;
  let scss= css;
  console.log("Received HTML:", html);
  console.log("Received SCSS:", scss);
  console.log("Received TS:", ts);

  if(jsFramework == 'Angular' && cssFramework== 'Angular Material'){
    outputProjectPath = path.join(
      __dirname,
      "../../storybook-angular-material-ui/src/app/output/code-generator-output"
    );
  }
  
  else{
    outputProjectPath = path.join(
      __dirname,
      "../src/app/shared/output/code-generator-output"
    );
  }
    
  try {
    // Write HTML file
    fs.writeFileSync(
      path.join(outputProjectPath, "code-generator-output.component.html"),
      html,
      { encoding: "utf-8" }
    );
    console.log("HTML file written successfully.");

    // Write SCSS file if provided
    if (scss && typeof scss === "string") {
      fs.writeFileSync(
        path.join(outputProjectPath, "code-generator-output.component.scss"),
        scss,
        { encoding: "utf-8" }
      );
      console.log("SCSS file written successfully.");
    } else {
      console.log("No SCSS provided, skipping SCSS file write.");
    }

    // Write TS file if provided
    if (ts && typeof ts === "string") {
      fs.writeFileSync(
        path.join(outputProjectPath, "code-generator-output.component.ts"),
        ts,
        { encoding: "utf-8" }
      );
      console.log("TS file written successfully.");
    } else {
      console.log("No TS provided, skipping TS file write.");
    }

    // Extract Class Name and Update Routing and Module Files
    const classNameMatch = ts.match(/export\s+class\s+(\w+)/);
    if (!classNameMatch || classNameMatch.length < 2) {
      throw new Error("Unable to extract class name from TS file.");
    }
    const className = classNameMatch[1];
    console.log("Extracted Class Name:", className);

    const pathValue = className
      .replace(/([a-z])([A-Z])/g, "$1-$2")
      .replace(/-component$/i, "")
      .toLowerCase();
    console.log("Generated Path Value:", pathValue);

    // Update Routing File
    const routingFilePath = path.join(
      outputProjectPath,
      "code-generator-output-routing.module.ts"
    );
    let routingContent = fs.readFileSync(routingFilePath, {
      encoding: "utf-8",
    });

    const importStatement = `import { ${className} } from './${pathValue}.component';`;
    const routePath = `{ path: '', component: ${className} }`;

    if (!routingContent.includes(importStatement)) {
      routingContent = importStatement + "\n" + routingContent;
    }

    const routesArrayRegex = /const\s+routes\s*:\s*Routes\s*=\s*\[([^\]]*)\]/;
    const matchRoutesArray = routingContent.match(routesArrayRegex);

    if (matchRoutesArray) {
      const routesArrayContent = matchRoutesArray[1];
      if (!routesArrayContent.includes(routePath)) {
        const updatedRoutesArrayContent = routesArrayContent.trim()
          ? `${routesArrayContent}, ${routePath}`
          : routePath;
        routingContent = routingContent.replace(
          routesArrayRegex,
          `const routes: Routes = [${updatedRoutesArrayContent}]`
        );
      } else {
        console.log("Route already exists in the routes array.");
      }
    } else {
      routingContent += `\nconst routes: Routes = [${routePath}];`;
    }

    fs.writeFileSync(routingFilePath, routingContent, { encoding: "utf-8" });
    console.log("Routing file updated successfully.");

    
    
    // Update Module File
    const moduleFilePath = path.join(
      outputProjectPath,
      "code-generator-output.module.ts"
    );
    let moduleContent = fs.readFileSync(moduleFilePath, { encoding: "utf-8" });

    // Find and collect material modules
    const materialModules = findMaterialModules(html);
    const materialImportStatements = mapToMaterialImports(materialModules);
    materialImportStatements.forEach((importStmt) => {
      if (!moduleContent.includes(importStmt)) {
        moduleContent = importStmt + "\n" + moduleContent;
      }
    });

    // Add the generated component to the NgModule imports array
    const ngModuleRegex = /imports\s*:\s*\[([^\]]*)\]/;
    const matchNgModule = moduleContent.match(ngModuleRegex);
    if (matchNgModule) {
      let importsArrayContent = matchNgModule[1];
      materialModules.forEach((module) => {
        if (!importsArrayContent.includes(module)) {
          importsArrayContent = importsArrayContent.trim()
            ? `${importsArrayContent},\n ${module}`
            : module;
        }
      });
      moduleContent = moduleContent.replace(
        ngModuleRegex,
        `imports: [${importsArrayContent}]`
      );
    } else {
      moduleContent += `\n@NgModule({ imports: [${materialModules.join(
        ",\n "
      )}] })`;
    }

    fs.writeFileSync(moduleFilePath, moduleContent, { encoding: "utf-8" });
    console.log("Module file updated successfully.");

    // Update Index File
    const indexFilePath = path.join(outputProjectPath, "index.ts");
    const indexContent = `export const PATH = '${pathValue}';\n`;

    fs.writeFileSync(indexFilePath, indexContent, { encoding: "utf-8" });
    console.log("Index file updated successfully.");

    // Trigger project rebuild
    exec(
      "ng build --watch",
      { cwd: path.join(__dirname, "../") },
      (error, stdout, stderr) => {
        if (error) {
          console.error(`Error: ${error.message}`);
          return res
            .status(500)
            .json({
              success: false,
              message: "Error rebuilding project: " + error.message,
            });
        }
        if (stderr) {
          console.error(`stderr: ${stderr}`);
          return res
            .status(500)
            .json({ success: false, message: "Rebuild stderr: " + stderr });
        }

        console.log(`stdout: ${stdout}`);
        res.json({
          success: true,
          message: "Code updated and rebuild triggered successfully.",
        });
      }
    );
  } catch (error) {
    console.error("Error updating files:", error);
    res
      .status(500)
      .json({
        success: false,
        message: "Error updating files: " + error.message,
      });
  }

});

// Route to append data to a CSV file
app.post("/append-csv", (req, res) => {
  const { input, output } = req.body;
 
  // Combine the input and output to calculate the total character count
  const combinedLength = (input?.length || 0) + (output?.length || 0);
 
  console.log("Received input:", input);
  console.log("Received output:", output);
  console.log("Combined character count:", combinedLength);
 
  // Check if the combined length exceeds 5000 characters
  if (combinedLength > 5000) {
    return res.status(400).json({
      error: "Character limit exceeded. Input and Output combined must be 5000 characters or less."
    });
  }
 
  // Prepare the row to append
  const newRow = `"${input}","${output}"\n`;
 
  // Append to the CSV file
  fs.appendFile(csvFilePath, newRow, (err) => {
    if (err) {
      console.error("Error writing to CSV file:", err);
      return res.status(500).json({ error: "Error writing to CSV file" });
    }
    res.json({ message: `Data appended ${combinedLength} successfully` });
  });
});

// Route to add layout to JSON file
app.post("/add-layout", (req, res) => {
  const { layout } = req.body;
  const jsonFilePath = path.join(__dirname, "../src/assets/emptylayouts.json");

  try {
    let existingLayouts = [];
    if (fs.existsSync(jsonFilePath)) {
      const fileContent = fs.readFileSync(jsonFilePath, "utf-8");
      existingLayouts = JSON.parse(fileContent);
    }

    existingLayouts.push(layout);

    fs.writeFileSync(jsonFilePath, JSON.stringify(existingLayouts, null, 2));
    console.log("Layout data written to emptylayouts.json successfully.");

    res.json({ message: "Layout added to draft successfully." });
  } catch (error) {
    console.error("Error writing to JSON file:", error);
    res
      .status(500)
      .json({ message: "Error writing to JSON file: " + error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
