import { Component, computed, effect } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { UserService } from '../user/user.service';
import { UserProfile } from '../user/user.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-profile',
  imports:[
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    RouterModule
  ],

  templateUrl: 'profile.html',
  styles: `
  mat-card {
    margin: auto;
    max-width: 500px;
  }
  p{
    margin: 8px 0;
  }
  `,
})
export class ProfileComponent {
  profile: UserProfile | null = null;
  saving = false;

  constructor(
    public auth: AuthService,
    public users: UserService
  ) {
    effect(() => {
      const user = this.auth.user();
      if (user) {
        this.loadProfile(user.uid);
      }
    });
  }
  
  async loadProfile(uid: string) {
    this.profile = await this.users.getUserProfile(uid);
  }

  async saveProfile() {
    if (!this.profile) return;

    this.saving = true;

    await this.users.updateUserProfile(this.profile.uid, {
      name: this.profile.name,
      budgetGoal: this.profile.budgetGoal
    });

    this.saving = false;
  }
}