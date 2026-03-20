import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './features/navbar/navbar';
import { GlobalLoadingComponent } from './shared/components';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, GlobalLoadingComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('task-flow');
}
