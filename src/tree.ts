// ─── Static tree ──────────────────────────────────────────────────────────────

export interface Node {
  id: string;
  name: string;
  isFile: boolean;
  parent: string | null;
}

export const NODES: Node[] = [
  // ── root ──────────────────────────────────────────────────────────────────
  { id: 'root',            name: '.',                    isFile: false, parent: null },
  { id: 'pkg',             name: 'package.json',         isFile: true,  parent: 'root' },
  { id: 'tsconfig',        name: 'tsconfig.json',        isFile: true,  parent: 'root' },
  { id: 'readme',          name: 'README.md',            isFile: true,  parent: 'root' },
  { id: 'envfile',         name: '.env',                 isFile: true,  parent: 'root' },

  // ── src ───────────────────────────────────────────────────────────────────
  { id: 'src',             name: 'src',                  isFile: false, parent: 'root' },
  { id: 'src_main',        name: 'main.tsx',             isFile: true,  parent: 'src' },
  { id: 'src_app',         name: 'App.tsx',              isFile: true,  parent: 'src' },
  { id: 'src_idx',         name: 'index.ts',             isFile: true,  parent: 'src' },

  // ── src/components ────────────────────────────────────────────────────────
  { id: 'components',      name: 'components',           isFile: false, parent: 'src' },
  { id: 'ui',              name: 'ui',                   isFile: false, parent: 'components' },
  { id: 'layout',          name: 'layout',               isFile: false, parent: 'components' },
  { id: 'forms',           name: 'forms',                isFile: false, parent: 'components' },
  { id: 'charts',          name: 'charts',               isFile: false, parent: 'components' },
  { id: 'modals',          name: 'modals',               isFile: false, parent: 'components' },
  { id: 'tables',          name: 'tables',               isFile: false, parent: 'components' },

  { id: 'ui_btn',          name: 'Button.tsx',           isFile: true,  parent: 'ui' },
  { id: 'ui_inp',          name: 'Input.tsx',            isFile: true,  parent: 'ui' },
  { id: 'ui_badge',        name: 'Badge.tsx',            isFile: true,  parent: 'ui' },
  { id: 'ui_tooltip',      name: 'Tooltip.tsx',          isFile: true,  parent: 'ui' },
  { id: 'ui_spinner',      name: 'Spinner.tsx',          isFile: true,  parent: 'ui' },
  { id: 'ui_avatar',       name: 'Avatar.tsx',           isFile: true,  parent: 'ui' },
  { id: 'ui_tag',          name: 'Tag.tsx',              isFile: true,  parent: 'ui' },
  { id: 'ui_card',         name: 'Card.tsx',             isFile: true,  parent: 'ui' },
  { id: 'ui_divider',      name: 'Divider.tsx',          isFile: true,  parent: 'ui' },

  { id: 'lay_nav',         name: 'Navbar.tsx',           isFile: true,  parent: 'layout' },
  { id: 'lay_sidebar',     name: 'Sidebar.tsx',          isFile: true,  parent: 'layout' },
  { id: 'lay_footer',      name: 'Footer.tsx',           isFile: true,  parent: 'layout' },
  { id: 'lay_header',      name: 'Header.tsx',           isFile: true,  parent: 'layout' },
  { id: 'lay_page',        name: 'PageLayout.tsx',       isFile: true,  parent: 'layout' },

  { id: 'frm_login',       name: 'LoginForm.tsx',        isFile: true,  parent: 'forms' },
  { id: 'frm_signup',      name: 'SignupForm.tsx',       isFile: true,  parent: 'forms' },
  { id: 'frm_search',      name: 'SearchForm.tsx',       isFile: true,  parent: 'forms' },
  { id: 'frm_settings',    name: 'SettingsForm.tsx',     isFile: true,  parent: 'forms' },
  { id: 'frm_profile',     name: 'ProfileForm.tsx',      isFile: true,  parent: 'forms' },
  { id: 'frm_upload',      name: 'UploadForm.tsx',       isFile: true,  parent: 'forms' },

  { id: 'ch_line',         name: 'LineChart.tsx',        isFile: true,  parent: 'charts' },
  { id: 'ch_bar',          name: 'BarChart.tsx',         isFile: true,  parent: 'charts' },
  { id: 'ch_pie',          name: 'PieChart.tsx',         isFile: true,  parent: 'charts' },
  { id: 'ch_area',         name: 'AreaChart.tsx',        isFile: true,  parent: 'charts' },
  { id: 'ch_scatter',      name: 'ScatterChart.tsx',     isFile: true,  parent: 'charts' },

  { id: 'md_confirm',      name: 'ConfirmModal.tsx',     isFile: true,  parent: 'modals' },
  { id: 'md_alert',        name: 'AlertModal.tsx',       isFile: true,  parent: 'modals' },
  { id: 'md_image',        name: 'ImageModal.tsx',       isFile: true,  parent: 'modals' },
  { id: 'md_share',        name: 'ShareModal.tsx',       isFile: true,  parent: 'modals' },

  { id: 'tbl_data',        name: 'DataTable.tsx',        isFile: true,  parent: 'tables' },
  { id: 'tbl_sort',        name: 'SortableTable.tsx',    isFile: true,  parent: 'tables' },
  { id: 'tbl_virt',        name: 'VirtualTable.tsx',     isFile: true,  parent: 'tables' },

  // ── src/pages ─────────────────────────────────────────────────────────────
  { id: 'pages',           name: 'pages',                isFile: false, parent: 'src' },
  { id: 'pg_home',         name: 'Home.tsx',             isFile: true,  parent: 'pages' },
  { id: 'pg_dash',         name: 'Dashboard.tsx',        isFile: true,  parent: 'pages' },
  { id: 'pg_profile',      name: 'Profile.tsx',          isFile: true,  parent: 'pages' },
  { id: 'pg_settings',     name: 'Settings.tsx',         isFile: true,  parent: 'pages' },
  { id: 'pg_login',        name: 'Login.tsx',            isFile: true,  parent: 'pages' },
  { id: 'pg_signup',       name: 'Signup.tsx',           isFile: true,  parent: 'pages' },
  { id: 'pg_404',          name: '404.tsx',              isFile: true,  parent: 'pages' },
  { id: 'pg_analytics',    name: 'Analytics.tsx',        isFile: true,  parent: 'pages' },

  // ── src/hooks ─────────────────────────────────────────────────────────────
  { id: 'hooks',           name: 'hooks',                isFile: false, parent: 'src' },
  { id: 'hk_auth',         name: 'useAuth.ts',           isFile: true,  parent: 'hooks' },
  { id: 'hk_api',          name: 'useApi.ts',            isFile: true,  parent: 'hooks' },
  { id: 'hk_form',         name: 'useForm.ts',           isFile: true,  parent: 'hooks' },
  { id: 'hk_theme',        name: 'useTheme.ts',          isFile: true,  parent: 'hooks' },
  { id: 'hk_modal',        name: 'useModal.ts',          isFile: true,  parent: 'hooks' },
  { id: 'hk_debounce',     name: 'useDebounce.ts',       isFile: true,  parent: 'hooks' },
  { id: 'hk_socket',       name: 'useSocket.ts',         isFile: true,  parent: 'hooks' },
  { id: 'hk_scroll',       name: 'useScroll.ts',         isFile: true,  parent: 'hooks' },
  { id: 'hk_media',        name: 'useMediaQuery.ts',     isFile: true,  parent: 'hooks' },
  { id: 'hk_clipboard',    name: 'useClipboard.ts',      isFile: true,  parent: 'hooks' },

  // ── src/utils ─────────────────────────────────────────────────────────────
  { id: 'utils',           name: 'utils',                isFile: false, parent: 'src' },
  { id: 'ut_fmt',          name: 'format.ts',            isFile: true,  parent: 'utils' },
  { id: 'ut_hlp',          name: 'helpers.ts',           isFile: true,  parent: 'utils' },
  { id: 'ut_valid',        name: 'validate.ts',          isFile: true,  parent: 'utils' },
  { id: 'ut_date',         name: 'date.ts',              isFile: true,  parent: 'utils' },
  { id: 'ut_crypto',       name: 'crypto.ts',            isFile: true,  parent: 'utils' },
  { id: 'ut_storage',      name: 'storage.ts',           isFile: true,  parent: 'utils' },
  { id: 'ut_logger',       name: 'logger.ts',            isFile: true,  parent: 'utils' },
  { id: 'ut_url',          name: 'url.ts',               isFile: true,  parent: 'utils' },
  { id: 'ut_color',        name: 'color.ts',             isFile: true,  parent: 'utils' },

  // ── src/store ─────────────────────────────────────────────────────────────
  { id: 'store',           name: 'store',                isFile: false, parent: 'src' },
  { id: 'store_idx',       name: 'index.ts',             isFile: true,  parent: 'store' },
  { id: 'actions',         name: 'actions',              isFile: false, parent: 'store' },
  { id: 'reducers',        name: 'reducers',             isFile: false, parent: 'store' },
  { id: 'selectors',       name: 'selectors',            isFile: false, parent: 'store' },
  { id: 'middleware',      name: 'middleware',           isFile: false, parent: 'store' },

  { id: 'act_auth',        name: 'auth.ts',              isFile: true,  parent: 'actions' },
  { id: 'act_ui',          name: 'ui.ts',                isFile: true,  parent: 'actions' },
  { id: 'act_data',        name: 'data.ts',              isFile: true,  parent: 'actions' },
  { id: 'act_notif',       name: 'notifications.ts',     isFile: true,  parent: 'actions' },
  { id: 'act_user',        name: 'user.ts',              isFile: true,  parent: 'actions' },

  { id: 'red_auth',        name: 'auth.ts',              isFile: true,  parent: 'reducers' },
  { id: 'red_ui',          name: 'ui.ts',                isFile: true,  parent: 'reducers' },
  { id: 'red_data',        name: 'data.ts',              isFile: true,  parent: 'reducers' },
  { id: 'red_notif',       name: 'notifications.ts',     isFile: true,  parent: 'reducers' },
  { id: 'red_user',        name: 'user.ts',              isFile: true,  parent: 'reducers' },

  { id: 'sel_auth',        name: 'auth.ts',              isFile: true,  parent: 'selectors' },
  { id: 'sel_ui',          name: 'ui.ts',                isFile: true,  parent: 'selectors' },
  { id: 'sel_data',        name: 'data.ts',              isFile: true,  parent: 'selectors' },
  { id: 'sel_user',        name: 'user.ts',              isFile: true,  parent: 'selectors' },

  { id: 'mw_logger',       name: 'logger.ts',            isFile: true,  parent: 'middleware' },
  { id: 'mw_auth',         name: 'auth.ts',              isFile: true,  parent: 'middleware' },
  { id: 'mw_error',        name: 'error.ts',             isFile: true,  parent: 'middleware' },

  // ── src/api ───────────────────────────────────────────────────────────────
  { id: 'api',             name: 'api',                  isFile: false, parent: 'src' },
  { id: 'api_client',      name: 'client.ts',            isFile: true,  parent: 'api' },
  { id: 'api_endpoints',   name: 'endpoints.ts',         isFile: true,  parent: 'api' },
  { id: 'api_intercept',   name: 'interceptors.ts',      isFile: true,  parent: 'api' },
  { id: 'api_types',       name: 'types.ts',             isFile: true,  parent: 'api' },
  { id: 'api_ws',          name: 'websocket.ts',         isFile: true,  parent: 'api' },
  { id: 'api_rest',        name: 'rest',                 isFile: false, parent: 'api' },
  { id: 'api_graphql',     name: 'graphql',              isFile: false, parent: 'api' },

  { id: 'rest_auth',       name: 'auth.ts',              isFile: true,  parent: 'api_rest' },
  { id: 'rest_user',       name: 'user.ts',              isFile: true,  parent: 'api_rest' },
  { id: 'rest_data',       name: 'data.ts',              isFile: true,  parent: 'api_rest' },
  { id: 'rest_upload',     name: 'upload.ts',            isFile: true,  parent: 'api_rest' },

  { id: 'gql_queries',     name: 'queries.ts',           isFile: true,  parent: 'api_graphql' },
  { id: 'gql_mutations',   name: 'mutations.ts',         isFile: true,  parent: 'api_graphql' },
  { id: 'gql_fragments',   name: 'fragments.ts',         isFile: true,  parent: 'api_graphql' },

  // ── src/styles ────────────────────────────────────────────────────────────
  { id: 'styles',          name: 'styles',               isFile: false, parent: 'src' },
  { id: 'sty_global',      name: 'global.css',           isFile: true,  parent: 'styles' },
  { id: 'sty_vars',        name: 'variables.css',        isFile: true,  parent: 'styles' },
  { id: 'sty_theme',       name: 'theme.css',            isFile: true,  parent: 'styles' },
  { id: 'sty_utils',       name: 'utils.css',            isFile: true,  parent: 'styles' },
  { id: 'sty_anim',        name: 'animations.css',       isFile: true,  parent: 'styles' },

  // ── src/types ─────────────────────────────────────────────────────────────
  { id: 'types',           name: 'types',                isFile: false, parent: 'src' },
  { id: 'ty_user',         name: 'user.ts',              isFile: true,  parent: 'types' },
  { id: 'ty_api',          name: 'api.ts',               isFile: true,  parent: 'types' },
  { id: 'ty_store',        name: 'store.ts',             isFile: true,  parent: 'types' },
  { id: 'ty_common',       name: 'common.ts',            isFile: true,  parent: 'types' },
  { id: 'ty_events',       name: 'events.ts',            isFile: true,  parent: 'types' },

  // ── src/services ──────────────────────────────────────────────────────────
  { id: 'services',        name: 'services',             isFile: false, parent: 'src' },
  { id: 'svc_auth',        name: 'auth',                 isFile: false, parent: 'services' },
  { id: 'svc_analytics',   name: 'analytics',            isFile: false, parent: 'services' },
  { id: 'svc_notify',      name: 'notifications',        isFile: false, parent: 'services' },
  { id: 'svc_storage',     name: 'storage',              isFile: false, parent: 'services' },

  { id: 'auth_svc',        name: 'AuthService.ts',       isFile: true,  parent: 'svc_auth' },
  { id: 'auth_jwt',        name: 'jwt.ts',               isFile: true,  parent: 'svc_auth' },
  { id: 'auth_oauth',      name: 'oauth.ts',             isFile: true,  parent: 'svc_auth' },
  { id: 'auth_session',    name: 'session.ts',           isFile: true,  parent: 'svc_auth' },

  { id: 'an_svc',          name: 'AnalyticsService.ts',  isFile: true,  parent: 'svc_analytics' },
  { id: 'an_events',       name: 'events.ts',            isFile: true,  parent: 'svc_analytics' },
  { id: 'an_track',        name: 'tracker.ts',           isFile: true,  parent: 'svc_analytics' },

  { id: 'ntf_svc',         name: 'NotifyService.ts',     isFile: true,  parent: 'svc_notify' },
  { id: 'ntf_push',        name: 'push.ts',              isFile: true,  parent: 'svc_notify' },
  { id: 'ntf_email',       name: 'email.ts',             isFile: true,  parent: 'svc_notify' },

  { id: 'sto_svc',         name: 'StorageService.ts',    isFile: true,  parent: 'svc_storage' },
  { id: 'sto_s3',          name: 's3.ts',                isFile: true,  parent: 'svc_storage' },
  { id: 'sto_local',       name: 'local.ts',             isFile: true,  parent: 'svc_storage' },

  // ── tests ─────────────────────────────────────────────────────────────────
  { id: 'tests',           name: 'tests',                isFile: false, parent: 'root' },
  { id: 'unit',            name: 'unit',                 isFile: false, parent: 'tests' },
  { id: 'e2e',             name: 'e2e',                  isFile: false, parent: 'tests' },
  { id: 'mocks',           name: 'mocks',                isFile: false, parent: 'tests' },
  { id: 'fixtures',        name: 'fixtures',             isFile: false, parent: 'tests' },
  { id: 'integration',     name: 'integration',          isFile: false, parent: 'tests' },

  { id: 'ut_btn',          name: 'Button.test.tsx',      isFile: true,  parent: 'unit' },
  { id: 'ut_hooks',        name: 'hooks.test.ts',        isFile: true,  parent: 'unit' },
  { id: 'ut_utils',        name: 'utils.test.ts',        isFile: true,  parent: 'unit' },
  { id: 'ut_store',        name: 'store.test.ts',        isFile: true,  parent: 'unit' },
  { id: 'ut_api',          name: 'api.test.ts',          isFile: true,  parent: 'unit' },
  { id: 'ut_forms',        name: 'forms.test.tsx',       isFile: true,  parent: 'unit' },
  { id: 'ut_services',     name: 'services.test.ts',     isFile: true,  parent: 'unit' },
  { id: 'ut_auth',         name: 'auth.test.ts',         isFile: true,  parent: 'unit' },

  { id: 'e2e_app',         name: 'app.test.ts',          isFile: true,  parent: 'e2e' },
  { id: 'e2e_flow',        name: 'flow.test.ts',         isFile: true,  parent: 'e2e' },
  { id: 'e2e_auth',        name: 'auth.flow.ts',         isFile: true,  parent: 'e2e' },
  { id: 'e2e_dash',        name: 'dashboard.flow.ts',    isFile: true,  parent: 'e2e' },
  { id: 'e2e_checkout',    name: 'checkout.flow.ts',     isFile: true,  parent: 'e2e' },

  { id: 'mk_api',          name: 'api.mock.ts',          isFile: true,  parent: 'mocks' },
  { id: 'mk_user',         name: 'user.mock.ts',         isFile: true,  parent: 'mocks' },
  { id: 'mk_store',        name: 'store.mock.ts',        isFile: true,  parent: 'mocks' },
  { id: 'mk_ws',           name: 'websocket.mock.ts',    isFile: true,  parent: 'mocks' },

  { id: 'fx_users',        name: 'users.json',           isFile: true,  parent: 'fixtures' },
  { id: 'fx_data',         name: 'data.json',            isFile: true,  parent: 'fixtures' },
  { id: 'fx_products',     name: 'products.json',        isFile: true,  parent: 'fixtures' },

  { id: 'int_api',         name: 'api.int.ts',           isFile: true,  parent: 'integration' },
  { id: 'int_db',          name: 'db.int.ts',            isFile: true,  parent: 'integration' },
  { id: 'int_auth',        name: 'auth.int.ts',          isFile: true,  parent: 'integration' },

  // ── docs ──────────────────────────────────────────────────────────────────
  { id: 'docs',            name: 'docs',                 isFile: false, parent: 'root' },
  { id: 'doc_api',         name: 'API.md',               isFile: true,  parent: 'docs' },
  { id: 'doc_guide',       name: 'guide.md',             isFile: true,  parent: 'docs' },
  { id: 'doc_contrib',     name: 'CONTRIBUTING.md',      isFile: true,  parent: 'docs' },
  { id: 'doc_arch',        name: 'ARCHITECTURE.md',      isFile: true,  parent: 'docs' },
  { id: 'doc_changelog',   name: 'CHANGELOG.md',         isFile: true,  parent: 'docs' },
  { id: 'doc_security',    name: 'SECURITY.md',          isFile: true,  parent: 'docs' },

  // ── infra ─────────────────────────────────────────────────────────────────
  { id: 'infra',           name: 'infra',                isFile: false, parent: 'root' },
  { id: 'docker',          name: 'docker',               isFile: false, parent: 'infra' },
  { id: 'k8s',             name: 'k8s',                  isFile: false, parent: 'infra' },
  { id: 'ci',              name: 'ci',                   isFile: false, parent: 'infra' },
  { id: 'terraform',       name: 'terraform',            isFile: false, parent: 'infra' },
  { id: 'monitoring',      name: 'monitoring',           isFile: false, parent: 'infra' },

  { id: 'dk_file',         name: 'Dockerfile',           isFile: true,  parent: 'docker' },
  { id: 'dk_compose',      name: 'docker-compose.yml',   isFile: true,  parent: 'docker' },
  { id: 'dk_ignore',       name: '.dockerignore',        isFile: true,  parent: 'docker' },
  { id: 'dk_nginx',        name: 'nginx.conf',           isFile: true,  parent: 'docker' },

  { id: 'k8s_deploy',      name: 'deployment.yaml',      isFile: true,  parent: 'k8s' },
  { id: 'k8s_svc',         name: 'service.yaml',         isFile: true,  parent: 'k8s' },
  { id: 'k8s_ingress',     name: 'ingress.yaml',         isFile: true,  parent: 'k8s' },
  { id: 'k8s_hpa',         name: 'hpa.yaml',             isFile: true,  parent: 'k8s' },
  { id: 'k8s_cm',          name: 'configmap.yaml',       isFile: true,  parent: 'k8s' },
  { id: 'k8s_secret',      name: 'secret.yaml',          isFile: true,  parent: 'k8s' },

  { id: 'ci_build',        name: 'build.yml',            isFile: true,  parent: 'ci' },
  { id: 'ci_release',      name: 'release.yml',          isFile: true,  parent: 'ci' },
  { id: 'ci_lint',         name: 'lint.yml',             isFile: true,  parent: 'ci' },
  { id: 'ci_test',         name: 'test.yml',             isFile: true,  parent: 'ci' },
  { id: 'ci_deploy',       name: 'deploy.yml',           isFile: true,  parent: 'ci' },

  { id: 'tf_main',         name: 'main.tf',              isFile: true,  parent: 'terraform' },
  { id: 'tf_vars',         name: 'variables.tf',         isFile: true,  parent: 'terraform' },
  { id: 'tf_out',          name: 'outputs.tf',           isFile: true,  parent: 'terraform' },
  { id: 'tf_modules',      name: 'modules',              isFile: false, parent: 'terraform' },
  { id: 'tf_mod_vpc',      name: 'vpc.tf',               isFile: true,  parent: 'tf_modules' },
  { id: 'tf_mod_eks',      name: 'eks.tf',               isFile: true,  parent: 'tf_modules' },
  { id: 'tf_mod_rds',      name: 'rds.tf',               isFile: true,  parent: 'tf_modules' },

  { id: 'mon_prom',        name: 'prometheus.yml',       isFile: true,  parent: 'monitoring' },
  { id: 'mon_grafana',     name: 'grafana.json',         isFile: true,  parent: 'monitoring' },
  { id: 'mon_alerts',      name: 'alerts.yml',           isFile: true,  parent: 'monitoring' },

  // ── build ─────────────────────────────────────────────────────────────────
  { id: 'build_cfg',       name: 'build',                isFile: false, parent: 'root' },
  { id: 'bld_webpack',     name: 'webpack.config.js',    isFile: true,  parent: 'build_cfg' },
  { id: 'bld_babel',       name: '.babelrc',             isFile: true,  parent: 'build_cfg' },
  { id: 'bld_eslint',      name: '.eslintrc.js',         isFile: true,  parent: 'build_cfg' },
  { id: 'bld_prettier',    name: '.prettierrc',          isFile: true,  parent: 'build_cfg' },
  { id: 'bld_jest',        name: 'jest.config.js',       isFile: true,  parent: 'build_cfg' },
  { id: 'bld_vite',        name: 'vite.config.ts',       isFile: true,  parent: 'build_cfg' },

  // ── scripts ───────────────────────────────────────────────────────────────
  { id: 'scripts',         name: 'scripts',              isFile: false, parent: 'root' },
  { id: 'sc_deploy',       name: 'deploy.sh',            isFile: true,  parent: 'scripts' },
  { id: 'sc_seed',         name: 'seed.ts',              isFile: true,  parent: 'scripts' },
  { id: 'sc_migrate',      name: 'migrate.ts',           isFile: true,  parent: 'scripts' },
  { id: 'sc_gentypes',     name: 'gen-types.ts',         isFile: true,  parent: 'scripts' },
  { id: 'sc_cleanup',      name: 'cleanup.sh',           isFile: true,  parent: 'scripts' },

  // ── database ──────────────────────────────────────────────────────────────
  { id: 'database',        name: 'database',             isFile: false, parent: 'root' },
  { id: 'db_migrations',   name: 'migrations',           isFile: false, parent: 'database' },
  { id: 'db_seeds',        name: 'seeds',                isFile: false, parent: 'database' },
  { id: 'db_schemas',      name: 'schemas',              isFile: false, parent: 'database' },

  { id: 'mig_001',         name: '001_init.sql',         isFile: true,  parent: 'db_migrations' },
  { id: 'mig_002',         name: '002_users.sql',        isFile: true,  parent: 'db_migrations' },
  { id: 'mig_003',         name: '003_auth.sql',         isFile: true,  parent: 'db_migrations' },
  { id: 'mig_004',         name: '004_data.sql',         isFile: true,  parent: 'db_migrations' },
  { id: 'mig_005',         name: '005_indexes.sql',      isFile: true,  parent: 'db_migrations' },

  { id: 'seed_users',      name: 'users.ts',             isFile: true,  parent: 'db_seeds' },
  { id: 'seed_data',       name: 'data.ts',              isFile: true,  parent: 'db_seeds' },
  { id: 'seed_config',     name: 'config.ts',            isFile: true,  parent: 'db_seeds' },

  { id: 'sch_user',        name: 'user.schema.ts',       isFile: true,  parent: 'db_schemas' },
  { id: 'sch_product',     name: 'product.schema.ts',    isFile: true,  parent: 'db_schemas' },
  { id: 'sch_order',       name: 'order.schema.ts',      isFile: true,  parent: 'db_schemas' },
  { id: 'sch_session',     name: 'session.schema.ts',    isFile: true,  parent: 'db_schemas' },
];

export function childrenOf(nodes: Node[]): Map<string, string[]> {
  const map = new Map<string, string[]>();
  for (const n of nodes) map.set(n.id, []);
  for (const n of nodes) if (n.parent) map.get(n.parent)!.push(n.id);
  return map;
}

export function buildFocusSet(id: string): Set<string> {
  const parentOf = new Map(NODES.map(n => [n.id, n.parent]));
  const kids = childrenOf(NODES);

  const focus = new Set<string>();
  let cur: string | null = id;
  while (cur) { focus.add(cur); cur = parentOf.get(cur) ?? null; }
  const queue = [...(kids.get(id) ?? [])];
  while (queue.length) {
    const next = queue.shift()!;
    focus.add(next);
    queue.push(...(kids.get(next) ?? []));
  }
  return focus;
}
