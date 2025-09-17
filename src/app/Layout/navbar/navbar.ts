import { Component, signal,effect } from '@angular/core';
import { LoginService } from '../../Core/service/login';
import { Route, Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class Navbar {


  token = signal<string | null>(null);
  constructor(private loginServ:LoginService,private router:Router){}
  ngOnInit(){
    this.token.set(this.loginServ.getToken())


  }

  onLogout(){
    this.loginServ.logout();
    this.router.navigate(['/login'])
    this.token.set(null)


  }


}
