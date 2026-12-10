import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeDirectory } from './employee-directory/employee-directory';
@Component({
  imports: [RouterOutlet, EmployeeDirectory],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('employeeDir');
}
