import { Component, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { catchError, EMPTY } from 'rxjs';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../auth/services/auth.service';
import { DefaultImagePipe } from '../pipes/default-image.pipe';

@Component({
    selector: 'app-details-cv',
    templateUrl: './details-cv.component.html',
    styleUrls: ['./details-cv.component.css'],
    imports: [DefaultImagePipe]
})
export class DetailsCvComponent {
  private cvService = inject(CvService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private toastr = inject(ToastrService);
  authService = inject(AuthService);

  /** Le paramètre :id de la route */
  readonly id = input.required<string>();

  /** Le cv correspondant à l'id, rechargé à chaque changement d'id */
  protected readonly cvResource = rxResource({
    params: () => Number(this.id()),
    stream: ({ params: id }) =>
      this.cvService.getCvById(id).pipe(
        catchError(() => {
          this.goBack();
          return EMPTY;
        }),
      ),
  });

  deleteCv(cv: Cv) {
    this.cvService.deleteCvById(cv.id).subscribe({
      next: () => {
        this.toastr.success(`${cv.name} supprimé avec succès`);
        this.goBack();
      },
      error: () => {
        this.toastr.error(
          `Problème avec le serveur veuillez contacter l'admin`
        );
      },
    });
  }

  /** Remonte d'un niveau : /cv/list/5 -> /cv/list et /cv/5 -> /cv */
  private goBack() {
    this.router.navigate(['..'], { relativeTo: this.activatedRoute });
  }
}