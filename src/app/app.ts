import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CrudOperations } from "./componenets/crud-operations/crud-operations";
import { Forms } from "./componenets/forms/forms";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CrudOperations, Forms],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('crud');
}
