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

import {Component, ElementRef, Input, ViewChild} from '@angular/core';
import {DomSanitizer, SafeHtml} from '@angular/platform-browser';

import {enrollmentTokenStatus, TokenStatus} from '../enrollment-status';

interface TokenAction {
    label: string;
    action: string;
    icon?: string;
    /** Inline SVG markup rendered instead of `icon`, for a glyph not in the icon font. */
    iconSvg?: string;
}

/**
 * Enrollment-token cell for list-table pages. Shows a status chip (Token / Expired /
 * —) that doubles as a dropdown of enrollment actions. The actions default to the
 * identity set (Download JWT, Show QR, Re-issue) but each page passes its own via
 * `availableActions`/`expiredActions` (edge routers, for example, drop QR/re-issue).
 * Actions are emitted via the cell context's `emitAction`, so they run through the
 * same page handlers as the row ⋯ menu.
 */
@Component({
    selector: 'lib-token-cell',
    templateUrl: './token-cell.component.html',
    styleUrls: ['./token-cell.component.scss'],
    standalone: false,
})
export class TokenCellComponent {
    @Input() row: any;
    @Input() emitAction?: (action: string, item?: any) => void;

    /** Dropdown actions per token state. Default to the identity enrollment actions;
     *  other pages (e.g. edge routers) pass their own, since Show QR code and Re-issue
     *  enrollment are identity-only concepts. */
    @Input() availableActions: TokenAction[] = [
        {label: 'Download JWT', action: 'download-enrollment', icon: 'icon-download-jwt'},
        {label: 'Show QR code', action: 'qr-code', icon: 'icon-qr'},
        {label: 'Re-issue enrollment', action: 'reissue-enrollment', icon: 'icon-refresh'},
    ];
    @Input() expiredActions: TokenAction[] = [
        {label: 'Re-issue enrollment', action: 'reissue-enrollment', icon: 'icon-refresh'},
    ];
    /** Actions offered from the "Enrolled" status chip. Only a cert-enrolled identity can
     *  have its enrollment reset/re-issued, so password (updb) and external-IdP identities
     *  show the plain badge with no menu (see `enrolledHasActions`). */
    @Input() enrolledActions: TokenAction[] = [
        {label: 'Reissue enrollment', action: 'reset-enrollment', icon: 'icon-refresh'},
    ];

    @ViewChild('trigger') trigger?: ElementRef<HTMLElement>;

    open = false;
    menuLeft = 0;
    menuTop = 0;

    private iconSvgCache = new Map<string, SafeHtml>();

    constructor(private sanitizer: DomSanitizer) {}

    /** Trust developer-authored inline SVG for an action icon, memoized so the same
     *  markup yields the same SafeHtml and the binding does not re-render each cycle. */
    safeIcon(svg?: string): SafeHtml | null {
        if (!svg) {
            return null;
        }
        let safe = this.iconSvgCache.get(svg);
        if (!safe) {
            safe = this.sanitizer.bypassSecurityTrustHtml(svg);
            this.iconSvgCache.set(svg, safe);
        }
        return safe;
    }

    get status(): TokenStatus {
        return enrollmentTokenStatus(this.row);
    }

    get statusLabel(): string {
        return this.status === 'expired' ? 'Expired' : 'Pending';
    }

    /** An identity is enrolled once it holds an authenticator (cert or password) and has
     *  no pending enrollment token left. This is the "registered" state - it reads as a
     *  calm, affirmative status rather than an action. */
    get isEnrolled(): boolean {
        return this.status === 'none'
            && !!(this.row?.authenticators?.cert?.id || this.row?.authenticators?.updb?.id);
    }

    /** Only a cert-enrolled identity can have its enrollment reset/re-issued, so the
     *  Enrolled chip opens its action menu only then. Password (updb) and external-IdP/
     *  JWT-signer identities have no cert to reset, so they show a plain Enrolled badge. */
    get enrolledHasActions(): boolean {
        return this.isEnrolled && !!this.row?.authenticators?.cert?.id && this.enrolledActions.length > 0;
    }

    get actions(): TokenAction[] {
        if (this.status === 'available') {
            return this.availableActions;
        }
        if (this.status === 'expired') {
            return this.expiredActions;
        }
        return [];
    }

    /** A dropdown only earns its caret when there is a choice to make; a lone action
     *  (e.g. edge routers only ever "Download JWT") runs straight off the chip. */
    get hasMenu(): boolean {
        return this.actions.length > 1;
    }

    onChipClick(event: MouseEvent): void {
        if (!this.hasMenu) {
            const only = this.actions[0];
            if (only) {
                this.runAction(only.action, event);
            } else {
                event.stopPropagation();
            }
            return;
        }
        this.toggleMenu(event);
    }

    toggleMenu(event: MouseEvent): void {
        event.stopPropagation();
        if (this.open) {
            this.open = false;
            return;
        }
        const rect = this.trigger?.nativeElement.getBoundingClientRect();
        if (rect) {
            this.menuLeft = rect.left;
            this.menuTop = rect.bottom + 4;
        }
        this.open = true;
    }

    closeMenu(): void {
        this.open = false;
    }

    runAction(action: string, event: MouseEvent): void {
        event.stopPropagation();
        this.open = false;
        this.emitAction?.(action, this.row);
    }
}
