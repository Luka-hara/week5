import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  // holds the current user's details, bound to the edit form
  user: any = {
    username: '',
    birthdate: '',
    age: null,
    email: '',
  };

  saved: boolean = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const stored = localStorage.getItem('currentUser');

    if (stored) {
      // Storage only holds strings, so parse it back into an object
      this.user = JSON.parse(stored);
    } else {
      // no logged in user - send them back to login
      // (the AuthGuard normally handles this before the component even
      // loads, but this is a safety net)
      this.router.navigate(['/login']);
    }
  }

  saveProfile(): void {
    // convert the (possibly edited) user object back to a string and
    // save it back to localStorage
    localStorage.setItem('currentUser', JSON.stringify(this.user));
    this.saved = true;
  }
}
