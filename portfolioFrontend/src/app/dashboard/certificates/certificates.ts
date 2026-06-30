import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CertificateService } from '../../core/services/certificate.service';
import { ICertificate } from '../../core/models/icertificate';

@Component({
  selector: 'app-certificates',
  imports: [CommonModule, RouterLink],
  templateUrl: './certificates.html',
  styleUrl: './certificates.css'
})
export class Certificates implements OnInit {

  certificates: ICertificate[] = [];

  constructor(
    private _certificateService: CertificateService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.getCertificates();
  }

  getCertificates() {

    this._certificateService.getCertificates().subscribe({

      next: (res) => {

        this.certificates = res;

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  deleteCertificate(id: string): void {

    this._certificateService.deleteCertificate(id).subscribe({

      next: () => {

        this.getCertificates();

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  editCertificate(id: string): void {

    this._router.navigate(['/dashboard/edit-certificate', id]);

  }

}