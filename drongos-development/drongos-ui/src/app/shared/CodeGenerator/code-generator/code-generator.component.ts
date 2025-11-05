import { Component, OnDestroy, OnInit } from '@angular/core';
import { GoogleAiService } from '../services/google-ai.service';
import { CodeTransferService } from '../services/code-transfer.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { JsonTransferSerice } from '../services/json-transfer.service';
import { coerceNumberProperty } from '@angular/cdk/coercion';

@Component({
  selector: 'app-code-generator',
  templateUrl: './code-generator.component.html',
  styleUrls: ['./code-generator.component.scss'],
})
export class CodeGeneratorComponent implements OnInit, OnDestroy {
  jsonInput: string = '';
  htmlCode: string = '';
  cssCode: string = '';
  tsxCode:string='';
  tsCode: string = '';
  isLoading: boolean = false;
  error: string | null = null;
  activeTab: string = 'html';
  copyMessage: string | null = null;
  showToast: boolean = false;
  private subscription!: Subscription;
  isCsvAdding: boolean = false;

  
 
  constructor(
    private googleAiService: GoogleAiService,
    private codeTransferService: CodeTransferService,
    private http: HttpClient,
    private router: Router,
    private jsontranferservice: JsonTransferSerice
  ) {}

  ngOnInit(): void {
    this.codeTransferService.currentJsonData.subscribe((jsonData) => {
      if (jsonData) {
        this.jsonInput = jsonData;
      }
    });
    this.subscription = this.jsontranferservice.component3Notifier$.subscribe(
      () => {
        this.addToCsv();
      }
    );
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  generateLayout() {
    this.isLoading = true;
    this.error = null;
    this.htmlCode = '';
    this.cssCode = '';
    this.tsCode = '';
    this.tsxCode='';

    this.googleAiService.generateLayoutCode(this.jsonInput).subscribe(
      (response) => {
        this.isLoading = false;
    
        // Check if response has the expected structure
        if (
          response &&
          response.candidates &&
          response.candidates.length > 0 &&
          response.candidates[0].content &&
          response.candidates[0].content.parts &&
          response.candidates[0].content.parts.length > 0
        ) {
          const fullCode = response.candidates[0].content.parts[0].text;
          console.log(fullCode);
    
          const codeOutput = fullCode.split('##');
          console.log(codeOutput);
    
          // Ensure that codeOutput has enough parts before accessing them
          if (codeOutput.length > 1 && codeOutput[1]) {
            if (codeOutput[1].includes('.html')) {
              this.htmlCode = codeOutput[1]
                .replace(' code-generator-output.component.html\n', '')
                .trim();
            }
            if (codeOutput[1].includes('.tsx')) {
              this.tsxCode = codeOutput[1]
                .replace(' code-generator-output.tsx\n', '')
                .trim();
                this.tsxCode = this.tsxCode.replace(/^```(tsx|typescript)?\n/, '') // Remove opening backticks with optional language identifier
                .replace(/```$/, ''); // Remove closing backticks
            }
          }
    
          if (codeOutput.length > 2 && codeOutput[2]) {
            if (codeOutput[2].includes('.ts')) {
              this.tsCode = codeOutput[2]
                .replace(' code-generator-output.component.ts\n', '')
                .trim();
            }
          }
    
          if (codeOutput.length > 3 && codeOutput[3]) {
            if (codeOutput[3].includes('.css') || codeOutput[3].includes('.scss')) {
              this.cssCode = codeOutput[3]
                .replace(' code-generator-output.component.css\n', '')
                .replace(' code-generator-output.component.scss\n', '')
                .trim();
            }
          }
    
          // Log the results
          console.log('HTML Content:', this.htmlCode);
          console.log('TypeScript Content:', this.tsCode);
          console.log('CSS Content:', this.cssCode);
          console.log('TSX Content:', this.tsxCode);
        } else {
          this.error = 'Unexpected response structure';
        }
      },
      (error) => {
        this.isLoading = false;
        this.error = 'An error occurred while generating the layout code: ' + error.message;
      }
    );
    
  }

  copyToClipboard(content: string, contentType: string) {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(content)
        .then(() => {
          this.showCopyMessage(`${contentType} content copied to clipboard!`);
        })
        .catch(() => {
          this.showCopyMessage('Failed to copy content.');
        });
    } else {
      this.showCopyMessage('Clipboard not supported on this browser.');
    }
  }

  showCopyMessage(message: string) {
    this.copyMessage = message;
    this.showToast = true;
  
    // Hide the toast after 3 seconds
    setTimeout(() => {
      this.showToast = false;
      this.copyMessage = null;
    }, 3000);
  }
  runCode() {
    let jsonDataObject = JSON.parse(this.jsonInput); 
    let jsFramework = jsonDataObject.javaScriptFramework;
    let cssFramework= jsonDataObject.cssFramework;

   
     // Determine transfer method based on framework
  const transferObservable = (jsFramework === 'Angular')
  ? this.codeTransferService.transferAngularCode(this.htmlCode, this.cssCode, this.tsCode, this.jsonInput)
  : this.codeTransferService.transferReactCode(this.tsxCode, this.jsonInput);

// Subscribe to the observable
transferObservable.subscribe(
  (message) => console.log('Code transferred successfully:', message),
  (error) => console.error('Error transferring code:', error.message)
);

   // Navigate based on framework and CSS library
   if (jsFramework === 'Angular') {
    if (cssFramework === 'Angular Material') {
      window.location.href = 'http://localhost:4201/angular-material-generator/form';
    } else {
      this.router.navigate(['/generator/form']);
    }
  } 
  else{
    if (cssFramework === 'Bootstrap') {
      window.location.href = 'http://localhost:3001';
    } else {
       window.location.href = 'http://localhost:3002';
    }
  } 
  
  }

  copyActiveTabContent() {
    let content = '';
    let contentType = '';
    switch(this.activeTab){
      case 'html':
        content = this.htmlCode;
        contentType = 'HTML';
        break;
      case 'css':
        content=this.cssCode;
        contentType = 'CSS';
        break;
      case 'ts':
        content=this.tsCode;
        contentType = 'TS';
        break;
      case 'tsx':
        content=this.tsxCode;
        contentType = 'TSX';
        break;

    }
    if (content) {
      this.copyToClipboard(content, contentType);
    }
  }

  
  async addToCsv() {
    try {
      // Function to escape double quotes in the HTML, CSS, and TS content
      const escapeDoubleQuotes = (str: string) => str.replace(/"/g, '""');

      // Format the JSON input
      const formattedJsonInput = JSON.stringify(JSON.parse(this.jsonInput)).replace(/"/g, '""');

      // Escape double quotes for HTML, CSS, and TS content
      const formattedHtmlCode = escapeDoubleQuotes(this.htmlCode);
      const formattedCssCode = escapeDoubleQuotes(this.cssCode);
      const formattedTsCode = escapeDoubleQuotes(this.tsCode);
      const formattedTsxCode = escapeDoubleQuotes(this.tsxCode);

      // Combine formatted content
      const formattedOutput = `${formattedHtmlCode}\n${formattedCssCode}\n${formattedTsCode}\n${formattedTsxCode}`;

      const dataToAppend = {
        input: formattedJsonInput,
        output: formattedOutput
      };

      this.http.post('http://localhost:3000/append-csv', dataToAppend).subscribe(
        response => {
          console.log('Data appended successfully:', response);
          alert('Data added to CSV successfully!');
        },
        error => {
          console.error('Error appending data:', error);
          if (error.error && error.error.message) {
            this.error = `Failed to add data to CSV: ${error.error.message}`;
          } else {
            this.error = 'Failed to add data to CSV.';
          }
        }
      );

    } catch (err) {
      console.error('Error while adding to CSV:', err);
    }
  }
  
  ngOnDestroy(): void {
    // Unsubscribe to avoid multiple triggers
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

}
