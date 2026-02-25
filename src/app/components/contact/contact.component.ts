import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  submitted = false;

  form = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  contactInfo = [
    { icon: '📧', label: 'Email', value: 'info@s2pedutech.com' },
    { icon: '📞', label: 'Phone', value: '+91 98765 43210' },
    { icon: '📍', label: 'Location', value: 'Pune, Maharashtra, India' },
    { icon: '🕐', label: 'Working Hours', value: 'Mon–Sat: 9 AM – 7 PM' }
  ];

  onSubmit() {
    this.submitted = true;
    this.form = { name: '', email: '', subject: '', message: '' };
    setTimeout(() => this.submitted = false, 5000);
  }
}
