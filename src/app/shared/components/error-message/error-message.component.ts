import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error-message',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (message) {
      <div class="error-message" role="alert">
        <span class="error-icon">⚠</span>
        <span class="error-text">{{ message }}</span>
      </div>
    }
  `,
  styles: [`
    .error-message {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      margin: 16px 0;
      background-color: #fee;
      border: 1px solid #fcc;
      border-radius: 4px;
      color: #c33;
    }

    .error-icon {
      font-size: 20px;
      margin-right: 12px;
    }

    .error-text {
      flex: 1;
      font-size: 14px;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorMessageComponent {
  @Input() message: string = '';
}
