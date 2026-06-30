import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CertificateService } from '../../core/services/certificate.service';
import { ICertificate } from '../../core/models/icertificate';

@Component({
  selector: 'app-edit-certificate',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-certificate.html',
  styleUrl: './edit-certificate.css'
})
export class EditCertificate implements OnInit {

  id: string = '';

  certificateForm = new FormGroup({

    title: new FormControl('', Validators.required),

    organization: new FormControl('', Validators.required),

    issueDate: new FormControl('', Validators.required),

    image: new FormControl('', Validators.required)

  });

  constructor(
    private _certificateService: CertificateService,
    private _activatedRoute: ActivatedRoute,
    private _router: Router
  ) { }

  ngOnInit(): void {

    this.id = this._activatedRoute.snapshot.params['id'];

    this.getCertificateById();

  }

  getCertificateById() {

    this._certificateService.getCertificateById(this.id).subscribe({

      next: (res) => {

        this.certificateForm.patchValue({

          title: res.title,

          organization: res.organization,

          issueDate: res.issueDate,

          image: res.image

        });

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  updateCertificate() {

    if (this.certificateForm.valid) {

      this._certificateService.updateCertificate(this.id, this.certificateForm.value as ICertificate).subscribe({

        next: () => {

          this._router.navigate(['/dashboard/certificates']);

        },

        error: (err) => {

          console.log(err);

        }

      });

    }

  }

}
