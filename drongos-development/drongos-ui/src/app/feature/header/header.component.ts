import { Component, ElementRef,ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CodeTransferService } from '../../shared/CodeGenerator/services/code-transfer.service';
import { DrongosDataStructure } from '../drongos-main/model/drongos-data';
import { HttpClient } from '@angular/common/http';
import { JsonTransferSerice } from '../../shared/CodeGenerator/services/json-transfer.service';
import { DraftService } from '../../shared/CodeGenerator/services/draft.service';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  jsonInput: string = '';
  htmlCode: string = '';
  cssCode: string = '';
  tsCode: string = '';
  isLoading: boolean = false;
  error: string | null = null;
  activeTab: string = 'html';
  copyMessage: string | null = null;
  frameworkData!: DrongosDataStructure;
  componentRefs: any[][] = [];
  grid: any;

  constructor(
    private router: Router,
    private codeTransferService: CodeTransferService,
    private http: HttpClient,
    private jsontransferservice: JsonTransferSerice,
    private draftService:DraftService
  ) {}

  onGenerateJson() {
    this.router.navigate(['/code-generator']);
    this.jsontransferservice.triggerGenerateLayout();
  }

  ongeneratelayout() {
    this.router.navigate(['/code-generator']);
  }

  handleJsonGeneration(jsonData: string) {
    this.codeTransferService.updateJsonData(jsonData);
    this.router.navigate(['/code-generator']);
  }

  async addToCsvFile() {
    this.jsontransferservice.triggerAddtoCSV();
  }

  generateJSON(): void {
    if (!this.grid || !Array.isArray(this.grid) || this.grid.length === 0) {
      alert('Layout not created');
      console.error('Invalid grid structure');
      return;
    }

    const calculateColMd = (cellWidth: number, totalWidth: number): number => {
      const colMd = Math.round((cellWidth / totalWidth) * 12);
      return Math.max(1, Math.min(12, colMd));
    };

    const simplifyProperties = (properties: any): any => {
      if (!properties || typeof properties !== 'object') {
        return properties;
      }
      const result: any = {};
      if (Array.isArray(properties.data)) {
        result.data = properties.data;
      }
      if (properties.buttonClass) {
        result.buttonClass = properties.buttonClass;
      }
      return result;
    };

    const row: any[] = [];
    this.grid.forEach((gridRow: any[], rowIndex: number) => {
      if (!Array.isArray(gridRow)) {
        console.error(`Invalid row at index ${rowIndex}`);
        return;
      }

      const columns: any[] = [];
      const totalWidth = gridRow.reduce(
        (sum: number, cell: any) => sum + (cell?.width || 0),
        0
      );

      gridRow.forEach((cell: any, colIndex: number) => {
        if (!cell) {
          console.error(`Invalid cell at row ${rowIndex}, column ${colIndex}`);
          return;
        }

        const colMd = cell.width ? calculateColMd(cell.width, totalWidth) : 12;
        let type = 'empty';
        let justifyColumnContent = cell.alignment;
        let properties = {};
        let width = cell.width ? cell.width : '';

        if (
          this.componentRefs &&
          this.componentRefs[rowIndex] &&
          this.componentRefs[rowIndex][colIndex]
        ) {
          const componentRef = this.componentRefs[rowIndex][colIndex];
          console.log(componentRef, 'in json');
          type = cell.type || 'empty';
          properties = simplifyProperties(componentRef.instance);
        }

        columns.push({
          colMd: colMd,
          type,
          justifyColumnContent,
          properties,
          width,
        });
      });

      row.push({
        columns,
      });
    });

    const jsonData = {
      container: true,
      javaScriptFramework: this.frameworkData?.selectedFramework || 'angular',
      cssFramework: this.frameworkData?.selectedCssFramework || 'bootstrap',
      formType: this.frameworkData?.selectedFormType || 'template-driven',
      backEndIntegration: false,
      unitTest: false,
      row,
    };

    console.log('Generated JSON:', JSON.stringify(jsonData));
    if (
      this.codeTransferService &&
      typeof this.codeTransferService.updateJsonData === 'function'
    ) {
      this.codeTransferService.updateJsonData(JSON.stringify(jsonData));
    } else {
      console.error(
        'codeTransferService or updateJsonData method is not available'
      );
    }
  }

 onSaveFile() {
    this.draftService.triggerJsonGeneration();
  }
  
  onOpenFile() {
    this.draftService.openAndLoadFile();  
  }
}
