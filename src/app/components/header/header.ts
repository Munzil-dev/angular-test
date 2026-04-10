import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Modalbox } from '../modalbox/modalbox';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [UpperCasePipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  readonly dialog = inject(MatDialog)

  openModalBox(id: string) {
    const dialogRef = this.dialog.open(Modalbox, {
      width: '500px',
      panelClass: 'fullstack-developer',
      data: { modalboxId: id }

    })

    dialogRef.afterClosed().subscribe(result => {
      console.log('result:', result)
    })

  }
}
