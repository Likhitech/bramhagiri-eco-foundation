import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Reveal } from '../reveal';

const emailsMatch = (g: AbstractControl) =>
  g.get('email')?.value === g.get('email2')?.value ? null : { mismatch: true };

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private fb = inject(FormBuilder);
  sent = false;

  form = this.fb.nonNullable.group(
    {
      first: ['', Validators.required],
      last: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      email2: ['', Validators.required],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
    },
    { validators: emailsMatch }
  );

  invalid(name: string) {
    const c = this.form.get(name);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log(this.form.value); // connect to a backend / EmailJS later
    this.sent = true;
    this.form.reset();
    setTimeout(() => (this.sent = false), 5000);
  }
}