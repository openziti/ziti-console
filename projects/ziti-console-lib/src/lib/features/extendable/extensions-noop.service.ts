/*
    Copyright NetFoundry Inc.

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

    https://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
*/

import { Injectable, InjectionToken, ViewContainerRef, EventEmitter } from '@angular/core';
import {BehaviorSubject, Subject} from "rxjs";
import type {ListColumn} from "../list-table/list-column";

export const SHAREDZ_EXTENSION = new InjectionToken<any>('SHAREDZ_EXTENSION');

export type ExtensionEventType =
  | 'formDataUpdated'
  | 'attributesChanged'
  | 'service-attributes-changed'
  | 'identity-attributes-changed'
  | 'policy-type-changed'
  | 'policy-semantic-changed'
  | 'tableDataUpdated'
  | string;

export interface ExtensionEvent<TData = any, TResult = any> {
  type: ExtensionEventType;
  data?: TData;
}

export interface ExtensionService {
  formDataChanged: BehaviorSubject<any>;
  closed: EventEmitter<any>;
  closeAfterSave: boolean;
  moreActions?: any[];
  listActions?: any[];
  consoleActionTriggered?: EventEmitter<any>;
  disabledComponents?: any[];
  showApiCalls?: boolean;
  // true where the identity form can edit the permissions[] list (ZAC); undefined elsewhere
  showPermissions?: boolean;
  useDeleteSplitButton?: boolean;
  emitEvent?<TData, TResult>(event: ExtensionEvent<TData, TResult>): Promise<TResult | undefined>;
  extendOnInit(): void;
  extendAfterViewInits(extentionPoints: any): void;
  updateFormData(data: any): void;
  validateData(): Promise<any>;
  formDataSaved(data: any): Promise<any>;
  processTableColumns(tableColumns: any): any[];
  /** Typed hook for the new list-table columns (vs the ColDef processTableColumns above). */
  processListTableColumns?(tableColumns: ListColumn[]): ListColumn[];
}

@Injectable({
  providedIn: 'root'
})
export class ExtensionsNoopService implements ExtensionService {

  formDataChanged = new BehaviorSubject<any>({isEmpty: true});
  closed: EventEmitter<any> = new EventEmitter<any>();
  consoleActionTriggered: EventEmitter<any> = new EventEmitter<any>();
  closeAfterSave = true;
  moreActions = [];
  disabledComponents = [];
  showPermissions = true;

  constructor() { }

  async emitEvent<TData, TResult>(event: ExtensionEvent<TData, TResult>): Promise<TResult | undefined> {
    return undefined;
  }

  extendOnInit(): void {
  }

  extendAfterViewInits(extentionPoints: any): void {
  }

  updateFormData(data: any): void {
  }

  formDataSaved(data: any): Promise<any> {
    return Promise.resolve(data);
  }

  validateData(): Promise<any> {
    return Promise.resolve(true);
  }

  processTableColumns(tableColumns: any): any[] {
    return tableColumns;
  }

  processListTableColumns(tableColumns: ListColumn[]): ListColumn[] {
    return tableColumns;
  }

}
