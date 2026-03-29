import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  isLoggedIn = true;
  isAdmin = false;
  constructor() { }

  isAutenticated() {
    return this.isLoggedIn;
  }
  isAdminUser() {
    return this.isAdmin;
  }

  
}
