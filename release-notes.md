# app-ziti-console-v4.10.0
# ziti-console-lib-v1.10.0
## Feature/Improvements
* [Issue #1050](https://github.com/openziti/ziti-console/issues/1050) - Reskin the entity create and edit forms (Service, Edge Router, Edge Router Policy, Service Edge Router Policy, Auth Policy, Certificate Authority, Configuration, Config Type, API Session, Session, Terminator, and Transit Router) and the service-type card picker in the new design system
* [Issue #1067](https://github.com/openziti/ziti-console/issues/1067) - Add virtual scrolling to the standard list-table so very large data sets stay fast to scroll
* [PR #1059](https://github.com/openziti/ziti-console/pull/1059) - Hide the empty-state "Create" button on read-only list pages (Sessions, API Sessions, and Terminators)
## Bug Fixes
* [Issue #1063](https://github.com/openziti/ziti-console/issues/1063) - Fix the Simple Service form breaking when the service name is pasted
* [Issue #1066](https://github.com/openziti/ziti-console/issues/1066) - Fix the typo in the Simple Service card description
* [PR #1068](https://github.com/openziti/ziti-console/pull/1068) - Fix detail-panel rows not rendering under an optimized production build


# app-ziti-console-v4.9.1
# ziti-console-lib-v1.9.1
## Feature/Improvements
* [Issue #1007](https://github.com/openziti/ziti-console/issues/1007) - Add a UI for admins to edit an identity's permissions to specific resources
## Bug Fixes
* [Issue #1000](https://github.com/openziti/ziti-console/issues/1000) - Fix "Created At" filters not applying correctly on the new list pages
* [Issue #1046](https://github.com/openziti/ziti-console/issues/1046) - Fix attribute filters returning an empty list on the Service, Edge Router, and SER policy pages
* [Issue #1051](https://github.com/openziti/ziti-console/issues/1051) - Keep the active filter chip from being clipped when the list-table toolbar is narrow
* [Issue #1056](https://github.com/openziti/ziti-console/issues/1056) - Keep the list-table row and header action menus inside the viewport
* [PR #1054](https://github.com/openziti/ziti-console/pull/1054) - Fix release packages shipping without the library's bundled fonts and images


# app-ziti-console-v4.9.0
# ziti-console-lib-v1.9.0
## Feature/Improvements
* [Issue #1039](https://github.com/openziti/ziti-console/issues/1039) - New list-table UI: add a Hostname column and Enrolled status chip, match macOS/iOS and refreshed Linux OS icons, and rework the Type column into a filter-chip badge
* [Issue #1039](https://github.com/openziti/ziti-console/issues/1039) - Give list-table columns a minimum width so they keep their shape
* [Issue #1034](https://github.com/openziti/ziti-console/issues/1034) - Introduce the V2 Identities and Service Policy forms
* [Issue #1022](https://github.com/openziti/ziti-console/issues/1022) - Auto-size table columns to fit their content
* [Issue #1005](https://github.com/openziti/ziti-console/issues/1005) - Add a "Clear filters" button to the list-table controls
* [Issue #1028](https://github.com/openziti/ziti-console/issues/1028) - Add link listener status display and styling to the edge router form
* [Issue #1030](https://github.com/openziti/ziti-console/issues/1030) - Filter the hover-action menu icons by the user's permissions for the entity
* [Issue #1031](https://github.com/openziti/ziti-console/issues/1031) - Update the Node runtime from 20 to 24 LTS
## Bug Fixes
* [Issue #1037](https://github.com/openziti/ziti-console/issues/1037) - Fix the hover-action cells crashing the list-tables when a row shows a status icon before the name


# app-ziti-console-v4.8.1
# ziti-console-lib-v1.8.1
## Feature/Improvements
* [Issue #962](https://github.com/openziti/ziti-console/issues/962) - Add detail panels, controlled selection, and custom headers to the list-table component
* [Issue #1011](https://github.com/openziti/ziti-console/issues/1011) - Add hover row actions for the new list tables
## Bug Fixes
* [Issue #1015](https://github.com/openziti/ziti-console/issues/1015) - Fix selection logic and tooltip handling in the select cell component
* [PR #1004](https://github.com/openziti/ziti-console/pull/1004) - Fix config builder help popover hidden behind the sidebar


# app-ziti-console-v4.8.0
# ziti-console-lib-v1.8.0
## Feature/Improvements
* [Issue #996](https://github.com/openziti/ziti-console/issues/996) - Make the list-table component independently consumable from @openziti/ziti-console-lib
* [Issue #990](https://github.com/openziti/ziti-console/issues/990) - Add skeleton placeholders and built-in loading indicators to the list-table component
* [Issue #992](https://github.com/openziti/ziti-console/issues/992) - Update the "No items" placeholder for the new list-table component
* [Issue #1001](https://github.com/openziti/ziti-console/issues/1001) - Update the project dependency tree and add Dependabot update configuration
* [Issue #994](https://github.com/openziti/ziti-console/issues/994) - Remove unused project dependencies


# app-ziti-console-v4.7.2
# ziti-console-lib-v1.7.2
## Feature/Improvements
* [Issue #978](https://github.com/openziti/ziti-console/issues/978) - Add Services and Edge Routers list pages built on the new list-table component
* [Issue #978](https://github.com/openziti/ziti-console/issues/978) - Add an "All" list page built on the new list-table component
* [Issue #988](https://github.com/openziti/ziti-console/issues/988) - Show a tooltip on hover explaining the disabled link listener toggle


# app-ziti-console-v4.7.1
# ziti-console-lib-v1.7.1
## Feature/Improvements
* [Issue #962](https://github.com/openziti/ziti-console/issues/962) - Export AttributeCellComponent from the public API so consumers can render the attribute chip cell
* [Issue #981](https://github.com/openziti/ziti-console/issues/981) - Add External Id as an optional column on the Identities list page

## Bug Fixes
* [Issue #961](https://github.com/openziti/ziti-console/issues/961) - Fix the auth policy delete action in the row menu doing nothing


# app-ziti-console-v4.7.0
# ziti-console-lib-v1.7.0
## Feature/Improvements
* [Issue #971](https://github.com/openziti/ziti-console/issues/971) - Support expandable tree rows in the new list-table component
* [Issue #975](https://github.com/openziti/ziti-console/issues/975) - Add Service Policies and Service Edge Router Policies list pages using the new list-table component


# app-ziti-console-v4.6.0
# ziti-console-lib-v1.6.0
## Feature/Improvements
* [PR #965](https://github.com/openziti/ziti-console/pull/965) - Config builder UI for controller and router configs
* [Issue #966](https://github.com/openziti/ziti-console/issues/966) - Replace the Node server intermediary API with a pass-through proxy server
* [Issue #962](https://github.com/openziti/ziti-console/issues/962) - New list-table features: column-menu control and auto-refresh intervals

## Bug Fixes
* [Issue #959](https://github.com/openziti/ziti-console/issues/959) - Fix the help panel close button cut off by the header bar
* [Issue #968](https://github.com/openziti/ziti-console/issues/968) - Switch the dashboard map to a free keyless tile provider


# app-ziti-console-v4.5.5
# ziti-console-lib-v1.5.5
## Feature/Improvements
* [Issue #938](https://github.com/openziti/ziti-console/issues/938) - Show a display "label" for beta list-table filter chips instead of the raw single-select option value
* [Issue #938](https://github.com/openziti/ziti-console/issues/938) - Add a cursor paging mode (prev/next only) to the beta list-table for data sources that report no total count

## Bug Fixes
* [PR #943](https://github.com/openziti/ziti-console/pull/943) - Preserve unknown/custom fields the console does not render when saving entity forms, and stop submitting the internal "badges" field to the API
* [PR #953](https://github.com/openziti/ziti-console/pull/953) - Merge only the unknown fields the user actually changed, diffing against the loaded entity so read-only server fields (_links, createdAt, enrollment, ...) are no longer resent on update


# app-ziti-console-v4.5.4
# ziti-console-lib-v1.5.4
## Feature/Improvements
* [Issue #938](https://github.com/openziti/ziti-console/issues/938) - Refine the beta Identities list-table: header layout, row action menus, side modal, and column filter cells
* [Issue #951](https://github.com/openziti/ziti-console/issues/951) - Encode controller-supplied entity names and attributes when rendering network visualizer node labels and tooltips, so they always display as text

## Bug Fixes
* [PR #948](https://github.com/openziti/ziti-console/pull/948) - Correct the header-bar Quick Add button tooltip, which was mislabeled "Support"


# app-ziti-console-v4.5.3
# ziti-console-lib-v1.5.3
## Feature/Improvements
* [Issue #938](https://github.com/openziti/ziti-console/issues/938) - Add a reusable, themeable list-table component, skinned entirely through CSS design tokens, as the foundation for replacing ag-grid on entity list pages
* [Issue #940](https://github.com/openziti/ziti-console/issues/940) - Adopt the new list-table on the Identities page behind a "Beta Features" toggle in Settings, with a card-style page header, status/type/role cell renderers, an SDK-info hover card, rows-per-page and numbered paging, and all row actions consolidated into a single menu
* [Issue #907](https://github.com/openziti/ziti-console/issues/907) - Add the enrollment auth policy and claims selectors to the external JWT signer form
* [Issue #946](https://github.com/openziti/ziti-console/issues/946) - Remove unused endpoints from the Node server

## Bug Fixes
* [Issue #907](https://github.com/openziti/ziti-console/issues/907) - Fix a session-expiry 401 retry loop in the API interceptor


# app-ziti-console-v4.5.2
# ziti-console-lib-v1.5.2
## Feature/Improvements
* [PR #927](https://github.com/openziti/ziti-console/pull/927) - Service, service-edge-router, and edge-router policy forms load role attributes with pagination, sorting, and server-side typeahead filtering (resolving existing roles from each entity's `*RolesDisplay` values) instead of fetching the entire list, keeping the attribute selectors responsive on networks with large numbers of entities

## Bug Fixes
* [PR #931](https://github.com/openziti/ziti-console/pull/931) - Entity list pages no longer issue a duplicate data request on initial load


# app-ziti-console-v4.5.1
# ziti-console-lib-v1.5.1
## Feature/Improvements
* [PR #921](https://github.com/openziti/ziti-console/pull/921) - Add a "Max Idle Time" field to the service form and include `maxIdleTimeMillis` in the service model
* [PR #926](https://github.com/openziti/ziti-console/pull/926) - Show a form field's help text as a tooltip on the help icon

## Bug Fixes
* [PR #924](https://github.com/openziti/ziti-console/pull/924) - Center the empty-state title in the no-items component instead of left-aligning it
* [Issue #928](https://github.com/openziti/ziti-console/issues/928) - Process/Process Multi posture checks no longer label the optional "Binary Hashes" and "Signer Fingerprints" fields as required, and clarify those field labels


# app-ziti-console-v4.5.0
# ziti-console-lib-v1.5.0
## Feature/Improvements
* [PR #918](https://github.com/openziti/ziti-console/pull/918) - External JWT (IdP) login on the node server deployment: the Node server exchanges the browser's IdP token for a ziti session, keeps ext-jwt sessions alive with server-side renewal, and preserves the selected controller across the IdP redirect
* [PR #914](https://github.com/openziti/ziti-console/pull/914) - Hide the password change form for OIDC-authenticated users and explain that passwords are managed by the external identity provider
* [PR #911](https://github.com/openziti/ziti-console/pull/911) - Add filtering and sorting to service and router queries so attributes display correctly when a network has more than 1,000 of an attribute type
* [PR #910](https://github.com/openziti/ziti-console/pull/910) - Remove all references to Google Tag Manager

## Bug Fixes
* [PR #918](https://github.com/openziti/ziti-console/pull/918) - Fix intermittent "Session Expired" modal and "Invalid Edge Controller" growler during ext-jwt login/logout on the node server; align the IdP login button border with the form inputs; resolve CodeQL findings (SSRF, ReDoS, cookie hardening)
* [PR #908](https://github.com/openziti/ziti-console/pull/908) - JWT signer Name field no longer appears disabled on the signer form


# app-ziti-console-v4.4.0
# ziti-console-lib-v1.4.0
## Feature/Improvements
* [PR #904](https://github.com/openziti/ziti-console/pull/904) - Host the console at any arbitrarily deep URL path: at startup the base href is derived from the URL path up to the first known route segment, with a build check that keeps the known-route list in sync with the router
* [Issue #895](https://github.com/openziti/ziti-console/issues/895) - Conditional table menu actions: action menus on entity edit pages can show/hide and enable/disable actions based on entity state and permissions

## Bug Fixes
* [PR #896](https://github.com/openziti/ziti-console/pull/896) - Sessions and Terminators list pages now display the correct column values (the name cell renderer uses the column's value instead of always falling back to the entity name)


# app-ziti-console-v4.3.1
# ziti-console-lib-v1.3.1
## Feature/Improvements
* [Issue #893](https://github.com/openziti/ziti-console/issues/893) - Identity service path visualizer improvements: per-hop path status (active circuit / available / unavailable), accurate node status (online / offline / unknown / not enrolled) derived from edge router connection status, richer node and service hover cards, a clearer collapsible legend, and pan/zoom, fit-to-content, and manual refresh controls

## Bug Fixes
* [PR #889](https://github.com/openziti/ziti-console/pull/889) - Tolerate a trailing slash on the submitted controller URL so a server-defined controller is still recognized at login
* [PR #891](https://github.com/openziti/ziti-console/pull/891) - Simple service form - adding a new attribute no longer clears unsaved attribute changes
* [PR #900](https://github.com/openziti/ziti-console/pull/900) - Associated items lists are no longer limited to 10 entries


# app-ziti-console-v4.3.0
# ziti-console-lib-v1.3.0
## Feature/Improvements
* [Issue #886](https://github.com/openziti/ziti-console/issues/886) - Use controller OIDC authentication for login when available, with automatic session renewal via refresh tokens, TOTP code entry at login, and fallback to legacy authentication. Sessions that can no longer be renewed redirect to the login page (replaces the re-login modal)
* [Issue #877](https://github.com/openziti/ziti-console/issues/877) - Entity and action level based permissions (hide/block actions and API calls without permission)
* [Issue #878](https://github.com/openziti/ziti-console/issues/878) - Add "no rows" message to the data table component
* [Issue #884](https://github.com/openziti/ziti-console/issues/884) - Handle API call section in entities

## Bug Fixes
* [PR #881](https://github.com/openziti/ziti-console/pull/881) - Simple service form - fix error handling when saving configurations and policies, and correct sdk-only bind/dial configuration logic


# app-ziti-console-v4.2.1
# ziti-console-lib-v1.2.1
## Feature/Improvements
* [Issue #868](https://github.com/openziti/ziti-console/issues/868) - Enhance readonly functionality across components (readOnly inputs, permission-driven save/edit controls)
* [Issue #870](https://github.com/openziti/ziti-console/issues/870) - Add QR code SVG support and improve keyboard event handling for Port Ranges
* [PR #862](https://github.com/openziti/ziti-console/pull/862) - Refactor asset referencing to allow ZAC to be served from any base path

## Bug Fixes
* [Issue #863](https://github.com/openziti/ziti-console/issues/863) - Consolidated Identity Override Modal structure issues
* [Issue #865](https://github.com/openziti/ziti-console/issues/865) - Wait for the page to load before displaying components (avoid blank state during load)
* [Issue #872](https://github.com/openziti/ziti-console/issues/872) - Toggle in dark theme not visible


# app-ziti-console-v4.2.0
# ziti-console-lib-v1.2.0
## Feature/Improvements
* [Issue #841](https://github.com/openziti/ziti-console/issues/841) - Support for showing fabric circuits and links via dashboard map, including HA controller support
* [Issue #846](https://github.com/openziti/ziti-console/issues/846) - Add "enrollToCert" and "enrollToToken" options to external JWT signers form
* [Issue #848](https://github.com/openziti/ziti-console/issues/848) - Add delete button support to entity edit forms with in-use protection for services & configs
* [Issue #850](https://github.com/openziti/ziti-console/issues/850) - Attribute event emission for Identity and Service Policy, and two-way async event support for extensions
* [Issue #858](https://github.com/openziti/ziti-console/issues/858) - Rework identity service path visualizer to use fabric API data for private routers and active circuits

## Bug Fixes
* [Issue #852](https://github.com/openziti/ziti-console/issues/852) - Refresh Identity form after reissuing enrollment
* [Issue #856](https://github.com/openziti/ziti-console/issues/856) - Simple service form - identity references are not correctly shown for networks with lots of identities


# app-ziti-console-v4.1.3
# ziti-console-lib-v1.1.3

## Bug Fixes
* [Issue #838](https://github.com/openziti/ziti-console/issues/838) - Unable to update the "protocol" property for proxy.v1 configs using config editor


# app-ziti-console-v4.1.2
# ziti-console-lib-v1.1.2
## Feature/Improvements
* [Issue #818](https://github.com/openziti/ziti-console/issues/818) - Add more er information to the edge router form
* [Issue #835](https://github.com/openziti/ziti-console/issues/835) - Add console event handling to extension service of type menu-action

## Bug Fixes
* [Issue #830](https://github.com/openziti/ziti-console/issues/830) - Loading intercept.v1 config data does not render in edit/details page


# app-ziti-console-v4.1.1
# ziti-console-lib-v1.1.1
## Feature/Improvements
* [Issue #822](https://github.com/openziti/ziti-console/issues/822) - Migrate JSON schema $ref resolution to @stoplight/json-ref-resolver for angular V20 upgrade

# app-ziti-console-v4.1.0
# ziti-console-lib-v1.1.0
## Feature/Improvements
* [Issue #811](https://github.com/openziti/ziti-console/issues/811) - Upgrade to angular 20
## Bug Fixes
* [Issue #809](https://github.com/openziti/ziti-console/issues/809) - Fix rendering issue when showing QR code from the identities list page
* [Issue #814](https://github.com/openziti/ziti-console/issues/814) - Without confirmation, enrollment is deleted upon just clicking "DELETE ENROLLMENT"


# app-ziti-console-v4.0.3
# ziti-console-lib-v1.0.3
## Feature/Improvements
* [Issue #787](https://github.com/openziti/ziti-console/issues/787) - Move "Posture Checks" to "Policies" tab list
## Bug Fixes
* [Issue #803](https://github.com/openziti/ziti-console/issues/803) - "Unsaved Changed" warning shows after disabling/enabling an identity


# app-ziti-console-v4.0.2
# ziti-console-lib-v1.0.2
## Bug Fixes
* [Issue #797](https://github.com/openziti/ziti-console/issues/797) - Allow deleting of an enrollment from the Identity edit form
* [Issue #800](https://github.com/openziti/ziti-console/issues/800) - ZAC docker image broken in new versions
*
# app-ziti-console-v4.0.1
# ziti-console-lib-v1.0.1
## Bug Fixes
* [Issue #793](https://github.com/openziti/ziti-console/issues/793) - Associated Identities list is not reflecting correctly based on the selected semantic of "all of" vs "any off"
* [Issue #795](https://github.com/openziti/ziti-console/issues/795) - Darkmode issues with new layouts & styling


# app-ziti-console-v4.0.0
# ziti-console-lib-v1.0.0
## Feature/Improvements
* [Issue #754](https://github.com/openziti/ziti-console/issues/754) - Replace legacy Settings & Profile pages with angular pages
* [Issue #756](https://github.com/openziti/ziti-console/issues/756) - Removed unused legacy HTML/CSS/JS content
* [Issue #757](https://github.com/openziti/ziti-console/issues/757) - Replace Legacy Dashboard/Map page with new angular page
* [Issue #760](https://github.com/openziti/ziti-console/issues/760) - Replace legacy Attributes Explorer page
* [Issue #763](https://github.com/openziti/ziti-console/issues/763) - Allow form fields and controls to be disabled via extension service
* [Issue #768](https://github.com/openziti/ziti-console/issues/768) - Update login page layout and styles
* [Issue #770](https://github.com/openziti/ziti-console/issues/770) - Add new header bar and side navigation components to app layout
* [Issue #772](https://github.com/openziti/ziti-console/issues/772) - Replace "Quick Add" modal for adding Identities or Services from the nav bar
* [Issue #774](https://github.com/openziti/ziti-console/issues/774) - Update component stylesheets to match new layouts and css variables
* [Issue #776](https://github.com/openziti/ziti-console/issues/776) - Show box-shadow when form content scrolls underneath header bar container
* [Issue #778](https://github.com/openziti/ziti-console/issues/778) - Remove Wrapper Component and Wrapper Services used for legacy pages

## Bug Fixes
* [Issue #782](https://github.com/openziti/ziti-console/issues/782) - Highlight active nav item from the left side navigation menu
* [Issue #784](https://github.com/openziti/ziti-console/issues/784) - Corrected State-Driven Injection of download-selected TableHeaderAction


# app-ziti-console-v3.12.9
# ziti-console-lib-v0.12.11
## Feature/Improvements
* [Issue #737](https://github.com/openziti/ziti-console/issues/737) - moves terminator tab to services tab group
* [Issue #719](https://github.com/openziti/ziti-console/issues/719) - Support for placing edge routers on dashboard map
* [Issue #741](https://github.com/openziti/ziti-console/issues/741) - Updated terminator strategy on service create/edit form
## Bug Fixes
* [Issue #717](https://github.com/openziti/ziti-console/issues/717) - Update inital data model when editing a simple service
* [Issue #720](https://github.com/openziti/ziti-console/issues/720) - Prevent enable/disable action when canceling out of confirmation modal
* [Issue #733](https://github.com/openziti/ziti-console/issues/733) - Remove unused dependency "z-schema" from package.json
* [Issue #735](https://github.com/openziti/ziti-console/issues/735) - Update form-data dependency to use patched version 3.0.4


# app-ziti-console-v3.12.8
# ziti-console-lib-v0.12.10
## Feature/Improvements
* [Issue #722](https://github.com/openziti/ziti-console/issues/716) - Update Identity details page to use 'edgeRouterConnectionStatus" property
* [Issue #731](https://github.com/openziti/ziti-console/issues/731) - Enable filtering by role attributes on Identities and Services list pages
* [Issue #728](https://github.com/openziti/ziti-console/issues/728) - Allow for server side filtering/searching beyond the first 5 associated service policies
## Bug Fixes
* [Issue #723](https://github.com/openziti/ziti-console/issues/723) - Issue displaying associated services when adding both role attributes and named attributes to a service policy
* [Issue #726](https://github.com/openziti/ziti-console/issues/726) - Only show the "convert to advanced" action for existing simple services
* [Issue #727](https://github.com/openziti/ziti-console/issues/727) - Identity/Service details pages only shows the first 5 associated entities
* [Issue #729](https://github.com/openziti/ziti-console/issues/729) - Need to warn users when trying to delete "system" flagged entities


# app-ziti-console-v3.12.7
# ziti-console-lib-v0.12.9
## Feature/Improvements
* [Issue #716](https://github.com/openziti/ziti-console/issues/716) - Improve UX around tag editing/creating/removing
* [Issue #718](https://github.com/openziti/ziti-console/issues/718) - Allow "Simple" services to be edited in the Simple Service editor
* [Issue #720](https://github.com/openziti/ziti-console/issues/720) - Add controller to disable/enable an entity


# ziti-console-lib-v0.12.8
## Feature/Improvements
* [Issue #710](https://github.com/openziti/ziti-console/issues/710) - Fix Wizard Template header Index
## Bug Fixes
* [Issue #708](https://github.com/openziti/ziti-console/issues/708) - Export Config Schema Component

# app-ziti-console-v3.12.6
# ziti-console-lib-v0.12.7
## Feature/Improvements
* [Issue #695](https://github.com/openziti/ziti-console/issues/706) - Make the table columns extendable for the identities page
## Bug Fixes
* [Issue #704](https://github.com/openziti/ziti-console/issues/704) - Move Tab View from Identities to Services for Terminators
* [Issue #695](https://github.com/openziti/ziti-console/issues/695) - Space ends up in intercept config


# app-ziti-console-v3.12.5
# ziti-console-lib-v0.12.6
## Feature/Improvements
* [Issue #701](https://github.com/openziti/ziti-console/issues/701) - Create new shareable components for displaying guided & numbered walkthroughs
## Bug Fixes
* [Issue #698](https://github.com/openziti/ziti-console/issues/698) - Enhance the identity visualizer with dark mode enabled styling
* [Issue #692](https://github.com/openziti/ziti-console/issues/692) - Visualizer identity status fix for HA identity
* [Issue #690](https://github.com/openziti/ziti-console/issues/690) - Remove duplicate entries from associated entities lists on policy forms


# app-ziti-console-v3.12.4
# ziti-console-lib-v0.12.5
## Feature/Improvements
* [Issue #688](https://github.com/openziti/ziti-console/issues/688) - Add id columns for entity list pages
## Bug Fixes
* [Issue #690](https://github.com/openziti/ziti-console/issues/690) - Duplicate entries for associated entities on policy create/edit forms


# app-ziti-console-v3.12.3
# ziti-console-lib-v0.12.3
## Bug Fixes
* [Issue #685](https://github.com/openziti/ziti-console/pull/685) - Update connection status icons to support new "hasEdgeRouterConnection" property


# app-ziti-console-v3.12.2
# ziti-console-lib-v0.12.2
## Bug Fixes
* [Issue #681](https://github.com/openziti/ziti-console/pull/681) - External JWT Signer authentication does not redirect after callback/login attempt


# app-ziti-console-v3.12.1
# ziti-console-lib-v0.12.1
## Feature/Improvements
* [Issue #670](https://github.com/openziti/ziti-console/pull/670) - Enable testing and verification of an external JWT signer from create/edit form
* [Issue #675](https://github.com/openziti/ziti-console/pull/675) - Cleanup of sessions and terminators list pages


# app-ziti-console-v3.12.0
# ziti-console-lib-v0.12.0
## Feature/Improvements
* [Issue #664](https://github.com/openziti/ziti-console/pull/664) - New Sessions (And API Sessions) List Pages and Edit Forms


# app-ziti-console-v3.11.2
# ziti-console-lib-v0.11.2
## Bug Fixes
* [Issue #657](https://github.com/openziti/ziti-console/issues/657) - Use the tokenType property to determine whether to use the access token or ID token


# app-ziti-console-v3.11.1
# ziti-console-lib-v0.11.1
## Bug Fixes
* [Issue #657](https://github.com/openziti/ziti-console/issues/657) - Fix OIDC config to support google oauth


# app-ziti-console-v3.11.0
# ziti-console-lib-v0.11.0
## Feature/Improvements
* [Issue #649](https://github.com/openziti/ziti-console/pull/649) - New Transit Routers Page and Edit Form
* [Issue #653](https://github.com/openziti/ziti-console/pull/653) - Check if ext-jwt-signer is in use before deleting
* [Issue #655](https://github.com/openziti/ziti-console/issues/655) - Add "Reset MFA" option for identities

## Bug Fixes
* [Issue #651](https://github.com/openziti/ziti-console/issues/651) - Identity form isn't pre-selecting auth policy in the drop down
* [Issue #658](https://github.com/openziti/ziti-console/issues/658) - Prevent intercept on requests to OIDC config "well-know" endpoint


# ziti-console-lib-v0.10.2
## Feature/Improvements
* [Issue #653](https://github.com/openziti/ziti-console/pull/653) - Check if ext-jwt-signer is in use before deleting
* [Issue #655](https://github.com/openziti/ziti-console/issues/655) - Add "Reset MFA" option for identities


# ziti-console-lib-v0.10.1
## Feature/Improvements
* [Issue #649](https://github.com/openziti/ziti-console/pull/649) - New Transit Routers Page and Edit Form
## Bug Fixes
* [Issue #651](https://github.com/openziti/ziti-console/issues/651) - Identity form isn't pre-selecting auth policy in the drop down

# app-ziti-console-v3.10.0
# ziti-console-lib-v0.10.0
## Feature/Improvements
* [Issue #644](https://github.com/openziti/ziti-console/issues/644) - Allow users to do OIDC login via External JWT Signers
* [Issue #646](https://github.com/openziti/ziti-console/issues/646) - New Posture Checks List Page and Edit Form


# app-ziti-console-v3.9.2
# ziti-console-lib-v0.9.3
## Feature/Improvements
* [Issue #637](https://github.com/openziti/ziti-console/issues/637) - Update password from ZAC user management page
* [Issue #639](https://github.com/openziti/ziti-console/issues/639) - Can't sort terminators list on anything other field besides address

# app-ziti-console-v3.9.1
# ziti-console-lib-v0.9.2
## Feature/Improvements
* [Issue #635](https://github.com/openziti/ziti-console/issues/635) - If cert based auth is enabled for a user, automatically login when loading ZAC or refresh when session expires


# ziti-console-lib-v0.9.1
## Bug Fixes
* [Issue #632](https://github.com/openziti/ziti-console/issues/632) - Layout of config-types list page doesn't fill the main container


# app-ziti-console-v3.9.0
# ziti-console-lib-v0.9.0
## Feature/Improvements
* [Issue #629](https://github.com/openziti/ziti-console/issues/629) - New Config Types List Page and Edit Form

## Bug Fixes
* [Issue #625](https://github.com/openziti/ziti-console/issues/625) - Specify a list of pre-defined edge controllers when running the node server
* [Issue #624](https://github.com/openziti/ziti-console/issues/624) - Remove file upload utility and node service

# Notes:
This release will require all users deploying ZAC via the NodeJS server to specify a pre-defined list of ziti edge controller URL's in order to connect to a controller. To do this, users must define an environment variable called ZAC_CONTROLLER_URLS. It must be a comma seperated list of URLS. For example:

On Mac/Linux:
`export ZAC_CONTROLLER_URLS=https://localhost:1280,https://example.domain.io:443`

On Windows:
`set ZAC_CONTROLLER_URLS=https://localhost:1280,https://example.domain.io:443`


# app-ziti-console-v3.8.0
# ziti-console-lib-v0.8.2
## Feature/Improvements
* [Issue #611](https://github.com/openziti/ziti-console/issues/611) - New Certificate Authorities List Page and Edit Form
* [Issue #614](https://github.com/openziti/ziti-console/issues/614) - Maintain application state when ziti session is expired
* [Issue #616](https://github.com/openziti/ziti-console/issues/616) - Allow users to set "targetToken" property on JWT Signer

## Bug Fixes
* [Issue #620](https://github.com/openziti/ziti-console/issues/620) - Hosting Configuration in simple service only shows the first 30 identities


# ziti-console-lib-v0.8.0
## Feature/Improvements
* [Issue #601](https://github.com/openziti/ziti-console/issues/611) - New Certificate Authorities List Page and Edit Form


# app-ziti-console-v3.7.1
# ziti-console-lib-v0.7.1
## Bug Fixes
* [Issue #605](https://github.com/openziti/ziti-console/issues/605) - Remove delay in username & password change events during login
* [Issue #607](https://github.com/openziti/ziti-console/issues/607) - Network Visualizer: Fix in node type name, color and subgroup size
* [Issue #609](https://github.com/openziti/ziti-console/issues/609) - Apply correct colors/styles when dark mode is active


# app-ziti-console-v3.7.0
# ziti-console-lib-v0.7.0
## Feature/Improvements
* [Issue #601](https://github.com/openziti/ziti-console/issues/601) - Improve scaling and responsiveness of ZAC pages & components
* [Issue #595](https://github.com/openziti/ziti-console/issues/595) - Default behavior for JWT Signer "claims" property
* [Issue #490](https://github.com/openziti/ziti-console/issues/490) - NW visualizer: difference in components count in few nodes

## Bug Fixes
* [Issue #598](https://github.com/openziti/ziti-console/issues/598) - Fix selection behavior for router managed identities
* [Issue #603](https://github.com/openziti/ziti-console/issues/603) - Missing label for "External ID" field on identities create/edit form


# app-ziti-console-v3.6.5
# ziti-console-lib-v0.6.8
## Bug Fixes
* [Issue #589](https://github.com/openziti/ziti-console/issues/589) - Clicking name column doesn't open auth policy edit form
* [Issue #592](https://github.com/openziti/ziti-console/issues/592) - ZAC configurations are empty after a few requests


# app-ziti-console-v3.6.4
# ziti-console-lib-v0.6.7
## Bug Fixes
* [Issue #577](https://github.com/openziti/ziti-console/issues/570) - "Create and attach" button label should just say "attach" when adding existing config to a service

# ziti-console-lib-v0.6.6
## Feature/Improvements
* [Issue #572](https://github.com/openziti/ziti-console/issues/572) - Add "None" as an option for identity enrollment type

## Bug Fixes
* [Issue #570](https://github.com/openziti/ziti-console/issues/570) - Fix alignment of protocol, hostname, and port options when editing a config
* [Issue #533](https://github.com/openziti/ziti-console/issues/533) - Config isn't validating for missing protocol before saving
* [Issue #524](https://github.com/openziti/ziti-console/issues/524) - create config with missing required fields gets incomprehensible error


# ziti-console-lib-v0.6.5
## Feature/Improvements
* [Issue #568](https://github.com/openziti/ziti-console/issues/568) - Show login help text when entered controller URL is not reachable


# app-ziti-console-v3.6.3
# ziti-console-lib-v0.6.4
## Feature/Improvements
* [Issue #562](https://github.com/openziti/ziti-console/issues/562) - Improve config editing and validation
*
## Bug Fixes
* [Issue #556](https://github.com/openziti/ziti-console/issues/556) - Clicking Auth Policy name on list page does not open edit form
* [Issue #558](https://github.com/openziti/ziti-console/issues/558) - "Download All" option on list table does not download entities
* [Issue #560](https://github.com/openziti/ziti-console/issues/560) - Edge Controller selection becomes unselected on login page
* [Issue #564](https://github.com/openziti/ziti-console/pull/564) - Can't navigate past first 50 results on Edge Routers page
* [Issue #566](https://github.com/openziti/ziti-console/pull/566) - QR Code scanner expands multiple times with continuous clicks


# app-ziti-console-v3.6.2
# ziti-console-lib-v0.6.3

## Feature/Improvements
* [Issue #548](https://github.com/openziti/ziti-console/issues/548) - Optionally delete unused/orphaned entities when deleting a Service
*
## Bug Fixes
* [Issue #550](https://github.com/openziti/ziti-console/issues/550) - Fix filtering of configs based on config type when editing a service
* [Issue #546](https://github.com/openziti/ziti-console/issues/546) - Fix download of Certificate Authority JWT
* [Issue #553](https://github.com/openziti/ziti-console/issues/553) - Fix synchronization of pagination controls when applying filters to list pages
* [Issue #544](https://github.com/openziti/ziti-console/pull/544) - prune and ignore hard-coded lib version.ts file


# app-ziti-console-v3.6.1
# ziti-console-lib-v0.6.2

## Feature/Improvements
* [Issue #534](https://github.com/openziti/ziti-console/issues/534) - Allow re-arrangement of sub tabs via extension service
* [Issue #539](https://github.com/openziti/ziti-console/issues/539) - Add ability to download network JWT
* [Issue #523](https://github.com/openziti/ziti-console/issues/523) - lock git revision to dependency versions
*
## Bug Fixes
* [Issue #520](https://github.com/openziti/ziti-console/issues/520) - Data doesn't show when loading config editor
* [Issue #526](https://github.com/openziti/ziti-console/issues/526) - Prevent default policy warning from showing when it isn't selected
* [Issue #535](https://github.com/openziti/ziti-console/issues/535) - Prevent actions on save button when "disable" state is applied
* [Issue #541](https://github.com/openziti/ziti-console/issues/541) - Verify Certificate modal doesn't render


# app-ziti-console-v3.6.0
# ziti-console-lib-v0.6.1

## Feature/Improvements
* [Issue #517](https://github.com/openziti/ziti-console/issues/517) - New Auth Policies List Page and Edit Form
* [Issue #514](https://github.com/openziti/ziti-console/issues/514) - Added URI validation and improve layout for Cert PEM & JWKS Endpoint input fields

## Bug Fixes
* [Issue #515](https://github.com/openziti/ziti-console/issues/515) - Show sub-tab navigation options for list page header


# ziti-console-lib-v0.6.0
## Feature/Improvements
* [Issue #512](https://github.com/openziti/ziti-console/issues/512) - New JWT Signers List Page and Edit Form

# app-ziti-console-v3.5.0
# ziti-console-lib-v0.5.0

## Feature/Improvements
* [Issue #486](https://github.com/openziti/ziti-console/issues/486) - New Terminators List Page and Edit Form

## Bug Fixes
* [Issue #492](https://github.com/openziti/ziti-console/issues/492) - Simple service form is limited to only 30 identities


# ziti-console-lib-v0.4.10
## Bug Fixes
* [Issue #482](https://github.com/openziti/ziti-console/issues/482) - Save search filters when navigating between the list page and edit screen
* [Issue #487](https://github.com/openziti/ziti-console/issues/487) - Visualizer: router hosted service link showing error state.
* [Issue #477](https://github.com/openziti/ziti-console/issues/477) - Identity role attributes aren't showing for the host/accessing configurations on the simple service form

# app-ziti-console-v3.4.7
# ziti-console-lib-v0.4.9
* [Issue #476](https://github.com/openziti/ziti-console/issues/476) - Reduce application bundle size using production configuration
* [Issue #478](https://github.com/openziti/ziti-console/issues/478) - Fix display of identity "role" attributes on simple service form

# ziti-console-lib-v0.4.8
* [Issue #469](https://github.com/openziti/ziti-console/issues/469) - Validation for the names on simple service summary screen
* [Issue #434](https://github.com/openziti/ziti-console/issues/467) - Allow users to navigate to the config edit page via the "Associated Configs" pod


# app-ziti-console-v3.4.6
# ziti-console-lib-v0.4.7

## Feature/Improvements
* [Issue #459](https://github.com/openziti/ziti-console/issues/459) - Enable extension of data-table filters via the ExtensionService class
* [Issue #434](https://github.com/openziti/ziti-console/issues/434) - Allow filtering of Identities list page via "isAdmin"

## Bug Fixes
* [Issue #457](https://github.com/openziti/ziti-console/issues/457) - Table is not resized when browzer size changes


# ziti-console-lib-v0.4.6

## Bug Fixes
* [Issue #450](https://github.com/openziti/ziti-console/issues/450) - Hide the navigation bar when session expires and routing to login page
* [Issue #452](https://github.com/openziti/ziti-console/issues/452) - Correctly show associated entities when using the #all attribute
* [Issue #453](https://github.com/openziti/ziti-console/issues/453) - AppData is not persisting when adding via the JSON editor on edit forms
* [Issue #455](https://github.com/openziti/ziti-console/issues/455) - Prevent overflow of attribute items with long names in tag selector component
* [Issue #457](https://github.com/openziti/ziti-console/issues/457) - Table is not resized when browzer size changes

# app-ziti-console-v3.4.5
## Bug Fixes
* [Issue #444](https://github.com/openziti/ziti-console/issues/444) - BASE_HREF is wrongly quoted


# app-ziti-console-v3.4.4
# ziti-console-lib-v0.4.4

## Bug Fixes
* [Issue #441](https://github.com/openziti/ziti-console/issues/441) - Unable to Add resources on Identities, routers, router policies, or service router policies


# app-ziti-console-v3.4.3
# ziti-console-lib-v0.4.3

## Bug Fixes
* [Issue #432](https://github.com/openziti/ziti-console/issues/432) - Persist changes to config when editing in JSON view
* [Issue #437](https://github.com/openziti/ziti-console/issues/437) - Enable "deep link" navigation for dynamic routes

# app-ziti-console-v3.4.2
# ziti-console-lib-v0.4.2
*
## Feature/Improvements
* [Issue #430](https://github.com/openziti/ziti-console/issues/416) - New Service Edge Router Policies List Page and Form
* [Issue #416](https://github.com/openziti/ziti-console/issues/416) - Enable "deep routes" for create/edit pages (Configs, Service Policies, Edge Router Policies)

## Bug Fixes
* [Issue #424](https://github.com/openziti/ziti-console/issues/424) - Trim names on form data to get rid of white spaces


# app-ziti-console-v3.4.1
# ziti-console-lib-v0.4.1
*
## Feature/Improvements
* [Issue #416](https://github.com/openziti/ziti-console/issues/416) - Enable "deep routes" for create/edit pages


# app-ziti-console-v3.4.0
# ziti-console-lib-v0.4.0
*
## Feature/Improvements
* [Issue #399](https://github.com/openziti/ziti-console/issues/399) - New Edge Router Policy List Page
* [Issue #409](https://github.com/openziti/ziti-console/issues/409) - New Edge Router Policy Create/Edit Form

## Bug Fixes
* [Issue #410](https://github.com/openziti/ziti-console/issues/410) - Clicking outside the "More Actions" drop down does not close the menu

# app-ziti-console-v3.3.1
# ziti-console-lib-v0.3.1
*
## Feature/Improvements
* Updated README.md files with new banner descriptions and assets

## Bug Fixes
* [Issue #403](https://github.com/openziti/ziti-console/issues/403) - Can't filter by attribute on Service Policies page


# app-ziti-console-v3.3.0
# ziti-console-lib-v0.3.0
*
## Feature/Improvements
* [Issue #384](https://github.com/openziti/ziti-console/issues/384) - New Service Policy List Page
* [Issue #390](https://github.com/openziti/ziti-console/issues/390) - New Service Policy Create/Edit Form
* [Issue #388](https://github.com/openziti/ziti-console/issues/388) - Cert auth and runtime base href

## Bug Fixes
* [Issue #385](https://github.com/openziti/ziti-console/issues/385) - Identity Service Path Visualizer: Improved error handling to prevent unresponsive rendering


# app-ziti-console-v3.2.3
# ziti-console-lib-v0.2.3
*
## Feature/Improvements
* [Issue #376](https://github.com/openziti/ziti-console/pull/376) - Improve handling of error responses from ziti controller

## Bug Fixes
* [Issue #381](https://github.com/openziti/ziti-console/issues/381) - Can't filter by name on the identities list page


# app-ziti-console-v3.2.2
# ziti-console-lib-v0.2.2
*

## Bug Fixes
* [Issue #378](https://github.com/openziti/ziti-console/issues/378) - Can't add new attributes on service-polices page


# app-ziti-console-v3.2.1
# ziti-console-lib-v0.2.1
*
## Feature/Improvements
* [Issue #362](https://github.com/openziti/ziti-console/pull/362) - Mouse over event displays node information in tooltip box

## Bug Fixes
* [Issue #361](https://github.com/openziti/ziti-console/pull/361) - Fix editing and saving of configs on the Config Management page
* [Issue #372](https://github.com/openziti/ziti-console/pull/372) - show the identity service path visualizer menu for all identities


# app-ziti-console-v3.2.0
# ziti-console-lib-v0.2.0
*
## Feature/Improvements
* [Issue #338](https://github.com/openziti/ziti-console/issues/338) - Enable "Re-enroll" edge router feature in ZAC
* [Issue #323](https://github.com/openziti/ziti-console/issues/323) - Allow ZAC extensions to define additional items for the "More Actions" drop down
* [Issue #344](https://github.com/openziti/ziti-console/issues/344) - Service Path "Visualizer" for Identities

## Bug Fixes
* [Issue #315](https://github.com/openziti/ziti-console/issues/315) - v3.1.0 displays version "ZAC:undefined"
* [Issue #316](https://github.com/openziti/ziti-console/issues/316) - reissue endpoint identity failed
* [Issue #320](https://github.com/openziti/ziti-console/issues/320) - Service & Config selections for defining Identity Overrides need to be debounced
* [Issue #349](https://github.com/openziti/ziti-console/issues/349) - ER Token & JWT button are still displayed after enrollments is expired
* [Issue #351](https://github.com/openziti/ziti-console/issues/351) - More options on identity creation form should be hidden until after creation
* [Issue #352](https://github.com/openziti/ziti-console/issues/352) - Tag selector rendering issues
* [Issue #356](https://github.com/openziti/ziti-console/issues/356) - ZAC and controller version don't display on nav bar when running ng build ziti-console

# app-ziti-console-v3.1.0
# ziti-console-lib-v0.1.0
*
## Features/Improvements
* [Issue #299](https://github.com/openziti/ziti-console/issues/299) - New "Simple Service" form for defining a ziti service, service policies, & configs
* [Issue #285](https://github.com/openziti/ziti-console/issues/285) - Summary details for new "Simple Service" creation
*
## Bug Fixes
* [Issue #261](https://github.com/openziti/ziti-console/pull/291) - Issues when creating/editing configs on advanced service form
* [Issue #297](https://github.com/openziti/ziti-console/pull/297) - Download JWT isn't working for routers list page
* [Issue #293](https://github.com/openziti/ziti-console/pull/293) - Issues with simple service form attribute selections
* [Issue #310](https://github.com/openziti/ziti-console/pull/310) - Router name does not populate in delete modal.
* [Issue #310](https://github.com/openziti/ziti-console/pull/307) - Error messages for invalid forwarding config fields in the "Advanced Service" editor are not helpful

# app-ziti-console-v3.0.8
## Bug Fixes

* [Issue #275](https://github.com/openziti/ziti-console/issues/275) - The "Select Edge Controller" dropdown is hidden on the login page after logout

# ziti-console-lib-v0.0.10

## Bug Fixes

* [Issue #265](https://github.com/openziti/ziti-console/issues/265) - Titles and page text don't display if locale region is anything other than en-us
* [Issue #268](https://github.com/openziti/ziti-console/issues/268) - Only 10 Services and Configurations are listing while overriding services to Identity
* [Issue #267](https://github.com/openziti/ziti-console/issues/267) - Minute value in the "Created At" column of Identities and Routers is always showing the same value

# app-ziti-console-v3.0.7

## Features/Improvements
* [Issue #261](https://github.com/openziti/ziti-console/pull/261) - Refactor references in /assets to enable dynamic baseHref configuration

# ziti-console-lib-v0.0.9

## Bug Fixes

* [Issue #258](https://github.com/openziti/ziti-console/issues/258) - SAVE button is pushed off the page if entity name has a large number of characters
* [Issue #237](https://github.com/openziti/ziti-console/issues/237) - Click outside to close table menu

# app-ziti-console-v3.0.6

## Features/Improvements
* [Issue #251](https://github.com/openziti/ziti-console/pull/251) - Check if ZAC origin is has available Edge API's and only show Username/Password screen if so


# ziti-console-lib-v0.0.8

## Bug Fixes

* [Issue #220](https://github.com/openziti/ziti-console/issues/220) - Error growlers are not showing when ZAC is running directly against an edge controller
* [Issue #222](https://github.com/openziti/ziti-console/issues/222) - Drop down menu for list pages appears off screen for items at the bottom
* [Issue #225](https://github.com/openziti/ziti-console/issues/225) - Can't create new certificate authorities
* [Issue #226](https://github.com/openziti/ziti-console/issues/226) - Dashboard - displayed count for Services in the "Summary" section is incorrect
* [Issue #241](https://github.com/openziti/ziti-console/issues/241) - QR Code and JWT icons not showing in list table after re-issuing enrollment tokens for identities

## Features/Improvements
* [Issue #186](https://github.com/openziti/ziti-console/issues/186) - Display items to be deleted in prompt
* [Issue #218](https://github.com/openziti/ziti-console/issues/218) - Enable re-issue of expired tokens


# Release 3.0.3

## Bug Fixes

* [Issue #207](https://github.com/openziti/ziti-console/issues/207) - Entity type name is missing from the "No Items" display on some list pages
* [Issue #208](https://github.com/openziti/ziti-console/issues/208) - Router Role Attributes and Service Role Attributes are not populating while creating Service/Router Policies
* [Issue #212](https://github.com/openziti/ziti-console/issues/212) - Router count on dashboard does not display correctly


# Release 3.0.2
* Issue #203 - Fixed styling inconsistencies between old list tables and new ag-grid tables
* Issue #204 - Updated fields for Identities, and Routers CSV download file
* Issue #205 - Fixed display of Registration Token/QR Code Component

# Release 3.0.1
* New Angular list page and create/edit form for Edge Routers
* Updated new scripts with proper license headers

# Release 3.0.0
* Integration of new Angular shared library ziti-console-lib and Angular project app-ziti-console

# Release 2.9.4
* Fix role attribute view in router list
* Change the UI to work with the new controller requirements for POST content Issue #173

# Release 2.9.3
* Bug #169 Fix Spelling Issue
* Bug #170 Fix Saving External Auth Url on JWT Signer
* Feature #156 Add Roll over descriptions to toggle switches
* Bug #171 Remove Add Option to Sessions
* Feature #141 Tab Index set when form opens

# Release 2.9.2
* Bug #157 Code Fields Scroll to position on change

# Release 2.9.1
* Do not show re-enrollment for identities without initial enrollment

# Release 2.9.0
* Fix the Docker Script Execution

# Release 2.8.8
* Add https to Signal Shutdown reponse

# Release 2.8.7
* Add Bing IP to Https Server Declaration

# Release 2.8.6
* Click name to edit
* Add Roles to Identity Table
* Minor Style fixes
* Overflow table scrolling
* Issue #161 - Fix UI inconsistancy
* Issue #160 - Add setting to bind to specific IP
* Issue #158 - Make Tags more visible
* Issue #163 - Fixed Ccode copy on json field in forms
* Issue #164 - Leave IsAdmin visible regardless of identity type

# Release 2.8.5
* Fix Scroll position for Jwt Signer on Change
* Fix ott download issue
* Fix Issue where code mirror pulls you from selecting attribute

# Release 2.8.4
* Issue #119 - Handle generic kill signals
* Issue #151 - Update UI to fix Service Changing OTT property
* Issue #152 - Change property for ott ca jwt
* Issue #150 - Fix External Clim property

# Release 2.8.3
* Fix selectors on Posture Checks
* Add Script Api Call Reference Fields
* Fix Tag Add Icon Button

# Release 2.8.2
* Fill session credential leak in files
* Fix editable not being exposed to ui

# Release 2.8.1
* Add Enrollment Reset to identity list

# Release 2.7.8
* Show cli command list and web service call list for quick service creation
* Change the command list to have an array of operations
* Create a csh/bat download for cli commands

# Release 2.7.7
* Differentiate the enter key on login vs adding controller

# Release 2.7.6
* Fix a group of basic security concerns

# Release 2.7.5
* Fix issue with server exposing settings
* Fix issues with setting controller data after login to another controller

# Release 2.7.4
* Fix drag issue on service policies
* Initial implementation of viewing operations in simple identity creation
* Remove GTag it should not be in the open source project

# Release 2.7.3
* Quick add Simple Identity feature
* Quick add Simple Tunnel Service Feature

# Release 2.7.2
* Fix duplicate files downloading for identity jwts
* Make tables maintain a width for names if things fall off
* Localize Identities Screen
* Fix Dragging on Api Sessions & Sessions
* Remove Animation on Dragging Tables
* Fix Sorting session by creation
* Add Color settings to settings file
* Add Custom logo to settings file
* Add External Claims Info to CA
* Visibily Seperate Kid & Jwks on Jwt Signers

# Release 2.7.1
* Fix bug where suggested hash vales did not perpend the hash on selection

# Release 2.7.0
* Fix issues with identity/service overrides

# Release 2.6.9
* Fix Auth Policy Creation Value
* Fix Edit Auth Policy Screen

# Release 2.6.8
* Fix Time Zone Showing

# Release 2.6.7
* New Dashboard Stage 1
* Fix Cors/Helmet Settings
* Split Organization of Identity Details

# Release 2.6.5
* Skip Error and Continue

# Release 2.6.4
* Give appData field to Identity object
* Provide a means to push z zt-session and controller to auto login ZAC using /sso?controller=[http://yourcontroller:8441]&session=[zt-session]
* Fix various style issues
* Expose Certificate Authority JWT Download
* Fix CAS Switch editing
* Create "Notes" section for Recipe documentation (and others)

# Release 2.6.3
* Fixed CAS Issue with identityRoles
* Fixed Version Display
* Fixed Search and Select on Multi Selector Control

# Release 2.6.2
* Added missing fields to Transnit Router - Cost, noTraversal
* Fix Broken Identity Selector
* Fix Broken Default Auth Policy Loading

# Release 2.6.1
* Fix issue causing legacy settings to not load
* Router creation defaults to Tunneler Enabled
* Added Router Token and JWT
* Added Reject Self Signed Certs options in settings.json
* Added missing fields to terminators
* Fix bug in new select control that made edits not work

# Release 2.6.0
* Update Multi Select Component for Attributes
* Update Localization
* Add JWT-Signers Functionality
* Add Auth Policy Features
* Redesign Navigation to be more Usable
* Organize Sub Menus
* Create Html Components for reused features
* Apply Auth Policy to Identity

# Release 2.5.8
* Release that does not rely on cdn scripts or fonts for any functional need
* Note: Map & Gtag will not work in offline mode.

# Release 2.5.7
* Update how settings are inited and managed within /assets/data/settings.json
* settings.json - edgeControllers list of controllers with properties name, url, default like { "name": "My Edge Controller", "url": "https://mycontroller.com:1208", "default": true}
* settings.json value "editable" will turn off or on the ability to add controllers to ZAC
* settings.json has value "update" which tells zac whether or not to overwrite last saved settings with this file
* settings.json location value tells the system where to save local settings to
* settings.json port and portTLS can be defined here
* Environmental Variables values added for settings overrides for UPDATESETTINGS, reminder PORT, PRTLTLS and SETTINGS where values in the system alread to override settings.json
* Added command line options to override settings for editable, update, location, port & portTLS


# Release 2.5.6
* Expose details around invalid controller entry

# Release 2.5.5
* Updated all the node components to the latest version

# Release 2.5.5
* Added ARM64 building and version publication to pushLatestDocker.sh
* Added version.txt to track version

# Release 2.3.0-2.5.4
Release notes omitted... We'll try to do better! :)

# Release 2.3.0

## What's New
* Recipes - Create a "Recipe" and generate multiple identities, with access to what they need in a flash

## Other changes:
* Update external libraries

## Bugs fixed:
* Minor Style Changes for Usability
* Fix select all button on CA page

# All versions prior to 2.3.0

Changelog tracking began with 2.3.0 - all previous changes were not tracked. If interested please
review the commit history.
