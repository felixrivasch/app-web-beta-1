import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { Observable, delay, map, of, retry } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AsyncValidators {

  constructor(private readonly http: HttpClient) { }

  static ruc(control: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null>  {
    const rucNotEnable = '20123456789';
    return of(control.value == rucNotEnable)
      .pipe(
        map(
          (result: boolean) => {
            if (result) {
              return {
                rucNotEnabled: true
              }
            }
            return null;
          }
        ),
        delay(1000)
      )
  }
}
