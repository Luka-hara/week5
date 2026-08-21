import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  // model bound to the form fields via [(ngModel)]
  email: string = '';
  password: string = '';

  // error message shown when login fails
  errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  login(): void {
    this.http
      .post<any>('http://localhost:3000/api/auth', {
        email: this.email,
        password: this.password,
      })
      .subscribe({
        next: (response) => {
          if (response.valid) {
            this.errorMessage = '';

            // Session/local storage can only hold strings, so we convert
            // the user object to a string with JSON.stringify before saving it.
            // The password was never sent back from the server, so it can't
            // end up in storage.
            localStorage.setItem('currentUser', JSON.stringify(response));

            this.router.navigate(['/profile']);
          } else {
            this.errorMessage = 'Invalid email or password. Please try again.';
          }
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = 'Could not reach the server. Please try again later.';
        },
      });
  }
}
