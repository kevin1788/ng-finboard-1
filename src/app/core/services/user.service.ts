import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User } from '../../models/user.model';
import { MOCK_USER } from '../../mock-data/user';

// Mutable in-memory copy so updateUser() changes are reflected in the store.
let currentUser: User = { ...MOCK_USER };

@Injectable({ providedIn: 'root' })
export class UserService {
  getUser(): Observable<User> {
    return of(currentUser);
  }

  updateUser(updates: Partial<User>): Observable<User> {
    currentUser = { ...currentUser, ...updates };
    return of(currentUser);
  }
}
