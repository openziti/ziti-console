import {Component} from '@angular/core';
import {MatDialogRef} from '@angular/material/dialog';
import {APISessionFormComponent} from './api-session-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';

// Beta redesign of the API session details view; logic is inherited, only the view differs.
@Component({
  selector: 'lib-api-session-form-v2',
  templateUrl: './api-session-form-v2.component.html',
  styleUrls: ['./api-session-form.component.scss', './api-session-form-v2.component.scss'],
  providers: [
    {
      provide: MatDialogRef,
      useValue: {}
    }
  ],
  standalone: false
})
export class APISessionFormV2Component extends APISessionFormComponent {
  readonly viewOptions: FormSegment[] = [
    {value: 'simple', label: 'Form'},
    {value: 'raw', label: 'JSON'},
  ];
}
