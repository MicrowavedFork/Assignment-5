import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule],
  templateUrl: 'app.html', 
  styleUrl:'app.css',
})
export class App {
  protected readonly title = signal('Assignment-5');
constructor(
  protected auth: AuthService,
  protected router: Router,
) {}

logout() {
  this.auth.logOut().then(() => {
    this.router.navigateByUrl('/login');
  });
}


}
