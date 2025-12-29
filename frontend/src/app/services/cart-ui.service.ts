import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartUIService {
  private openCartSubject = new Subject<void>();
  public openCart$ = this.openCartSubject.asObservable();

  openCart(): void {
    this.openCartSubject.next();
  }
}

