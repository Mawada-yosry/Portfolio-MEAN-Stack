import { Component, OnInit } from '@angular/core';
import { ICertificate } from '../../core/models/icertificate';
import { CertificateService } from '../../core/services/certificate.service';

@Component({
  selector: 'app-certificates',
  imports: [],
  templateUrl: './certificates.html',
  styleUrl: './certificates.css'
})
export class Certificates implements OnInit {

  certificates: ICertificate[] = [];

  constructor(private _certificateService: CertificateService) { }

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

}