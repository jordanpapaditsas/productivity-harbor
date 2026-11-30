import {
  Component,
  inject,
  OnInit,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { SocialMediaService } from './social-media.service';
import { Guid } from 'guid-typescript';
import {
  PhContainerComponent,
  PhToolbarComponent,
} from 'ngx-ph-jp-ui-components';
import { PhDataGridComponent } from '../../../shared/components/ph-data-grid/ph-data-grid.component';
import { Column } from '../../../core/dto/shared/column';
import { SocialMediaDto } from '../../../core/dto/shared/social-media.dto';

@Component({
  selector: 'app-social-media',
  templateUrl: './social-media.component.html',
  styleUrls: ['./social-media.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [PhContainerComponent, PhDataGridComponent, PhToolbarComponent],
})
export class SocialMediaComponent implements OnInit {
  dataSource: any;
  columns = signal<Column[]>([]);
  title = signal<string>('Social Media');
  socialMediaService = inject(SocialMediaService);
  socialMedia: SocialMediaDto = {
    id: Guid.createEmpty(),
    name: '',
  };

  ngOnInit() {
    this.getDataSource();
    this.initializeColumns();
  }

  getDataSource() {
    this.socialMediaService
      .getAllSocialMedia()
      .subscribe((response: SocialMediaDto[]) => {
        this.dataSource = response;
      });
  }

  initializeColumns() {
    this.columns().push(
      {
        dataField: 'id',
        dataType: 'string',
        label: 'Id',
        visible: true,
        allowEditing: false,
      },
      {
        dataField: 'name',
        dataType: 'string',
        label: 'Name',
        visible: true,
        allowEditing: true,
      },
      {
        dataField: 'icon',
        dataType: 'string',
        label: 'Icon',
        visible: true,
        allowEditing: true,
      },
    );
  }

  onInsertRow(socialMedia: SocialMediaDto) {
    this.socialMedia = {
      id: Guid.createEmpty(),
      name: '',
    };
  }
  onEditRow(socialMedia: SocialMediaDto) {}
  onSaveRow(socialMedia: SocialMediaDto) {
    if (!socialMedia.id) {
      this.socialMediaService
        .createSocialMedia(socialMedia)
        .subscribe((response: SocialMediaDto) => {
          this.socialMedia = response;

          this.getDataSource();
        });
    } else if (socialMedia.id) {
      this.socialMediaService
        .updateSocialMedia(socialMedia)
        .subscribe((response: SocialMediaDto) => {
          this.socialMedia = response;

          this.getDataSource();
        });
    }
  }
  onDeleteRow(socialMedia: SocialMediaDto) {
    if (socialMedia.id) {
      this.socialMediaService
        .deleteSocialMediaById(socialMedia.id)
        .subscribe((response) => {
          this.getDataSource();
        });
    }
  }
}
