import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';

interface ApiResponse {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class CodeTransferService {

  private apiUrlAngular = 'http://localhost:3000/update-angular-code';
  private apiUrlReact = 'http://localhost:3000/update-react-code';
  private jsonDataSource = new BehaviorSubject<string>('');
  currentJsonData = this.jsonDataSource.asObservable();
  constructor(private http: HttpClient) { }

  transferAngularCode(html: string, css: string, ts: string ,json:any): Observable<string> {
    let jsonDataObject = JSON.parse(json); 
    let jsFramework = jsonDataObject.javaScriptFramework;
    let cssFramework= jsonDataObject.cssFramework;
    
    return this.http.post<ApiResponse>(this.apiUrlAngular, { html, css, ts , jsFramework, cssFramework}).pipe(
      map(response => {
        if (response.success) {
          return response.message;
        } else {
          throw new Error(response.message);
        }
      })
    );
  
  }

  transferReactCode(tsx: string ,json:any): Observable<string> {
    let jsonDataObject = JSON.parse(json); 
    let jsFramework = jsonDataObject.javaScriptFramework;
    let cssFramework = jsonDataObject.cssFramework;

    return this.http.post<ApiResponse>(this.apiUrlReact, { tsx , jsFramework, cssFramework}).pipe(
      map(response => {
        if (response.success) {
          return response.message;
        } else {
          throw new Error(response.message);
        }
      })
    );
  }

  updateJsonData(jsonData: string) {
    this.jsonDataSource.next(jsonData);
  }
}
