import {Component, Inject, OnDestroy} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {ConfirmComponent} from "../confirm/confirm.component";
import {GrowlerModel} from "../messaging/growler.model";
import {GrowlerService} from "../messaging/growler.service";

@Component({
    selector: 'lib-creation-summary-dialog-v2',
    templateUrl: './creation-summary-dialog-v2.component.html',
    styleUrls: ['./creation-summary-dialog-v2.component.scss'],
    standalone: false
})
export class CreationSummaryDialogV2Component implements OnDestroy {

  isEdit = false;
  summaryData: any = [];
  // Which copy button last succeeded, so its icon shows a check briefly.
  copied: 'cli' | 'api' | null = null;
  private copiedTimer: any;

  constructor(private dialogRef: MatDialogRef<ConfirmComponent>, @Inject(MAT_DIALOG_DATA) public data: any, private growlerService: GrowlerService) {
    this.summaryData = data.summaryData;
    this.isEdit = data.isEdit === true;
  }

  ngOnDestroy(): void {
    clearTimeout(this.copiedTimer);
  }

  private flagCopied(which: 'cli' | 'api'): void {
    this.copied = which;
    clearTimeout(this.copiedTimer);
    this.copiedTimer = setTimeout(() => (this.copied = null), 1600);
  }

  get hasCreationError() {
    let hasError = false;
    this.summaryData.forEach((group) => {
      group.entities.forEach((entity) => {
        if (entity.status === 'error') {
          hasError = true;
        }
      });
    });
    return hasError;
  }

  copyCliCommands() {
    let clipboardContent = '';
    this.summaryData.forEach((group) => {
      group.entities.forEach((entity) => {
        clipboardContent += (entity.cliCommand + '\r\n');
      });
    });
    navigator.clipboard.writeText(clipboardContent);
    this.flagCopied('cli');
    const growlerData = new GrowlerModel(
        'success',
        'Success',
        `Text Copied`,
        `CLI commands copied to clipboard`,
    );
    this.growlerService.show(growlerData);
  }

  copyAPIRequests() {
    let clipboardContent = '';
    this.summaryData.forEach((group) => {
      group.entities.forEach((entity) => {
        clipboardContent += (entity.apiRequest + '\r\n');
      });
    });
    navigator.clipboard.writeText(clipboardContent);
    this.flagCopied('api');
    const growlerData = new GrowlerModel(
        'success',
        'Success',
        `Text Copied`,
        `API requests copied to clipboard`,
    );
    this.growlerService.show(growlerData);
  }

  doRetry(entityData) {
    entityData.loading = 'loading';
    entityData.retry(this.summaryData);
  }

  close() {
    this.dialogRef.close('cancel');
  }

  done() {
    this.dialogRef.close('done');
  }

  confirm() {
    this.dialogRef.close('new');
  }
}
