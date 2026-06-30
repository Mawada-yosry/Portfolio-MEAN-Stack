import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CertificateService } from '../../core/services/certificate.service';
import { ICertificate } from '../../core/models/icertificate';

@Component({
  selector: 'app-add-certificate',
  imports: [ReactiveFormsModule],
  templateUrl: './add-certificate.html',
  styleUrl: './add-certificate.css',
})
export class AddCertificate {

  constructor(
    private _certificateService: CertificateService,
    private _router: Router
  ) {}

  certificateForm = new FormGroup({

    title: new FormControl('', Validators.required),

    organization: new FormControl('', Validators.required),

    issueDate: new FormControl('', Validators.required),

    image: new FormControl('', Validators.required)

  });

  addCertificate() {

    if (this.certificateForm.valid) {

      this._certificateService.addCertificate(this.certificateForm.value as ICertificate).subscribe({

        next: (res) => {
          this._router.navigate(['/dashboard/certificates']);
        },
        error: (err) => {
          console.log(err);
          alert('Error adding item. Check console.');
        }

      });

    } else {
      alert('Please fill all required fields!');
    }

  }

}
