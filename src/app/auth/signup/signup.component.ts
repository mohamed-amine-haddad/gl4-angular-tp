import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../services/auth.service';
import { CredentialsDto } from '../dto/credentials.dto';
import { APP_ROUTES } from '../../../config/routes.config';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  imports: [FormsModule],
})
export class SignupComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  signup(credentials: CredentialsDto) {
    this.authService.signup(credentials).subscribe({
      next: () => {
        this.toastr.success('Compte créé, vous pouvez vous connecter');
        this.router.navigate([APP_ROUTES.login]);
      },
      error: () => {
        this.toastr.error('Inscription impossible (email déjà utilisé ?)');
      },
    });
  }
}