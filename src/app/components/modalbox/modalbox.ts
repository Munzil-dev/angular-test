import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button'
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog'

export interface DialogData {
  modalboxId: string,
  login: string,
  password: string,
  email?: string,
}

@Component({
  selector: 'app-modalbox',
  imports: [
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './modalbox.html',
  styleUrl: './modalbox.scss',
})
export class Modalbox {

  sendData(){
    return ['admin','223213','qq@gmail.com']//[this.data.modalboxId, this.data.login, this.data.password, this.data.email]
  }

  readonly data = inject<DialogData>(MAT_DIALOG_DATA)
}
