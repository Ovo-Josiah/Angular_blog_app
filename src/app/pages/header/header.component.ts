import { CommonModule, NgClass } from '@angular/common';
import { Component, inject, Input, OnDestroy, OnInit } from '@angular/core';
import { CdkMenuModule } from '@angular/cdk/menu';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [NgClass, CdkMenuModule, RouterLink, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
  @Input() collapsed = false;
  @Input() screenWidth = 0;

  router = inject(Router);

  user: User = new User();

  userItems = HeaderMenuItem;

  getHeaderClass(): string {
    let styleClass = '';
    if (this.collapsed && this.screenWidth > 768) {
      styleClass = 'head-trimmed';
    } else {
      styleClass = 'head-md-screen';
    }
    return styleClass;
  }

  ngOnInit(): void {
    const data = localStorage.getItem('user');
    if (data) {
      this.user = JSON.parse(data);
    }
  }

  // ngOnDestroy(): void {
  //   const res = confirm('Are you sure you want to log out?');
  //   if (res) {
  //     this.handleClick;
  //   } else {
  //     return;
  //   }
  // }

  handleClick() {
    const res = confirm('Are you sure you want to log out?');
    if (res) {
      localStorage.clear();
      this.router.navigateByUrl('/');
    }
  }
}

export const HeaderMenuItem = [
  {
    icon: 'fas fa-user',
    title: 'Profile',
    routerLink: 'profile',
  },
  {
    icon: 'fas fa-gear',
    title: 'Settings',
    routerLink: 'settings',
  },
  {
    icon: 'fas fa-sign-out-alt',
    title: 'Logout',
  },
];

class User {
  username: string;
  password: string;

  constructor() {
    this.username = '';
    this.password = '';
  }
}
