export interface NavItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  keywords?: string[];
  section: string;
  group?: string;
  subgroup?: string;
}

export interface NavSubGroup {
  id: string;
  label: string;
  items: NavItem[];
}

export interface NavGroup {
  id: string;
  label: string;
  sectionKey: string;
  items?: NavItem[];
  subgroups?: NavSubGroup[];
}

export interface TopNavTab {
  key: string;
  label: string;
  href: string;
}

export interface EcosystemLink {
  label: string;
  href: string;
  description: string;
  badge?: string;
  external?: boolean;
  icon: 'globe' | 'app' | 'help' | 'layers';
}

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;
}

export const TOP_NAV_TABS: TopNavTab[] = [
  { key: 'get-started', label: 'Get Started', href: '/introduction' },
  { key: 'foundations', label: 'Foundations', href: '/color' },
  { key: 'content', label: 'Content', href: '/language-and-grammar' },
  { key: 'components', label: 'Components', href: '/components' },
  { key: 'docs', label: 'Documentation', href: '/documentation' },
];

export const ECOSYSTEM_LINKS: EcosystemLink[] = [
  {
    label: 'Voyadores',
    href: 'https://voyadores.com',
    description: 'Marketing site, plans, and platform overview',
    external: true,
    icon: 'globe',
  },
  {
    label: 'Voyadores App',
    href: 'https://go.voyadores.com',
    description: 'Cloud PWA for HR, Accounting, and Inventory',
    badge: 'PWA',
    external: true,
    icon: 'app',
  },
  {
    label: 'Help Center',
    href: 'https://help.voyadores.com',
    description: 'Guides, tutorials, and customer support',
    external: true,
    icon: 'help',
  },
  {
    label: 'Design System',
    href: 'https://voyadores-design-system.vercel.app',
    description: 'Live UI tokens, components, and brand guidelines',
    badge: 'Live',
    external: true,
    icon: 'layers',
  },
];

export const DESIGN_SYSTEM_LINKS: NavItem[] = [
  {
    label: 'Home',
    href: '/',
    description: 'Overview of the Voyadores Design System, foundations, and product showcase.',
    section: 'Get Started',
    group: 'Overview',
    keywords: ['home', 'overview', 'landing', 'start', 'voyadores'],
  },
  {
    label: 'Introduction',
    href: '/introduction',
    description: 'What VDS is, who it serves, version history, and how to navigate the system.',
    badge: 'v1.1.0',
    section: 'Get Started',
    group: 'Overview',
    keywords: ['intro', 'getting started', 'version', 'audience', 'msme'],
  },
  {
    label: 'Strategy',
    href: '/strategy',
    description: 'Mission, brand attributes, product values, and design principles.',
    section: 'Get Started',
    group: 'Overview',
    keywords: ['mission', 'values', 'brand attributes', 'principles', 'strategy'],
  },
];

export const SIDEBAR_GROUPS: NavGroup[] = [
  {
    id: 'grp-get-started',
    label: 'Get Started',
    sectionKey: 'get-started',
    subgroups: [
      {
        id: 'grp-gs-design',
        label: 'Design',
        items: [
          {
            label: 'Figma Libraries',
            href: '/figma-libraries',
            description: 'Official Figma UI kits, variables, tokens, and component libraries.',
            section: 'Get Started',
            group: 'Design',
            subgroup: 'Design',
            keywords: ['figma', 'library', 'ui kit', 'tokens', 'designers'],
          },
          {
            label: 'UX Design Process & Guidelines',
            href: '/get-started/design/ux-design-process',
            description: 'End-to-end UX workflow from discovery and wireframes to dev handoff.',
            section: 'Get Started',
            group: 'Design',
            subgroup: 'Design',
            keywords: ['ux', 'process', 'workflow', 'research', 'handoff', 'design'],
          },
        ],
      },
      {
        id: 'grp-gs-develop',
        label: 'Develop',
        items: [
          {
            label: 'Developer Setup',
            href: '/get-started/develop/developer-setup',
            description: 'Local environment setup, prerequisites, and tooling configuration.',
            section: 'Get Started',
            group: 'Develop',
            subgroup: 'Develop',
            keywords: ['setup', 'install', 'environment', 'dev', 'local', 'onboarding'],
          },
          {
            label: 'Build Categorization Process',
            href: '/get-started/develop/build-categorization',
            description: 'How builds, releases, hotfixes, and deployment categories are classified.',
            section: 'Get Started',
            group: 'Develop',
            subgroup: 'Develop',
            keywords: ['build', 'release', 'hotfix', 'categorization', 'deploy'],
          },
          {
            label: 'Code Branching Guidelines',
            href: '/get-started/develop/code-branching',
            description: 'Git branch naming, flow conventions, and pull request workflow.',
            section: 'Get Started',
            group: 'Develop',
            subgroup: 'Develop',
            keywords: ['git', 'branch', 'pr', 'pull request', 'merge', 'workflow'],
          },
          {
            label: 'Code Management Guidelines',
            href: '/get-started/develop/code-management',
            description: 'Repository structure, code review standards, and maintainability rules.',
            section: 'Get Started',
            group: 'Develop',
            subgroup: 'Develop',
            keywords: ['code', 'review', 'standards', 'conventions', 'repo'],
          },
          {
            label: 'Versioning',
            href: '/get-started/develop/versioning',
            description: 'Semantic versioning conventions for Voyadores releases and packages.',
            section: 'Get Started',
            group: 'Develop',
            subgroup: 'Develop',
            keywords: ['semver', 'version', 'release', 'tag', 'changelog'],
          },
        ],
      },
      {
        id: 'grp-gs-internal',
        label: 'Internal',
        items: [
          {
            label: 'Changelog Guidelines',
            href: '/get-started/internal/changelog-guidelines',
            description: 'How to write clear, consistent product and release changelog entries.',
            section: 'Get Started',
            group: 'Internal',
            subgroup: 'Internal',
            keywords: ['changelog', 'release notes', 'internal', 'updates'],
          },
          {
            label: 'Meeting Guidelines',
            href: '/get-started/internal/meeting-invitation-guidelines',
            description: 'Standards for scheduling, agendas, and meeting invitations.',
            section: 'Get Started',
            group: 'Internal',
            subgroup: 'Internal',
            keywords: ['meeting', 'calendar', 'agenda', 'invitation', 'internal'],
          },
          {
            label: 'QA Items Assignment and Resolution Guidelines',
            href: '/get-started/internal/qa-items-assignment-resolution-guidelines',
            description: 'Workflow for triaging, assigning, verifying, and closing QA items.',
            section: 'Get Started',
            group: 'Internal',
            subgroup: 'Internal',
            keywords: ['qa', 'bug', 'issue', 'triage', 'resolution', 'testing'],
          },
        ],
      },
    ],
  },
  {
    id: 'grp-brand',
    label: 'Brand',
    sectionKey: 'foundations',
    items: [
      {
        label: 'Accessibility',
        href: '/get-started/design/accessibility',
        description: 'WCAG contrast, keyboard navigation, focus states, and inclusive design.',
        section: 'Foundations',
        group: 'Brand',
        keywords: ['a11y', 'wcag', 'contrast', 'aria', 'keyboard', 'focus'],
      },
      {
        label: 'Breakpoints',
        href: '/components/bootstrap/breakpoints',
        description: 'Responsive viewport breakpoints and media query thresholds.',
        section: 'Foundations',
        group: 'Brand',
        keywords: ['responsive', 'grid', 'viewport', 'mobile', 'tablet', 'desktop'],
      },
      {
        label: 'Color',
        href: '/color',
        description: 'Luminous Orange brand palette, neutrals, semantic tones, and dark mode.',
        section: 'Foundations',
        group: 'Brand',
        keywords: ['palette', 'tokens', 'orange', 'hex', 'dark mode', 'semantic'],
      },
      {
        label: 'Images',
        href: '/images',
        description: 'Photography guidelines, aspect ratios, treatments, and media rules.',
        section: 'Foundations',
        group: 'Brand',
        keywords: ['photos', 'photography', 'media', 'ratio', 'visual'],
      },
      {
        label: 'Logo',
        href: '/logo',
        description: 'Official horizontal, vertical, and lighthouse marks with usage rules.',
        section: 'Foundations',
        group: 'Brand',
        keywords: ['brand', 'wordmark', 'lighthouse', 'clearspace', 'svg'],
      },
      {
        label: 'Spacing',
        href: '/components/bootstrap/spacing',
        description: '4px/8px spacing scale, padding, margin, and layout rhythm utilities.',
        section: 'Foundations',
        group: 'Brand',
        keywords: ['margin', 'padding', 'gap', 'grid', 'scale', 'rhythm'],
      },
      {
        label: 'Typography',
        href: '/typography',
        description: 'Lexend primary, Urbanist display, and Chivo Mono type scale and tokens.',
        section: 'Foundations',
        group: 'Brand',
        keywords: ['fonts', 'lexend', 'urbanist', 'chivo mono', 'type scale', 'weights'],
      },
    ],
  },
  {
    id: 'grp-content',
    label: 'Content',
    sectionKey: 'content',
    items: [
      {
        label: 'Language and Grammar',
        href: '/language-and-grammar',
        description: 'Voice, tone, capitalization, microcopy, and Philippine MSME phrasing.',
        section: 'Content',
        group: 'Content',
        keywords: ['voice', 'tone', 'copywriting', 'grammar', 'microcopy', 'writing'],
      },
      {
        label: 'Iconography',
        href: '/iconography',
        description: 'Voyadores Icon library — 1,361 regular and solid UI icons.',
        badge: '1,361',
        section: 'Content',
        group: 'Content',
        keywords: ['icons', 'voyadores-icon', 'glyphs', 'svg', 'font'],
      },
      {
        label: 'Illustrations',
        href: '/illustrations',
        description: 'Brand illustrations, empty states, onboarding art, and alert graphics.',
        section: 'Content',
        group: 'Content',
        keywords: ['svg', 'empty state', 'onboarding', 'artwork', 'states'],
      },
    ],
  },
  {
    id: 'grp-components',
    label: 'Components',
    sectionKey: 'components',
    subgroups: [
      {
        id: 'grp-bootstrap',
        label: 'Bootstrap',
        items: [
          { label: 'Accordion', href: '/components/bootstrap/accordion', description: 'Vertically collapsing panels for progressive disclosure.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['collapse', 'expand', 'faq', 'panel'] },
          { label: 'Alerts', href: '/components/bootstrap/alerts', description: 'Contextual feedback banners for info, success, warning, and danger.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['banner', 'notice', 'feedback', 'message'] },
          { label: 'Avatars', href: '/components/bootstrap/avatars', description: 'User profile images, initials, sizes, and presence stacks.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['profile', 'user', 'initials', 'photo'] },
          { label: 'Badges', href: '/components/bootstrap/badges', description: 'Compact count and status labels for metadata and highlights.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['pill', 'tag', 'chip', 'count', 'label'] },
          { label: 'Breadcrumb', href: '/components/bootstrap/breadcrumb', description: 'Hierarchical location trail for nested application views.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['path', 'navigation', 'trail'] },
          { label: 'Button Group', href: '/components/bootstrap/button-group', description: 'Grouped action controls, segmented buttons, and toolbars.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['toolbar', 'segmented', 'toggle'] },
          { label: 'Buttons', href: '/components/bootstrap/buttons', description: 'Solid, outline, link, sized, and disabled action triggers.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['cta', 'action', 'primary', 'outline', 'btn'] },
          { label: 'Cards', href: '/components/bootstrap/cards', description: 'Flexible bordered containers for grouped content and actions.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['surface', 'panel', 'container', 'box'] },
          { label: 'Carousel', href: '/components/bootstrap/carousel', description: 'Slideshow component for cycling through images or slides.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['slider', 'slides', 'gallery'] },
          { label: 'Containers', href: '/components/bootstrap/containers', description: 'Responsive horizontal layout wrappers and max-width tiers.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['layout', 'wrapper', 'fluid', 'grid'] },
          { label: 'Dropdowns', href: '/components/bootstrap/dropdowns', description: 'Toggleable contextual menus and action lists.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['menu', 'popover', 'select', 'actions'] },
          { label: 'Forms', href: '/components/bootstrap/forms', description: 'Inputs, selects, checkboxes, radios, switches, and labels.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['input', 'textarea', 'select', 'checkbox', 'radio', 'switch'] },
          { label: 'Input Group', href: '/components/bootstrap/input-group', description: 'Inputs paired with text addons, icons, or action buttons.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['addon', 'prefix', 'suffix', 'form'] },
          { label: 'List Group', href: '/components/bootstrap/list-group', description: 'Structured vertical lists with active, action, and badge items.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['list', 'rows', 'items'] },
          { label: 'Modal', href: '/components/bootstrap/modal', description: 'Focused dialog overlays for confirmations, forms, and details.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['dialog', 'overlay', 'popup', 'confirm'] },
          { label: 'Navbar', href: '/components/bootstrap/navbar', description: 'Responsive top navigation bars with branding and collapse toggles.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['header', 'topbar', 'navigation'] },
          { label: 'Navs & Tabs', href: '/components/bootstrap/navs', description: 'Horizontal tabs, pills, and stacked secondary navigation.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['tabs', 'pills', 'navigation'] },
          { label: 'Offcanvas', href: '/components/bootstrap/offcanvas', description: 'Slide-over side drawers for filters, menus, and detail panes.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['drawer', 'panel', 'sidebar', 'slide'] },
          { label: 'Pagination', href: '/components/bootstrap/pagination', description: 'Page navigation controls for tables and multi-page lists.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['pages', 'pager', 'next', 'prev'] },
          { label: 'Placeholders', href: '/components/bootstrap/placeholders', description: 'Skeleton loading states that match final content layout.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['skeleton', 'loading', 'shimmer'] },
          { label: 'Popovers', href: '/components/bootstrap/popovers', description: 'Rich contextual overlays anchored to interactive elements.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['overlay', 'hint', 'bubble'] },
          { label: 'Progress', href: '/components/bootstrap/progress', description: 'Determinate and striped progress bars for ongoing tasks.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['bar', 'loading', 'percent', 'meter'] },
          { label: 'Spinners', href: '/components/bootstrap/spinners', description: 'Inline and overlay loading indicators for async operations.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['loader', 'busy', 'loading'] },
          { label: 'Statuses', href: '/components/bootstrap/statuses', description: 'Voyadores status dots and semantic state indicators.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['state', 'indicator', 'dot', 'active', 'pending'] },
          { label: 'Tables', href: '/components/bootstrap/tables', description: 'Styled data tables with striped, hover, bordered, and responsive modes.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['data', 'grid', 'rows', 'columns', 'striped'] },
          { label: 'Toasts', href: '/components/bootstrap/toasts', description: 'Lightweight push notifications positioned cleanly in the viewport.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['snackbar', 'notification', 'alert', 'push'] },
          { label: 'Tooltips', href: '/components/bootstrap/tooltips', description: 'Compact hover and focus hints for controls and icons.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['hint', 'hover', 'label'] },
          { label: 'Validation', href: '/components/bootstrap/validation', description: 'Bootstrap client and server validation feedback styles.', section: 'Components', group: 'Bootstrap', subgroup: 'Bootstrap', keywords: ['error', 'valid', 'invalid', 'feedback', 'form'] },
        ],
      },
      {
        id: 'grp-others',
        label: 'Others',
        items: [
          { label: 'Dropzone', href: '/components/dropzone', description: 'Drag-and-drop file upload zone with previews and progress.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['upload', 'drag', 'drop', 'files'] },
          { label: 'File Upload', href: '/components/file-upload', description: 'Integrated Voyadores file upload control and constraints.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['attachment', 'upload', 'document'] },
          { label: 'File Viewer', href: '/components/file-viewer', description: 'Inline and dialog viewer for PDF, image, and CSV files.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['preview', 'pdf', 'csv', 'image'] },
          { label: 'Form Validation', href: '/components/form-validation', description: 'jQuery Validation integration and error messaging rules.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['validate', 'rules', 'jquery', 'errors'] },
          { label: 'Highcharts', href: '/components/highcharts', description: 'Themed charts, graphs, and dashboards using Highcharts.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['chart', 'graph', 'analytics', 'data viz'] },
          { label: 'Mask', href: '/components/mask', description: 'Formatted input masks for TIN, phone, currency, and dates.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['input mask', 'format', 'phone', 'tin'] },
          { label: 'Moment', href: '/components/moment', description: 'Date parsing, formatting, and timezone helpers (UTC+8).', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['date', 'time', 'timezone', 'format'] },
          { label: 'Noty', href: '/components/noty', description: 'Global toast and confirmation notification banners via Noty.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['toast', 'notify', 'alert', 'message'] },
          { label: 'Numeral', href: '/components/numeral', description: 'Number and PHP currency formatting utilities.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['number', 'currency', 'peso', 'format'] },
          { label: 'Repeater', href: '/components/repeater', description: 'Dynamic repeatable form rows for line items and entries.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['dynamic rows', 'form', 'list'] },
          { label: 'Selectize', href: '/components/selectize', description: 'Searchable dropdowns, tagging, and async option pickers.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['select', 'autocomplete', 'tags', 'combobox'] },
          { label: 'Summernote', href: '/components/summernote', description: 'WYSIWYG rich text editor styled for Voyadores forms.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['editor', 'wysiwyg', 'rich text', 'html'] },
          { label: 'Table Control', href: '/components/table', description: 'Data table control with filtering, sorting, and pagination.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['datatable', 'sort', 'filter', 'pagination'] },
          { label: 'Template Editor', href: '/components/template-editor', description: 'Merge-field template designer for printable documents.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['template', 'document', 'print', 'editor'] },
          { label: 'Treeview', href: '/components/treeview', description: 'Hierarchical tree picker for accounts, org units, and bins.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['tree', 'hierarchy', 'folder', 'nested'] },
          { label: 'Wizard Form', href: '/components/wizard-form', description: 'Multi-step guided form flows with validation per step.', section: 'Components', group: 'Others', subgroup: 'Others', keywords: ['stepper', 'multi-step', 'wizard', 'flow'] },
        ],
      },
    ],
  },
  {
    id: 'grp-docs',
    label: 'Documentation',
    sectionKey: 'docs',
    subgroups: [
      {
        id: 'grp-docs-shell',
        label: 'App Shell',
        items: [
          { label: 'Browser & TZ Detection', href: '/docs/detection', description: 'Client browser capability and UTC+8 timezone detection module.', section: 'Documentation', group: 'App Shell', subgroup: 'App Shell', keywords: ['browser', 'timezone', 'detection'] },
          { label: 'Menu Web', href: '/docs/menu-web', description: 'Application sidebar, menu tree, and navigation shell API.', section: 'Documentation', group: 'App Shell', subgroup: 'App Shell', keywords: ['menu', 'sidebar', 'nav', 'shell'] },
          { label: 'Theme Picker', href: '/docs/theme-picker', description: 'Light, dark, and system theme switching helper (`data-bs-theme`).', section: 'Documentation', group: 'App Shell', subgroup: 'App Shell', keywords: ['theme', 'dark mode', 'light mode'] },
        ],
      },
      {
        id: 'grp-docs-modules',
        label: 'Modules',
        items: [
          { label: 'Default URL', href: '/docs/default-url', description: 'Default landing route resolution and redirect handling.', section: 'Documentation', group: 'Modules', subgroup: 'Modules', keywords: ['url', 'redirect', 'default'] },
          { label: 'Feature Onboarding', href: '/docs/feature-onboarding', description: 'Guided spotlight tours introducing new product capabilities.', section: 'Documentation', group: 'Modules', subgroup: 'Modules', keywords: ['tour', 'spotlight', 'onboarding'] },
          { label: 'Notifications', href: '/docs/notifications', description: 'In-app notification feed, badge counts, and read state.', section: 'Documentation', group: 'Modules', subgroup: 'Modules', keywords: ['alerts', 'feed', 'unread'] },
          { label: 'Quick Links', href: '/docs/quicklinks', description: 'Customizable shortcut links for frequent user workflows.', section: 'Documentation', group: 'Modules', subgroup: 'Modules', keywords: ['shortcuts', 'favorites', 'links'] },
          { label: 'User Onboarding', href: '/docs/user-onboarding', description: 'First-run welcome checklist and onboarding flow.', section: 'Documentation', group: 'Modules', subgroup: 'Modules', keywords: ['welcome', 'setup', 'checklist'] },
          { label: 'Visual Indicator', href: '/docs/visual-indicator', description: 'Contextual badges and visual cues for pending items.', section: 'Documentation', group: 'Modules', subgroup: 'Modules', keywords: ['dot', 'indicator', 'status'] },
        ],
      },
      {
        id: 'grp-docs-utilities',
        label: 'Utilities',
        items: [
          { label: 'Browser Storage', href: '/docs/browser-storage', description: 'Safe localStorage and sessionStorage wrapper API.', section: 'Documentation', group: 'Utilities', subgroup: 'Utilities', keywords: ['storage', 'cache', 'localStorage'] },
          { label: 'DateTime Picker', href: '/docs/datetime-picker', description: 'Localized date and time picker plugin configuration.', section: 'Documentation', group: 'Utilities', subgroup: 'Utilities', keywords: ['date', 'time', 'calendar', 'picker'] },
          { label: 'Request & URI', href: '/docs/request-and-uri', description: 'AJAX request wrapper, headers, and URI builder utilities.', section: 'Documentation', group: 'Utilities', subgroup: 'Utilities', keywords: ['http', 'fetch', 'ajax', 'uri', 'api'] },
          { label: 'ViewModelBase', href: '/docs/view-model', description: 'Base class pattern for Voyadores front-end view models.', section: 'Documentation', group: 'Utilities', subgroup: 'Utilities', keywords: ['mvvm', 'class', 'state', 'viewmodel'] },
        ],
      },
      {
        id: 'grp-docs-plugins',
        label: 'Plugins',
        items: [
          { label: 'Action Button Manager', href: '/docs/action-button-manager', description: 'Dynamic toolbar action state and permission manager.', section: 'Documentation', group: 'Plugins', subgroup: 'Plugins', keywords: ['toolbar', 'actions', 'buttons', 'permissions'] },
          { label: 'Currency Picker', href: '/docs/currency-picker', description: 'Multi-currency selector with symbols and exchange rates.', section: 'Documentation', group: 'Plugins', subgroup: 'Plugins', keywords: ['currency', 'money', 'php', 'usd'] },
          { label: 'File Template Editor', href: '/docs/file-template-editor', description: 'Template editor plugin for downloadable document files.', section: 'Documentation', group: 'Plugins', subgroup: 'Plugins', keywords: ['file', 'template', 'export'] },
          { label: 'Repeater', href: '/docs/repeater', description: 'JavaScript API documentation for the Repeater plugin.', section: 'Documentation', group: 'Plugins', subgroup: 'Plugins', keywords: ['repeater', 'rows', 'api'] },
          { label: 'Table Control', href: '/docs/table-plugin', description: 'Plugin API for server-side sorting, filtering, and exports.', section: 'Documentation', group: 'Plugins', subgroup: 'Plugins', keywords: ['table', 'plugin', 'api', 'grid'] },
          { label: 'Template Editor', href: '/docs/template-editor', description: 'JavaScript API for rich document template editing.', section: 'Documentation', group: 'Plugins', subgroup: 'Plugins', keywords: ['template', 'editor', 'api'] },
          { label: 'Treeview', href: '/docs/treeview', description: 'Plugin API for hierarchical tree selection and search.', section: 'Documentation', group: 'Plugins', subgroup: 'Plugins', keywords: ['treeview', 'api', 'nodes'] },
          { label: 'Wizard Form', href: '/docs/wizard-form', description: 'Plugin API for step transitions and validation hooks.', section: 'Documentation', group: 'Plugins', subgroup: 'Plugins', keywords: ['wizard', 'steps', 'api'] },
        ],
      },
      {
        id: 'grp-docs-seo',
        label: 'SEO',
        items: [
          { label: 'Open Graph', href: '/docs/seo/open-graph', description: 'Social preview meta tags for Facebook, LinkedIn, and Slack.', section: 'Documentation', group: 'SEO', subgroup: 'SEO', keywords: ['og', 'meta', 'social', 'preview'] },
          { label: 'X (Twitter) Cards', href: '/docs/seo/twitter-cards', description: 'Summary and large-image card tags for X shares.', section: 'Documentation', group: 'SEO', subgroup: 'SEO', keywords: ['twitter', 'x', 'card', 'meta'] },
          { label: 'UTM Parameters', href: '/docs/seo/utm', description: 'Campaign attribution naming standards for marketing URLs.', section: 'Documentation', group: 'SEO', subgroup: 'SEO', keywords: ['utm', 'analytics', 'campaign', 'tracking'] },
        ],
      },
    ],
  },
];

// Additional routable pages present in src/pages/ outside primary sidebar tree
export const EXTRA_PAGES: NavItem[] = [
  {
    label: 'Components Overview',
    href: '/components',
    description: 'Browse all 44 Bootstrap and Voyadores UI components in one directory.',
    badge: '44',
    section: 'Components',
    group: 'Overview',
    keywords: ['components', 'hub', 'directory', 'catalog', 'ui'],
  },
  {
    label: 'Documentation Overview',
    href: '/documentation',
    description: 'Technical guides for the App Shell, Modules, Utilities, Plugins, and SEO.',
    badge: '24',
    section: 'Documentation',
    group: 'Overview',
    keywords: ['docs', 'documentation', 'hub', 'api', 'modules'],
  },
  {
    label: 'CDN Files & Resources',
    href: '/resources',
    description: 'Hosted CSS, JavaScript bundles, fonts, and Voyadores Icon CDN assets.',
    section: 'Get Started',
    group: 'Develop',
    keywords: ['cdn', 'resources', 'assets', 'bundles', 'css', 'js', 'download'],
  },
  {
    label: 'Figma Files',
    href: '/get-started/design/figma',
    description: 'Links to official Voyadores Design System and marketing Figma files.',
    section: 'Get Started',
    group: 'Design',
    keywords: ['figma', 'files', 'design system', 'social media'],
  },
];

/** Ordered sequential reading list for Prev/Next navigation */
export function getOrderedNavItems(): NavItem[] {
  const seen = new Set<string>();
  const out: NavItem[] = [];
  const push = (item: NavItem) => {
    const p = normalizePath(item.href);
    if (!seen.has(p)) {
      seen.add(p);
      out.push(item);
    }
  };
  DESIGN_SYSTEM_LINKS.forEach(push);
  SIDEBAR_GROUPS.forEach((grp) => {
    if (grp.items) grp.items.forEach(push);
    if (grp.subgroups) {
      grp.subgroups.forEach((sub) => sub.items.forEach(push));
    }
  });
  return out;
}

export const ALL_ORDERED_PAGES: NavItem[] = getOrderedNavItems();

/** Full search index covering every routable page in src/pages/ + docs/*.md */
export const SEARCH_INDEX: NavItem[] = (() => {
  const seen = new Set<string>();
  const out: NavItem[] = [];
  const push = (item: NavItem) => {
    const p = normalizePath(item.href);
    if (!seen.has(p)) {
      seen.add(p);
      out.push(item);
    }
  };
  // Place hub pages near top for discoverability
  EXTRA_PAGES.slice(0, 3).forEach(push);
  ALL_ORDERED_PAGES.forEach(push);
  EXTRA_PAGES.slice(3).forEach(push);
  return out;
})();

const POPULAR_HREFS = [
  '/introduction',
  '/color',
  '/typography',
  '/components',
  '/components/bootstrap/buttons',
  '/components/bootstrap/tables',
  '/iconography',
  '/get-started/develop/developer-setup',
];

export const POPULAR_PAGES: NavItem[] = POPULAR_HREFS
  .map((href) => SEARCH_INDEX.find((p) => p.href === href))
  .filter((p): p is NavItem => Boolean(p));

export function resolveActiveTopTab(pathname: string, activeSection?: string): string {
  const p = normalizePath(pathname);
  if (p === '/') return '';

  // Specific route overrides (e.g., breakpoints & spacing live under /components/bootstrap/* but belong to Foundations)
  if (
    p === '/color' ||
    p === '/typography' ||
    p === '/logo' ||
    p === '/images' ||
    p === '/get-started/design/accessibility' ||
    p === '/components/bootstrap/breakpoints' ||
    p === '/components/bootstrap/spacing'
  ) {
    return 'foundations';
  }
  if (
    p === '/language-and-grammar' ||
    p === '/iconography' ||
    p === '/illustrations'
  ) {
    return 'content';
  }
  if (p === '/components' || p.startsWith('/components/')) {
    return 'components';
  }
  if (p === '/documentation' || p.startsWith('/docs/')) {
    return 'docs';
  }
  if (
    p === '/introduction' ||
    p === '/strategy' ||
    p === '/figma-libraries' ||
    p === '/resources' ||
    p.startsWith('/get-started/')
  ) {
    return 'get-started';
  }

  // Fallback to explicit activeSection prop
  switch (activeSection) {
    case 'color':
    case 'typography':
    case 'logo':
    case 'images':
    case 'foundations':
      return 'foundations';
    case 'language-and-grammar':
    case 'icons':
    case 'content':
      return 'content';
    case 'components':
      return 'components';
    case 'docs':
      return 'docs';
    case 'introduction':
    case 'strategy':
    case 'resources':
    case 'get-started':
      return 'get-started';
    default:
      return '';
  }
}

export function findPageByPath(pathname: string): NavItem | undefined {
  const p = normalizePath(pathname);
  return SEARCH_INDEX.find((item) => normalizePath(item.href) === p);
}

export function getBreadcrumbs(pathname: string): { label: string; href?: string }[] {
  const p = normalizePath(pathname);
  if (p === '/') return [{ label: 'Home' }];

  const entry = findPageByPath(p);
  const crumbs: { label: string; href?: string }[] = [{ label: 'Home', href: '/' }];
  if (!entry) return crumbs;

  const sectionHrefMap: Record<string, string> = {
    'Get Started': '/introduction',
    Foundations: '/color',
    Content: '/language-and-grammar',
    Components: '/components',
    Documentation: '/documentation',
  };

  if (entry.section && entry.section !== 'Overview') {
    const secHref = sectionHrefMap[entry.section];
    // Avoid duplicating section when current page IS the section hub
    if (secHref && normalizePath(secHref) !== p) {
      crumbs.push({ label: entry.section, href: secHref });
    }
  }

  if (
    entry.subgroup &&
    entry.subgroup !== entry.section &&
    entry.subgroup !== entry.label
  ) {
    crumbs.push({ label: entry.subgroup });
  }

  crumbs.push({ label: entry.label });
  return crumbs;
}

export function getPrevNext(pathname: string): { prev: NavItem | null; next: NavItem | null } {
  const p = normalizePath(pathname);
  if (p === '/') return { prev: null, next: null };

  // Exclude home from sequential "Previous" on /introduction? Keep it clean & natural.
  const idx = ALL_ORDERED_PAGES.findIndex((item) => normalizePath(item.href) === p);
  if (idx === -1) return { prev: null, next: null };

  const prev = idx > 1 ? ALL_ORDERED_PAGES[idx - 1] : null;
  const next = idx < ALL_ORDERED_PAGES.length - 1 ? ALL_ORDERED_PAGES[idx + 1] : null;
  return { prev, next };
}
