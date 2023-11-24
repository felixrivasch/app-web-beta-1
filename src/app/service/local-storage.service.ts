import {Injectable} from '@angular/core';

import {BehaviorSubject} from 'rxjs';
import {Router} from '@angular/router';


export interface LocalStorageEvent {
  event: string;
  key: string;
  value: any;
}

@Injectable()
export class LocalStorageService {
  _eventBus: BehaviorSubject<LocalStorageEvent> = new BehaviorSubject<LocalStorageEvent>(null!);
  localStorageEventEmiter = this._eventBus.asObservable();

  constructor(public router: Router) {
  }

  public set(key: string, value: any) {
    this._eventBus.next({
      event: 'change',
      key: key,
      value: value
    });

    localStorage.setItem(key, JSON.stringify(value));
  }

  public get(key: string): any {
    const str = localStorage.getItem(key);
    return str == 'undefined' ? null : JSON.parse(str);
  }

  public getSingle(key: string): any {
    return localStorage.getItem(key);
  }

  public removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  public clearStorage(): any {
    localStorage.clear();
  }

  public setEncrypt(key: string, value: string) {
    const valueEncrypt = btoa(value);
    localStorage.setItem(key, valueEncrypt);
  }

  public getDecrypt(key: string) {
    const valueEncrypt = localStorage.getItem(key);
    if (!valueEncrypt) {
        return null;
    }
    return atob(valueEncrypt);
  }
}
