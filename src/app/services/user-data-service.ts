import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PersonRecord } from '../models/person-record.model';

@Injectable({ providedIn: 'root' })
export class UserDataService {
  private url = 'https://microsoftedge.github.io/Demos/json-dummy-data/64KB.json';

  constructor(private readonly http: HttpClient) {}

  getAllUsers(): Observable<PersonRecord[]> {
    return this.http.get<PersonRecord[]>(this.url);
  }

}