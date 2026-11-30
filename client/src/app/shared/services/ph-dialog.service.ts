import { Injectable } from '@angular/core';
import { PhConfirmComponent } from '../components/ph-confirm/ph-confirm.component';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { PhDialogData } from '../../core/dto/shared/ph-dialog-data';
import { PhDialogTypeEnum } from 'ngx-ph-jp-ui-components';

@Injectable({
  providedIn: 'root',
})
export class PhDialogService {
  constructor(private dialog: MatDialog) {}

  // Method overloads
  async confirmDialog(
    title: string,
    message: string,
    type: PhDialogTypeEnum,
  ): Promise<boolean>;
  async confirmDialog(data: PhDialogData): Promise<boolean>;

  async confirmDialog(
    dataOrTitle: string | PhDialogData,
    message?: string,
    type?: PhDialogTypeEnum,
  ): Promise<boolean> {
    let dialogData: PhDialogData;

    if (typeof dataOrTitle === 'string') {
      dialogData = {
        title: dataOrTitle,
        message: message || '',
        confirmText: 'Confirm',
        cancelText: 'Cancel',
        type: type,
      };
    } else {
      dialogData = dataOrTitle;
    }

    const dialogRef = this.dialog.open(PhConfirmComponent, {
      data: dialogData,
      width: '500px',
      height: 'auto',
      disableClose: true,
    });

    return await firstValueFrom(dialogRef.afterClosed());
  }

  async alertDialog(
    title: string,
    message: string,
    type: PhDialogTypeEnum,
  ): Promise<void> {
    let dialogData: PhDialogData = {
      title,
      message,
      confirmText: 'OK',
      isAlert: true,
      type,
    };

    const dialogRef = this.dialog.open(PhConfirmComponent, {
      data: dialogData,
      width: '500px',
      height: 'auto',
      disableClose: true,
    });

    await firstValueFrom(dialogRef.afterClosed());
  }
}
