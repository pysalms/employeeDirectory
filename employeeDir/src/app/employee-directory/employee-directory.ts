import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-employee-directory',
  styleUrl: './employee-directory.css',
  templateUrl: './employee-directory.html',
})
export class EmployeeDirectory {

  onSearch() {
    console.log('search clicked');
  }

  onClear() {
    console.log('search clicked');
  }


}
