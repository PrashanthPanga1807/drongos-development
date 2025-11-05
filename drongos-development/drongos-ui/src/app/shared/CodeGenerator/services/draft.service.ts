import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DraftService {
  constructor() { }
 
  private generateJsonSubject = new Subject<void>();
  private loadLayoutSubject = new Subject<any>();

  saved_draft$ = this.generateJsonSubject.asObservable();
  loadLayout$ = this.loadLayoutSubject.asObservable();

  triggerJsonGeneration() {
    this.generateJsonSubject.next();
  }
  
  async saveJsonAsFile(json: any) {
    if (!json) {
      alert('No data to save');
      return;
    }
  
    try {
      if ('showSaveFilePicker' in window) {
        const fileHandle = await (window as any).showSaveFilePicker({
          types: [
            {
              description: 'JSON File',
              accept: { 'application/json': ['.json'] },
            },
            {
              description: 'Text File',
              accept: { 'text/plain': ['.txt'] },
            },
            {
              description: 'XML File',
              accept: { 'application/xml': ['.xml'] },
            }
          ],
        });
  
        const writable = await fileHandle.createWritable();
        
        const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json' });  
        await writable.write(blob);
        await writable.close();
      } else {
       this.fallbackSaveMethod(json);
      }
    } catch (err) {
      console.error('Failed to save the file:', err);
      alert('Failed to save the file. Please try again.');
    }
  }
  
  private fallbackSaveMethod(data: any) {
    const fileType = prompt('Please enter file type (e.g., json, txt, xml):', 'json');
    if (!fileType) {
      alert('No file type entered. Save operation cancelled.');
      return;
    }
  
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: `application/${fileType}` });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `layout.${fileType}`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }

    async openAndLoadFile() {
      try {
        const [fileHandle] = await (window as any).showOpenFilePicker({
          types: [
            {
              description: 'JSON or Text File',
              accept: {
                'application/json': ['.json'],
                'text/plain': ['.txt'],
              }
            }
          ]
        });
  
        const file = await fileHandle.getFile();
        const content = await file.text();  
  
        try {
          const jsonData = JSON.parse(content);  
          this.loadLayout(jsonData);  
        } catch {
         this.loadLayout(content);  
        }
  
      } catch (err) {
        console.error('Failed to open the file:', err);
        alert('Failed to open the file. Please try again.');
      }
    }
    
     loadLayout(jsonData: any) {
      this.loadLayoutSubject.next(jsonData);
    }
}
