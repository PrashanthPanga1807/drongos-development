import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class JsonTransferSerice {
  private notifyComponent2 = new Subject<void>();
  private notifyComponent3 = new Subject<void>();

  component2Notifier$ = this.notifyComponent2.asObservable();
  triggerGenerateLayout() {
    this.notifyComponent2.next();
  }

  component3Notifier$ = this.notifyComponent3.asObservable();
  triggerAddtoCSV() {
    this.notifyComponent3.next();
  }
}
