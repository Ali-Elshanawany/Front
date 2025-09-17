import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './footer.html',
  styleUrls: ['./footer.scss']
})
export class Footer {
  public today: Date = new Date();
}
