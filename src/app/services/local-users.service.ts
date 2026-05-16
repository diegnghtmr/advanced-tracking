import { Injectable } from '@angular/core';
import { LocalUser } from '../models/local-user.interface';

@Injectable({
  providedIn: 'root',
})
export class LocalUsersService {
  private users: LocalUser[] = [
    { id: 1, name: 'Ana García', email: 'ana@example.com', role: 'Admin' },
    { id: 2, name: 'Carlos López', email: 'carlos@example.com', role: 'Editor' },
    { id: 3, name: 'María Pérez', email: 'maria@example.com', role: 'Viewer' },
  ];

  getUsers(): LocalUser[] {
    return this.users;
  }
}
