import { PhDialogTypeEnum } from 'ngx-ph-jp-ui-components';

export interface PhDialogData {
  title: string;
  message: string;
  confirmText: string;
  cancelText?: string;
  type?: PhDialogTypeEnum;
  isAlert?: boolean;
}
