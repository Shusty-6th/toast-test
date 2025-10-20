import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  input,
  OnInit,
  output,
  signal,
} from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { MessageService } from 'primeng/api';

type BookSearchState = {
  /* ... */
};

const initialState: BookSearchState = {
  /* ... */
};

export const BookSearchStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, messageService = inject(MessageService)) => ({
    saveBook(): void {
      console.log('Method saveBook() from store executed!');
      this.messageService.add({
        severity: 'info',
        summary: 'Info',
        detail: 'Toast from store',
        life: 3000,
      });
    },
  }))
);
