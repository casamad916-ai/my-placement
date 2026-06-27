import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';

import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor (private rout:Router){
    this.isStudent()
  }
   module="";
   isStudent(){
    this.module="student";
   }
   isCompany(){
    this.module="company";
   }
  menuOpen = false;
  login(){
  this.rout.navigate(['login']);
  }
  signup(){
    this.rout.navigate(['signup']);
  }
}
