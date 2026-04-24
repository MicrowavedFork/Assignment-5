import { Component } from "@angular/core";
import { AuthService } from "./auth.service";
import { UserService } from "../user/user.service";
import { Router, RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { MatCardModule} from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";

@Component({
    standalone: true,
    selector: 'app-register',
    imports: [
  CommonModule,
  FormsModule,
  MatCardModule,
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  RouterModule
            ],
    templateUrl: './register.html',
    styles: `
    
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
export class RegisterComponent {
    name = '';
    email = '';
    password = '';
    budgetGoal = 0;

    constructor(
        private auth: AuthService,
        private users: UserService,
        private router: Router,

    ) {
        
    }

    async register(){
        console.log('REGISTER BUTTON PRESSED');

        const cred = await this.auth.register(
            this.email, this.password
        );
        
        await this.users.createUserProfile({
            uid: cred.user.uid,
            email: this.email,
            name: this.name,
            budgetGoal: this.budgetGoal,
            createdAt: Date.now()
        });

        this.router.navigateByUrl('/dashboard');

    }
}
