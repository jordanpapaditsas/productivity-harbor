import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNavComponent } from '../app/layout/side-nav/side-nav.component';
import { FooterComponent } from '../app/layout/footer/footer.component';
import { AuthService } from './shared/services/auth.service';
import { LoginComponent } from './features/auth/login/login.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SideNavComponent, FooterComponent, LoginComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'client';
  private authService = inject(AuthService);
  isAuthenticated = this.authService.isAuthenticated;
}
