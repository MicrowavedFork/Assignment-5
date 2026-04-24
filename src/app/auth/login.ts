import { Component } from "@angular/core";
import { AuthService } from "./auth.service";
import { Router, RouterModule } from "@angular/router";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UserService } from "../user/user.service";
import { authGuard } from "./auth.guard";
import { MatIcon } from "@angular/material/icon";
import { MatDivider } from "@angular/material/divider";


@Component({
    standalone: true,
    selector: 'app-login',
    imports: [
  CommonModule,
  FormsModule,
  MatCardModule,
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  RouterModule,
  MatIcon,
  MatDivider,
],
    template: `
  <div>
    <mat-card>
  <mat-card-title>Login</mat-card-title>

  <mat-card-content>
    <mat-form-field appearance="outline">
      <mat-label>Email</mat-label>
      <input matInput type="email" [(ngModel)]="email">
    </mat-form-field>

    <mat-form-field appearance="outline">
      <mat-label>Password</mat-label>
      <input matInput type="password" [(ngModel)]="password">
    </mat-form-field>
  </mat-card-content>

  <mat-card-actions>
    <button mat-raised-button color="primary" (click)="login()">Login</button>
    <button mat-button routerLink="/register">Register</button>
  </mat-card-actions>
  <mat-divider></mat-divider>

<button
  mat-stroked-button
  color="primary"
  class="google-btn"
  type="button"
  (click)="loginWithGoogle()">
  <mat-icon svgIcon="google"></mat-icon>
  Sign in with Google
</button>

</mat-card>  
  </div>
    `,
    styles: `

  .google-btn {
  width: 100%;
  margin-top: 16px;
}
    
mat-card {
  max-width: 400px;
  margin: 80px auto;
}

mat-card-title {
  margin-bottom: 16px;
}

mat-form-field {
  margin-bottom: 16px;
}

    `,
})
export class LoginComponent {
    email = '';
    password = '';

    constructor(
        private auth: AuthService,
        private users: UserService,
        private router: Router 
    ) {
        
    }
    
    async login(){
    try{
        await this.auth.login(this.email, this.password);
        this.router.navigate(['/dashboard'])
    }catch (err){
    console.error( 'login failed', err);
    }
    }
    async loginWithGoogle() {
  const user = await this.auth.loginWithGoogle();
  await this.users.ensureUserProfile(user);
  this.router.navigateByUrl('/dashboard');
}

}