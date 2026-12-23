import { Component, ChangeDetectionStrategy, computed, inject, input } from '@angular/core';
import { Cv } from '../model/cv';
import { EmbaucheService } from '../services/embauche.service';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { DefaultImagePipe } from '../pipes/default-image.pipe';

@Component({
    selector: 'app-cv-card',
    templateUrl: './cv-card.component.html',
    styleUrls: ['./cv-card.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterLink, DefaultImagePipe]
})
export class CvCardComponent {
  private embaucheService = inject(EmbaucheService);
  private toastr = inject(ToastrService);

  readonly cv = input<Cv | null>(null);

  readonly fullName = computed(() => {
    const cv = this.cv();
    return cv ? `${cv.firstname} ${cv.name}` : '';
  });

  embaucher() {
    const cv = this.cv();
    if (!cv) return;
    if (this.embaucheService.embauche(cv)) {
      this.toastr.success(`${this.fullName()} a été pré embauché`);
    } else {
      this.toastr.warning(`${this.fullName()} est déjà pré embauché`);
    }
  }
}
