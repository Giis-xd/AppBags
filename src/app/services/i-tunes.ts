import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ITunes {

  apiURL = 'https://dummyjson.com/products/category/womens-bags';

  constructor(private httpClient: HttpClient) {}

  getBolsos(): Observable<any> {

    return this.httpClient.get<any>(this.apiURL);

  }

}