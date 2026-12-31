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

import { InjectionToken, Injector, NgModule, inject, provideAppInitializer } from '@angular/core';
import {SafePipe} from "./safe.pipe";
import { HttpClient, provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {ZacRoutingModule} from "./zac-routing.module";
import {ExtendableComponent} from "./features/extendable/extendable.component";
import {ExtensionsNoopService, SHAREDZ_EXTENSION} from "./features/extendable/extensions-noop.service";
import {StringInputComponent} from './features/dynamic-widgets/string/string-input.component';
import {NumberInputComponent} from './features/dynamic-widgets/number/number-input.component';
import {BooleanToggleInputComponent} from './features/dynamic-widgets/boolean/boolean-toggle-input.component';
import {ObjectComponent} from './features/dynamic-widgets/object/object.component';
import {SelectorInputComponent} from './features/dynamic-widgets/selector/selector-input.component';
import {CheckboxListInputComponent} from './features/dynamic-widgets/checkbox-list/checkbox-list-input.component';
import {TextListInputComponent} from "./features/dynamic-widgets/text-list/text-list-input.component";
import { ChipsInputComponent } from './features/chips-input/chips-input.component';
import {QRCodeComponent} from 'angularx-qrcode';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { OverlayModule } from '@angular/cdk/overlay';
import { DragDropModule } from '@angular/cdk/drag-drop';
import {
    ProtocolAddressPortInputComponent
} from './features/dynamic-widgets/protocol-address-port/protocol-address-port-input.component';
import {SideNavbarComponent} from './features/sidebars/side-navbar/side-navbar.component';
import {PasswordInputComponent} from './features/dynamic-widgets/password/password-input.component';
import {ConfigurationsPageComponent} from './pages/configurations/configurations-page.component';
import { ConfigurationsListPageComponent } from './pages/configurations/configurations-list-page.component';
import {ListPageHeaderComponent} from './features/list-page-features/list-page-header/list-page-header.component';
import {ListTableHeaderComponent} from './features/list-page-features/list-table-header/list-table-header.component';
import {MatDialogModule} from "@angular/material/dialog";
import {MatRadioModule} from '@angular/material/radio';
import {TerminatorFormComponent} from "./features/projectable-forms/terminator/terminator-form.component";
import {ListPageFormComponent} from './features/list-page-features/list-page-form/list-page-form.component';
import {DataTableComponent} from "./features/data-table/data-table.component";
import {TableCellSelectComponent} from "./features/data-table/cells/table-cell-select/table-cell-select.component";
import {TableColumnSelectComponent} from "./features/data-table/column-headers/table-column-select/table-column-select.component";
import {TableCellMenuComponent} from "./features/data-table/cells/table-cell-menu/table-cell-menu.component";
import {TableColumnMenuComponent} from "./features/data-table/column-headers/table-column-menu/table-column-menu.component";
import {TableColumnDefaultComponent} from "./features/data-table/column-headers/table-column-default/table-column-default.component";
import {TableColumnFilterComponent} from "./features/data-table/column-headers/table-column-filter/table-column-filter.component";
import {HiddenColumnsBarComponent} from "./features/data-table/table-hidden-columns-bar/hidden-columns-bar.component";
import {FilterBarComponent} from "./features/data-table/table-filter-bar/filter-bar.component";
// The standalone list-table and its cells live in the `table-core` secondary entry point. They
// are imported here (not declared) so components still declared in this module can use them.
import {
    ListTableComponent,
    ListMenuComponent,
    ListTableAutoRefreshComponent,
    SelectCellComponent,
    ListHeaderCellComponent,
    ListFilterCellComponent,
    NoItemsComponent,
    ClickOutsideDirective,
} from "@openziti/ziti-console-lib/table-core";
import {NameCellComponent} from "./features/list-table/name-cell/name-cell.component";
import {OsInfoTooltipComponent} from "./features/list-table/os-info-tooltip/os-info-tooltip.component";
import {SdkInfoTooltipComponent} from "./features/list-table/sdk-info-tooltip/sdk-info-tooltip.component";
import {BooleanCellComponent} from "./features/list-table/boolean-cell/boolean-cell.component";
import {TokenCellComponent} from "./features/list-table/token-cell/token-cell.component";
import {AttributeCellComponent} from "./features/list-table/attribute-cell/attribute-cell.component";
import {AgGridModule} from "ag-grid-angular";
import {IdentitiesPageComponent} from "./pages/identities/identities-page.component";
import {IdentitiesListPageComponent} from "./pages/identities/identities-list-page.component";
import {EdgeRoutersPageComponent} from "./pages/edge-routers/edge-routers-page.component";
import {EdgeRoutersListPageComponent} from "./pages/edge-routers/edge-routers-list-page.component";
import {TransitRoutersPageComponent} from "./pages/transit-routers/transit-routers-page.component";
import { TransitRoutersListPageComponent } from './pages/transit-routers/transit-routers-list-page.component';
import {ServicesPageComponent} from "./pages/services/services-page.component";
import {ServicesListPageComponent} from "./pages/services/services-list-page.component";
import {ZITI_NAVIGATOR} from "./ziti-console.constants";
import { GrowlerComponent } from './features/messaging/growler.component';
import { ConfirmComponent } from './features/confirm/confirm.component';
import {onAppInit} from "./app.initializer";
import { LottieComponent } from "ngx-lottie";
import { SideModalComponent } from './features/side-modal/side-modal.component';
import { IdentityFormComponent } from "./features/projectable-forms/identity/identity-form.component";
import { IdentityFormV2Component } from "./features/projectable-forms/identity/identity-form-v2.component";
import { FormSectionComponent } from "./features/projectable-forms/form-shell/form-section.component";
import { FormRowComponent } from "./features/projectable-forms/form-shell/form-row.component";
import { FormPageHeaderComponent } from "./features/projectable-forms/form-shell/form-page-header.component";
import { FormSummaryComponent } from "./features/projectable-forms/form-shell/form-summary.component";
import { ServicePolicyFormV2Component } from "./features/projectable-forms/service-policy/service-policy-form-v2.component";
import { FormSegmentedComponent } from "./features/projectable-forms/form-shell/form-segmented.component";
import { FormPickerComponent } from "./features/projectable-forms/form-shell/form-picker.component";
import { IdentityPermissionsModalComponent } from "./features/projectable-forms/identity/identity-permissions-modal.component";
import { TokenComboComponent } from "./features/token-combo/token-combo.component";
import { FormAssociatedGroupComponent } from "./features/projectable-forms/form-shell/form-associated-group.component";
import { FormTabsComponent } from "./features/projectable-forms/form-shell/form-tabs.component";
import { FormFieldInputDefaultsDirective } from "./features/projectable-forms/form-shell/form-field-input-defaults.directive";
import { FormHeaderComponent } from './features/projectable-forms/form-header/form-header.component';
import { FormFieldContainerComponent } from './features/projectable-forms/form-field-container/form-field-container.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PreviewListComponent } from './features/preview-list/preview-list.component';
import {LoadingIndicatorComponent} from "./features/loading-indicator/loading-indicator.component";
import { FormFieldToggleComponent } from './features/projectable-forms/form-field-toggle/form-field-toggle.component';
import { JsonViewComponent } from './features/json-view/json-view.component';
import { TagSelectorComponent } from './features/tag-selector/tag-selector.component';
import { QrCodeComponent } from './features/qr-code/qr-code.component';
import { QrCodeV2Component } from './features/qr-code/qr-code-v2.component';
import { TableCellTokenComponent } from './features/data-table/cells/table-cell-token/table-cell-token.component';
import {GrowlerModule} from "./features/messaging/growler.module";
import {OSTooltipComponent} from './features/data-table/tooltips/os-tooltip.component'
import {SDKTooltipComponent} from "./features/data-table/tooltips/sdk-tooltip.component";
import { OverridesComponent } from './features/overrides/overrides.component';
import { ResetEnrollmentComponent } from './features/reset-enrollment/reset-enrollment.component';
import {IdentityServicePathComponent} from "./features/visualizer/identity-service-path/identity-service-path.component";
import {NetworkVisualizerComponent} from "./features/visualizer/network-visualizer/network-visualizer.component";
import { CustomTagsComponent } from './features/custom-tags/custom-tags.component';
import {EdgeRouterFormComponent} from "./features/projectable-forms/edge-router/edge-router-form.component";
import {TransitRouterFormComponent} from "./features/projectable-forms/transit-router/transit-router-form.component";

import {ServiceFormComponent} from "./features/projectable-forms/service/service-form.component";
import { EdgeRouterFormV2Component } from "./features/projectable-forms/edge-router/edge-router-form-v2.component";
import { TransitRouterFormV2Component } from "./features/projectable-forms/transit-router/transit-router-form-v2.component";
import { TerminatorFormV2Component } from "./features/projectable-forms/terminator/terminator-form-v2.component";
import { EdgeRouterPolicyFormV2Component } from "./features/projectable-forms/edge-router-policy/edge-router-policy-form-v2.component";
import { ServiceEdgeRouterPolicyFormV2Component } from "./features/projectable-forms/service-edge-router-policy/service-edge-router-policy-form-v2.component";
import { ConfigurationFormV2Component } from "./features/projectable-forms/configuration/configuration-form-v2.component";
import { ConfigTypeFormV2Component } from "./features/projectable-forms/config-type/config-type-form-v2.component";
import { JwtSignerFormV2Component } from "./features/projectable-forms/jwt-signer/jwt-signer-form-v2.component";
import { CertificateAuthorityFormV2Component } from "./features/projectable-forms/certificate-authority/certificate-authority-form-v2.component";
import { SessionFormV2Component } from "./features/projectable-forms/session/session-form-v2.component";
import { APISessionFormV2Component } from "./features/projectable-forms/api-session/api-session-form-v2.component";
import { AuthPolicyFormV2Component } from "./features/projectable-forms/auth-policy/auth-policy-form-v2.component";
import { PostureCheckFormV2Component } from "./features/projectable-forms/posture-check/posture-check-form-v2.component";
import {ServiceFormV2Component} from "./features/projectable-forms/service/service-form-v2.component";
import { PortRangesComponent } from './features/dynamic-widgets/port-ranges/port-ranges.component';
import { ForwardingConfigComponent } from './features/dynamic-widgets/forwarding-config/forwarding-config.component';
import { CardListComponent } from './features/card-list/card-list.component';
import { CardListV2Component } from './features/card-list/card-list-v2.component';
import { SimpleServiceComponent } from './features/projectable-forms/service/simple-service/simple-service.component';
import { SimpleServiceV2Component } from './features/projectable-forms/service/simple-service/simple-service-v2.component';
import { CardComponent } from './features/card/card.component';
import { CreationSummaryDialogComponent } from './features/creation-summary-dialog/creation-summary-dialog.component';
import { CreationSummaryDialogV2Component } from './features/creation-summary-dialog/creation-summary-dialog-v2.component';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { ConfigEditorComponent } from './features/config-editor/config-editor.component';
import { EdgeRouterPoliciesPageComponent } from './pages/edge-router-policies/edge-router-policies-page.component';
import { EdgeRouterPoliciesListPageComponent } from './pages/edge-router-policies/edge-router-policies-list-page.component';
import { ServicePoliciesPageComponent } from './pages/service-policies/service-policies-page.component';
import { ServicePoliciesListPageComponent } from './pages/service-policies/service-policies-list-page.component';
import { ServicePolicyFormComponent } from './features/projectable-forms/service-policy/service-policy-form.component';
import { EdgeRouterPolicyFormComponent } from './features/projectable-forms/edge-router-policy/edge-router-policy-form.component';
import { MultiActionButtonComponent } from './features/multi-action-button/multi-action-button.component';
import { TableCellNameComponent } from './features/data-table/cells/table-cell-name/table-cell-name.component';
import { ServiceEdgeRouterPoliciesPageComponent } from './pages/service-edge-router-policies/service-edge-router-policies-page.component';
import { ServiceEdgeRouterPoliciesListPageComponent } from './pages/service-edge-router-policies/service-edge-router-policies-list-page.component';
import { ServiceEdgeRouterPolicyFormComponent } from './features/projectable-forms/service-edge-router-policy/service-edge-router-policy-form.component';
import {TerminatorsPageComponent} from "./pages/terminators/terminators-page.component";
import { TerminatorsListPageComponent } from './pages/terminators/terminators-list-page.component';
import {ConfigurationFormComponent} from "./features/projectable-forms/configuration/configuration-form.component";
import {JwtSignersPageComponent} from "./pages/jwt-signers/jwt-signers-page.component";
import { JwtSignersListPageComponent } from './pages/jwt-signers/jwt-signers-list-page.component';
import {JwtSignerFormComponent} from "./features/projectable-forms/jwt-signer/jwt-signer-form.component";
import {AuthPoliciesPageComponent} from "./pages/auth-policies/auth-policies-page.component";
import { AuthPoliciesListPageComponent } from './pages/auth-policies/auth-policies-list-page.component';
import {AuthPolicyFormComponent} from "./features/projectable-forms/auth-policy/auth-policy-form.component";
import {CertificateAuthoritiesPageComponent} from "./pages/certificate-authorities/certificate-authorities-page.component";
import { CertificateAuthoritiesListPageComponent } from './pages/certificate-authorities/certificate-authorities-list-page.component';
import {PreviewSelectionsComponent} from "./features/preview-selections/preview-selections.component";
import {CertificateAuthorityFormComponent} from "./features/projectable-forms/certificate-authority/certificate-authority-form.component";
import {
    VerifyCertificateComponent
} from "./features/projectable-forms/certificate-authority/verify-certificate/verify-certificate.component";
import {LoginDialogComponent} from "./features/login/login-dialog.component";
import {ConfigTypesPageComponent} from "./pages/config-types/config-types-page.component";
import { ConfigTypesListPageComponent } from './pages/config-types/config-types-list-page.component';
import {ConfigTypeFormComponent} from "./features/projectable-forms/config-type/config-type-form.component";
import {PostureChecksPageComponent} from "./pages/posture-checks/posture-checks-page.component";
import { PostureChecksListPageComponent } from './pages/posture-checks/posture-checks-list-page.component';
import {PostureCheckFormComponent} from "./features/projectable-forms/posture-check/posture-check-form.component";
import {SessionsPageComponent} from "./pages/sessions/sessions-page.component";
import { SessionsListPageComponent } from './pages/sessions/sessions-list-page.component';
import {SessionFormComponent} from "./features/projectable-forms/session/session-form.component";
import {APISessionsPageComponent} from "./pages/api-sessions/api-sessions-page.component";
import { APISessionsListPageComponent } from './pages/api-sessions/api-sessions-list-page.component';
import {APISessionFormComponent} from "./features/projectable-forms/api-session/api-session-form.component";
import {CallbackComponent} from "./pages/callback/callback.component";
import {ProgressMeterComponent} from "./features/progress-meter/progress-meter.component";
import {ProgressWizardComponent} from "./features/progress-wizard/progress-wizard.component";
import { SettingsComponent } from './pages/settings/settings.component';
import { ConfigBuilderModule } from './pages/config-builder/config-builder.module';
import { ProfileComponent } from './pages/profile/profile.component';
import { GeolocateComponent } from './pages/geolocate/geolocate.component';
import { MapLegendComponent } from './pages/geolocate/components/map-legend/map-legend.component';
import { EntityCountLegendComponent } from './pages/geolocate/components/entity-count-legend/entity-count-legend.component';
import { CircuitHopsTableComponent } from './pages/geolocate/components/circuit-hops-table/circuit-hops-table.component';
import { RouterPathTableComponent } from './pages/geolocate/components/router-path-table/router-path-table.component';
import { GeolocateFilterBarComponent } from './pages/geolocate/components/filter-bar/filter-bar.component';
import { SidePanelContainerComponent } from './pages/geolocate/components/side-panel-container/side-panel-container.component';
import { MarkerPanelComponent } from './pages/geolocate/components/marker-panel/marker-panel.component';
import { LinkPanelComponent } from './pages/geolocate/components/link-panel/link-panel.component';
import { CircuitPanelComponent } from './pages/geolocate/components/circuit-panel/circuit-panel.component';
import { EntityListPanelComponent } from './pages/geolocate/components/entity-list-panel/entity-list-panel.component';
import { UnlocatedPanelComponent } from './pages/geolocate/components/unlocated-panel/unlocated-panel.component';
import { ServicesWithCircuitsPanelComponent } from './pages/geolocate/components/services-with-circuits-panel/services-with-circuits-panel.component';
import { HaStatusIndicatorComponent } from './pages/geolocate/components/ha-status-indicator/ha-status-indicator.component';
import { AttributesComponent } from './pages/attributes/attributes.component';
import {SideNavigatorComponent} from "./features/side-navigator/side-navigator.component";
import {HeaderBarComponent} from "./features/header-bar/header-bar.component";
import {QuickAddComponent} from "./features/quick-add/quick-add.component";
import { DateRangeQuickHeaderComponent } from './features/date-range-quick-header/date-range-quick-header.component';
import { DateTimePickerComponent } from './features/date-time-picker/date-time-picker.component';
import { FilterSelectComponent } from './features/filter-select/filter-select.component';
import {
    FilterSelectOptionTemplateDirective,
    FilterSelectTriggerTemplateDirective
} from './features/filter-select/filter-select-templates.directive';


@NgModule({ declarations: [
        SafePipe,
        ExtendableComponent,
        StringInputComponent,
        NumberInputComponent,
        BooleanToggleInputComponent,
        ObjectComponent,
        SelectorInputComponent,
        TextListInputComponent,
        ChipsInputComponent,
        CheckboxListInputComponent,
        ProtocolAddressPortInputComponent,
        SideNavbarComponent,
        PasswordInputComponent,
        TerminatorFormComponent,
        ConfigurationsPageComponent,
        ConfigurationsListPageComponent,
        ConfigTypesPageComponent,
        ConfigTypesListPageComponent,
        ConfigTypeFormComponent,
        ListPageHeaderComponent,
        ListTableHeaderComponent,
        FilterBarComponent,
        ListPageFormComponent,
        IdentitiesPageComponent,
        IdentitiesListPageComponent,
        EdgeRoutersPageComponent,
        EdgeRoutersListPageComponent,
        TransitRoutersPageComponent,
        TransitRoutersListPageComponent,
        DataTableComponent,
        NameCellComponent,
        OsInfoTooltipComponent,
        SdkInfoTooltipComponent,
        BooleanCellComponent,
        TokenCellComponent,
        AttributeCellComponent,
        TableCellSelectComponent,
        TableColumnSelectComponent,
        TableCellMenuComponent,
        TableColumnMenuComponent,
        TableColumnDefaultComponent,
        TableColumnFilterComponent,
        IdentityFormComponent,
        IdentityFormV2Component,
        FormSectionComponent,
        FormRowComponent,
        FormPageHeaderComponent,
        FormSummaryComponent,
        ServicePolicyFormV2Component,
        FormSegmentedComponent,
        FormPickerComponent,
        FormAssociatedGroupComponent,
        TokenComboComponent,
        IdentityPermissionsModalComponent,
        FormTabsComponent,
        FormFieldInputDefaultsDirective,
        EdgeRouterFormComponent,
        TransitRouterFormComponent,
        HiddenColumnsBarComponent,
        ConfirmComponent,
        SideModalComponent,
        FormHeaderComponent,
        FormFieldContainerComponent,
        PreviewListComponent,
        LoadingIndicatorComponent,
        FormFieldToggleComponent,
        JsonViewComponent,
        TagSelectorComponent,
        QrCodeComponent,
        QrCodeV2Component,
        TableCellTokenComponent,
        OSTooltipComponent,
        SDKTooltipComponent,
        OverridesComponent,
        ResetEnrollmentComponent,
        IdentityServicePathComponent,
        NetworkVisualizerComponent,
        CustomTagsComponent,
        ServicesPageComponent,
        ServicesListPageComponent,
        ServiceFormComponent,
        ServiceFormV2Component,
        CardListV2Component,
        EdgeRouterFormV2Component,
        TransitRouterFormV2Component,
        TerminatorFormV2Component,
        EdgeRouterPolicyFormV2Component,
        ServiceEdgeRouterPolicyFormV2Component,
        ConfigurationFormV2Component,
        ConfigTypeFormV2Component,
        JwtSignerFormV2Component,
        CertificateAuthorityFormV2Component,
        SessionFormV2Component,
        APISessionFormV2Component,
        AuthPolicyFormV2Component,
        PostureCheckFormV2Component,
        PortRangesComponent,
        ForwardingConfigComponent,
        CardListComponent,
        SimpleServiceComponent,
        SimpleServiceV2Component,
        CardComponent,
        CreationSummaryDialogComponent,
        CreationSummaryDialogV2Component,
        ConfigEditorComponent,
        ServicePoliciesPageComponent,
        ServicePoliciesListPageComponent,
        ServicePolicyFormComponent,
        EdgeRouterPoliciesPageComponent,
        EdgeRouterPoliciesListPageComponent,
        EdgeRouterPolicyFormComponent,
        MultiActionButtonComponent,
        TableCellNameComponent,
        ServiceEdgeRouterPoliciesPageComponent,
        ServiceEdgeRouterPoliciesListPageComponent,
        ServiceEdgeRouterPolicyFormComponent,
        TerminatorsPageComponent,
        TerminatorsListPageComponent,
        ConfigurationFormComponent,
        JwtSignersPageComponent,
        JwtSignersListPageComponent,
        JwtSignerFormComponent,
        AuthPoliciesPageComponent,
        AuthPoliciesListPageComponent,
        AuthPolicyFormComponent,
        PreviewSelectionsComponent,
        CertificateAuthoritiesPageComponent,
        CertificateAuthoritiesListPageComponent,
        CertificateAuthorityFormComponent,
        VerifyCertificateComponent,
        LoginDialogComponent,
        PostureChecksPageComponent,
        PostureChecksListPageComponent,
        PostureCheckFormComponent,
        SessionsPageComponent,
        SessionsListPageComponent,
        SessionFormComponent,
        APISessionsPageComponent,
        APISessionsListPageComponent,
        APISessionFormComponent,
        CallbackComponent,
        ProgressMeterComponent,
        ProgressWizardComponent,
        SettingsComponent,
        ProfileComponent,
        GeolocateComponent,
        MapLegendComponent,
        EntityCountLegendComponent,
        CircuitHopsTableComponent,
        RouterPathTableComponent,
        GeolocateFilterBarComponent,
        SidePanelContainerComponent,
        MarkerPanelComponent,
        LinkPanelComponent,
        CircuitPanelComponent,
        EntityListPanelComponent,
        UnlocatedPanelComponent,
        ServicesWithCircuitsPanelComponent,
        HaStatusIndicatorComponent,
        AttributesComponent,
        SideNavigatorComponent,
        HeaderBarComponent,
        QuickAddComponent,
        DateRangeQuickHeaderComponent,
        FilterSelectComponent,
        FilterSelectOptionTemplateDirective,
        FilterSelectTriggerTemplateDirective
    ],
    exports: [
        ExtendableComponent,
        SideNavbarComponent,
        StringInputComponent,
        SelectorInputComponent,
        PasswordInputComponent,
        NumberInputComponent,
        BooleanToggleInputComponent,
        ObjectComponent,
        TextListInputComponent,
        ChipsInputComponent,
        IdentityServicePathComponent,
        NetworkVisualizerComponent,
        CheckboxListInputComponent,
        ProtocolAddressPortInputComponent,
        ConfigurationsPageComponent,
        ConfigurationsListPageComponent,
        ConfigurationFormComponent,
        ConfigTypesPageComponent,
        ConfigTypesListPageComponent,
        ConfigTypeFormComponent,
        EdgeRouterFormComponent,
        TransitRouterFormComponent,
        IdentitiesPageComponent,
        IdentitiesListPageComponent,
        EdgeRoutersPageComponent,
        EdgeRoutersListPageComponent,
        TransitRoutersPageComponent,
        TransitRoutersListPageComponent,
        ServicesPageComponent,
        ServicesListPageComponent,
        ZacRoutingModule,
        SideModalComponent,
        IdentityFormComponent,
        IdentityFormV2Component,
        FormSectionComponent,
        FormRowComponent,
        FormPageHeaderComponent,
        FormSummaryComponent,
        ServicePolicyFormV2Component,
        FormSegmentedComponent,
        FormPickerComponent,
        FormAssociatedGroupComponent,
        TokenComboComponent,
        IdentityPermissionsModalComponent,
        FormTabsComponent,
        LoadingIndicatorComponent,
        GrowlerModule,
        FormFieldContainerComponent,
        FormFieldToggleComponent,
        ServiceFormComponent,
        ServiceFormV2Component,
        CardListV2Component,
        EdgeRouterFormV2Component,
        TransitRouterFormV2Component,
        TerminatorFormV2Component,
        EdgeRouterPolicyFormV2Component,
        ServiceEdgeRouterPolicyFormV2Component,
        ConfigurationFormV2Component,
        ConfigTypeFormV2Component,
        JwtSignerFormV2Component,
        CertificateAuthorityFormV2Component,
        SessionFormV2Component,
        APISessionFormV2Component,
        AuthPolicyFormV2Component,
        PostureCheckFormV2Component,
        ServicePoliciesPageComponent,
        ServicePoliciesListPageComponent,
        ServicePolicyFormComponent,
        EdgeRouterPoliciesPageComponent,
        EdgeRouterPoliciesListPageComponent,
        TerminatorsPageComponent,
        TerminatorsListPageComponent,
        TerminatorFormComponent,
        JwtSignersPageComponent,
        JwtSignersListPageComponent,
        JwtSignerFormComponent,
        AuthPoliciesPageComponent,
        AuthPoliciesListPageComponent,
        AuthPolicyFormComponent,
        LoginDialogComponent,
        PostureChecksPageComponent,
        PostureChecksListPageComponent,
        PostureCheckFormComponent,
        SessionsPageComponent,
        SessionsListPageComponent,
        SessionFormComponent,
        APISessionsPageComponent,
        APISessionsListPageComponent,
        APISessionFormComponent,
        CallbackComponent,
        FormHeaderComponent,
        JsonViewComponent,
        PreviewListComponent,
        TagSelectorComponent,
        ProgressMeterComponent,
        ProgressWizardComponent,
        ConfigEditorComponent,
        SettingsComponent,
        ProfileComponent,
        GeolocateComponent,
        AttributesComponent,
        HeaderBarComponent,
        SideNavigatorComponent,
        FilterSelectComponent,
        FilterSelectOptionTemplateDirective,
        FilterSelectTriggerTemplateDirective,
        ListTableComponent,
        ListTableHeaderComponent,
        ListTableAutoRefreshComponent
    ], imports: [
        CommonModule,
        ConfigBuilderModule,
        FormsModule,
        MatDialogModule,
        MatRadioModule,
        ZacRoutingModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatIconModule,
        OverlayModule,
        DragDropModule,
        AgGridModule,
        QRCodeComponent,
        ClickOutsideDirective,
        MatTooltipModule,
        MatAutocompleteModule,
        LottieComponent,
        DateTimePickerComponent,
        // Standalone list-table components (declared standalone so outside consumers can
        // import them without this module). Imported here so other components still
        // declared in this module can use them in their templates.
        ListTableComponent,
        ListMenuComponent,
        ListTableAutoRefreshComponent,
        SelectCellComponent,
        ListHeaderCellComponent,
        ListFilterCellComponent,
        NoItemsComponent], providers: [
        { provide: SHAREDZ_EXTENSION, useClass: ExtensionsNoopService },
        { provide: ZITI_NAVIGATOR, useValue: {} },
        provideAppInitializer(() => {
            const initializerFn = (onAppInit)(inject(Injector));
        return initializerFn();
      }),
        provideHttpClient(withInterceptorsFromDi()),
    ] })
export class OpenZitiConsoleLibModule {
}
