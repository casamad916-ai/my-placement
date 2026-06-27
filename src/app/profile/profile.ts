import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [CommonModule,FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
   currentPage = 0;

  steps = [1, 2, 3, 4];

  avatarImage: string | null = null;
  avatarInitials = 'JD';

  skillInput = '';

  countries = ['India', 'USA', 'UK', 'Canada'];

  industries = [
    'IT',
    'Banking',
    'Healthcare',
    'Education',
    'Manufacturing'
  ];

  experienceOptions = [
    '0-1 Years',
    '1-3 Years',
    '3-5 Years',
    '5-10 Years',
    '10+ Years'
  ];

  degreeOptions = [
    'BCA',
    'BSc',
    'BTech',
    'MCA',
    'MTech',
    'MBA'
  ];

  languages = [
    'English',
    'Hindi',
    'Malayalam',
    'Tamil'
  ];

  proficiencyOptions = [
    'Beginner',
    'Intermediate',
    'Advanced',
    'Native'
  ];

  workModes = [
    {
      value: 'remote',
      label: 'Remote',
      icon: '🏠'
    },
    {
      value: 'hybrid',
      label: 'Hybrid',
      icon: '💻'
    },
    {
      value: 'onsite',
      label: 'On Site',
      icon: '🏢'
    }
  ];

  employmentTypes = [
    {
      value: 'fulltime',
      label: 'Full Time',
      icon: '🧑‍💼'
    },
    {
      value: 'parttime',
      label: 'Part Time',
      icon: '⌚'
    },
    {
      value: 'contract',
      label: 'Contract',
      icon: '📄'
    }
  ];

  form = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    country: 'India',

    jobTitle: '',
    employer: '',
    industry: '',
    experience: '',
    summary: '',

    skills: [] as string[],

    educations: [
      {
        degree: '',
        fieldOfStudy: '',
        university: '',
        college: '',
        yearOfPassing: '',
        cgpa: ''
      }
    ],

    languages: [
      {
        language: 'English',
        proficiency: 'Beginner'
      }
    ],

    workMode: '',
    employmentType: ''
  };

  get progressPercent(): number {
    return ((this.currentPage + 1) / this.steps.length) * 100;
  }

  nextPage() {
    if (this.currentPage < this.steps.length - 1) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
    }
  }

  goToPage(index: number) {
    this.currentPage = index;
  }

  addEducation() {
    this.form.educations.push({
      degree: '',
      fieldOfStudy: '',
      university: '',
      college: '',
      yearOfPassing: '',
      cgpa: ''
    });
  }

  removeEducation(index: number) {
    this.form.educations.splice(index, 1);
  }

  addLanguage() {
    this.form.languages.push({
      language: 'English',
      proficiency: 'Beginner'
    });
  }

  removeLanguage(index: number) {
    this.form.languages.splice(index, 1);
  }

  addSkill() {
    const skill = this.skillInput.trim();

    if (skill && !this.form.skills.includes(skill)) {
      this.form.skills.push(skill);
      this.skillInput = '';
    }
  }

  removeSkill(index: number) {
    this.form.skills.splice(index, 1);
  }

  onSummaryChange() {
    if (this.form.summary.length > 400) {
      this.form.summary =
        this.form.summary.substring(0, 400);
    }
  }

  updateAvatar() {
    const first = this.form.firstName
      ? this.form.firstName.charAt(0)
      : '';

    const last = this.form.lastName
      ? this.form.lastName.charAt(0)
      : '';

    this.avatarInitials =
      (first + last).toUpperCase() || 'JD';
  }

  handlePhoto(event: any) {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      this.avatarImage = reader.result as string;
    };

    reader.readAsDataURL(file);
  }

  submitForm() {
    console.log('Profile Data:', this.form);

    alert('Profile saved successfully!');
  }
}
