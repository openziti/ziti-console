import {Component} from '@angular/core';
import {MatDialogRef} from '@angular/material/dialog';
import {SessionFormComponent} from './session-form.component';
import {FormSegment} from '../form-shell/form-segmented.component';

// Beta redesign of the session details view; logic is inherited, only the view differs.
@Component({
  selector: 'lib-session-form-v2',
  templateUrl: './session-form-v2.component.html',
  styleUrls: ['./session-form.component.scss', './session-form-v2.component.scss'],
  providers: [
    {
      provide: MatDialogRef,
      useValue: {}
    }
  ],
  standalone: false
})
export class SessionFormV2Component extends SessionFormComponent {
  readonly viewOptions: FormSegment[] = [
    {value: 'simple', label: 'Form'},
    {value: 'raw', label: 'JSON'},
  ];
}
