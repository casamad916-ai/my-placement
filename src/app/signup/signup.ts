import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-signup',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  studentId = '';
  email = '';
  password = '';

  pwdVisible = false;

  idError = false;
  emailError = false;
  pwdError = false;

  message = '';
  isSuccess = false;
  loading = false;

  strengthWidth = '0%';
  strengthColor = '#f87171';
  strengthText = '';
  showStrength = false;

  togglePassword(): void {
    this.pwdVisible = !this.pwdVisible;
  }

  updatePasswordStrength(): void {
    const v = this.password;

    if (!v) {
      this.showStrength = false;
      return;
    }

    this.showStrength = true;

    let score = 0;

    if (v.length >= 6) score++;
    if (v.length >= 10) score++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;

    const levels = [
      { width: '20%', color: '#f87171', text: 'Very weak' },
      { width: '40%', color: '#fb923c', text: 'Weak' },
      { width: '60%', color: '#facc15', text: 'Fair' },
      { width: '80%', color: '#86efac', text: 'Strong' },
      { width: '100%', color: '#4ade80', text: 'Very strong' }
    ];

    const level = levels[Math.min(score, 4)];

    this.strengthWidth = level.width;
    this.strengthColor = level.color;
    this.strengthText = level.text;
  }

  login(): void {

    const idOk = /^[A-Za-z0-9]{4,15}$/.test(this.studentId);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email);
    const pwdOk = this.password.length >= 6;

    this.idError = !idOk;
    this.emailError = !emailOk;
    this.pwdError = !pwdOk;

    if (!idOk || !emailOk || !pwdOk) {
      return;
    }

    this.loading = true;
    this.message = '';

    setTimeout(() => {
      this.loading = false;
      this.isSuccess = true;
      this.message = `✓ Login successful! Welcome, ${this.studentId}`;
    }, 1400);
  }

}
