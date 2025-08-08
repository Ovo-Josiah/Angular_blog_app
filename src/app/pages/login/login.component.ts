import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  router = inject(Router);

  userObject: User = new User();

  userObj: any = {
    username: '',
    password: '',
  };

  ngOnInit(): void {
    const data = localStorage.getItem('user');
    console.log(data);
  }

  onLogin() {
    console.log(this.userObj);
    const userName = this.userObj.username.trim();
    const passWord = this.userObj.password.trim();

    if (userName == 'emma' && passWord == '123456') {
      localStorage.setItem(
        'user',
        JSON.stringify({
          username: userName,
          password: passWord,
        })
      );
      this.router.navigateByUrl('/blog');
    } else {
      alert('Incorrect Username or Password');
    }
  }

  onSubmit() {
    return 'Hello World';
  }
}

class User {
  username: string;
  password: string;

  constructor() {
    this.username = '';
    this.password = '';
  }
}
