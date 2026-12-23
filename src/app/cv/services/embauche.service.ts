import { Injectable, computed, signal } from '@angular/core';
import { Cv } from '../model/cv';

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {
  private readonly _embauchees = signal<Cv[]>([]);

  readonly embauchees = this._embauchees.asReadonly();

  readonly count = computed(() => this._embauchees().length);

  embauche(cv: Cv): boolean {
    if (this._embauchees().some((embauchee) => embauchee.id === cv.id)) {
      return false;
    }
    this._embauchees.update((embauchees) => [...embauchees, cv]);
    return true;
  }
}
