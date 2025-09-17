import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';

import { LoginService } from '../../../Core/service/login';
import { ReactiveModeuls } from '../../../Shared/Modules/ReactiveForms.module';
import { ILoginDto } from '../../../Core/Interface/LoginDto';
import { AuthDto } from '../../../Core/Interface/authDto';
import { IGenericResponse } from '../../../Core/Interface/GenericResponse';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [...ReactiveModeuls],
  templateUrl: './login.html',
})
export class Login {
  loginForm!: FormGroup;
  @ViewChild('errmsg') inputElement!: ElementRef;

  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onLogin(){
    if (this.loginForm.valid) {
      const loginDto: ILoginDto = {
        email: this.loginForm.value.email,
        password: this.loginForm.value.password,
      };
    this.loginService.login(loginDto).subscribe({
      next: (res) => {
        this.inputElement.nativeElement.textContent=''
          this.loginService.saveToken(res.data.token,res.data.refreshToken);
          console.log('Logged in successfully ✅');
          console.log(res);
          this.router.navigate(['/']);
          console.log('After navigate');


      },
      error: (error:HttpErrorResponse) => {
        this.inputElement.nativeElement.textContent=error.error
        console.log("****************")
          console.log(error.error)
      },
    });

  }}


  onCheckUser() {
    console.log('Decoded User:', this.loginService.getUser());
    console.log('Is Logged In:', this.loginService.isLoggedIn());
  }
}
