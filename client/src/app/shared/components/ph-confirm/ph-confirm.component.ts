import {
  Component,
  Inject,
  input,
  OnInit,
  ChangeDetectionStrategy,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PhDialogData } from '../../../core/dto/shared/ph-dialog-data';
import { PhDialogTypeEnum } from 'ngx-ph-jp-ui-components';

@Component({
  selector: 'ph-confirm',
  templateUrl: './ph-confirm.component.html',
  styleUrls: ['./ph-confirm.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class PhConfirmComponent implements OnInit {
  popupType?: string;

  constructor(
    public dialogRef: MatDialogRef<PhConfirmComponent>,
    @Inject(MAT_DIALOG_DATA) public data: PhDialogData,
  ) {
    if (data.type === PhDialogTypeEnum.Warning) {
      this.popupType = 'ph-warning';
    } else if (data.type === PhDialogTypeEnum.Danger) {
      this.popupType = 'ph-danger';
    } else if (data.type === PhDialogTypeEnum.Passive) {
      this.popupType = 'ph-passive';
    } else if (data.type === null) {
      this.popupType = 'popup-inner-container';
    }
  }

  ngOnInit() {}

  onConfirm() {
    this.dialogRef.close(true);
  }

  onCancel() {
    this.dialogRef.close(false);
  }
}
