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
import { ImportsModule } from './imports';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { Ripple } from 'primeng/ripple';
import { BookSearchStore } from './store';

@Component({
  selector: 'toast-basic-demo',
  templateUrl: './toast-basic-demo.html',
  standalone: true,
  imports: [ImportsModule],
  providers: [MessageService],
})
export class ToastBasicDemo {
  constructor(private messageService: MessageService) {}

  readonly store = inject(BookSearchStore);

  show() {
    this.messageService.add({
      severity: 'info',
      summary: 'Info',
      detail: 'Toast from component.',
      life: 3000,
    });
  }

  callStore() {
      this.store.saveBook();
  }
}
