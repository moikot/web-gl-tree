// ─── Static tree ──────────────────────────────────────────────────────────────

export interface Node {
  id: string;
  name: string;
  isFile: boolean;
  parent: string | null;
}

export const NODES: Node[] = [
  { id: 'root',       name: '.',               isFile: false, parent: null },
  { id: 'src',        name: 'src',             isFile: false, parent: 'root' },
  { id: 'tests',      name: 'tests',           isFile: false, parent: 'root' },
  { id: 'docs',       name: 'docs',            isFile: false, parent: 'root' },
  { id: 'build',      name: 'build',           isFile: false, parent: 'root' },
  { id: 'scripts',    name: 'scripts',         isFile: false, parent: 'root' },
  { id: 'components', name: 'components',      isFile: false, parent: 'src' },
  { id: 'hooks',      name: 'hooks',           isFile: false, parent: 'src' },
  { id: 'utils',      name: 'utils',           isFile: false, parent: 'src' },
  { id: 'store',      name: 'store',           isFile: false, parent: 'src' },
  { id: 'api',        name: 'api',             isFile: false, parent: 'src' },
  { id: 'styles',     name: 'styles',          isFile: false, parent: 'src' },
  { id: 'unit',       name: 'unit',            isFile: false, parent: 'tests' },
  { id: 'e2e',        name: 'e2e',             isFile: false, parent: 'tests' },
  { id: 'mocks',      name: 'mocks',           isFile: false, parent: 'tests' },
  { id: 'actions',    name: 'actions',         isFile: false, parent: 'store' },
  { id: 'reducers',   name: 'reducers',        isFile: false, parent: 'store' },
  { id: 'btn',        name: 'Button.tsx',      isFile: true,  parent: 'components' },
  { id: 'inp',        name: 'Input.tsx',       isFile: true,  parent: 'components' },
  { id: 'mod',        name: 'Modal.tsx',       isFile: true,  parent: 'components' },
  { id: 'nav',        name: 'Navbar.tsx',      isFile: true,  parent: 'components' },
  { id: 'tbl',        name: 'Table.tsx',       isFile: true,  parent: 'components' },
  { id: 'card',       name: 'Card.tsx',        isFile: true,  parent: 'components' },
  { id: 'useAuth',    name: 'useAuth.ts',      isFile: true,  parent: 'hooks' },
  { id: 'useApi',     name: 'useApi.ts',       isFile: true,  parent: 'hooks' },
  { id: 'useForm',    name: 'useForm.ts',      isFile: true,  parent: 'hooks' },
  { id: 'useTheme',   name: 'useTheme.ts',     isFile: true,  parent: 'hooks' },
  { id: 'fmt',        name: 'format.ts',       isFile: true,  parent: 'utils' },
  { id: 'hlp',        name: 'helpers.ts',      isFile: true,  parent: 'utils' },
  { id: 'valid',      name: 'validate.ts',     isFile: true,  parent: 'utils' },
  { id: 'date',       name: 'date.ts',         isFile: true,  parent: 'utils' },
  { id: 'apiclient',  name: 'client.ts',       isFile: true,  parent: 'api' },
  { id: 'endpoints',  name: 'endpoints.ts',    isFile: true,  parent: 'api' },
  { id: 'types',      name: 'types.ts',        isFile: true,  parent: 'api' },
  { id: 'authAct',    name: 'auth.ts',         isFile: true,  parent: 'actions' },
  { id: 'uiAct',      name: 'ui.ts',           isFile: true,  parent: 'actions' },
  { id: 'authRed',    name: 'auth.ts',         isFile: true,  parent: 'reducers' },
  { id: 'uiRed',      name: 'ui.ts',           isFile: true,  parent: 'reducers' },
  { id: 'globalCss',  name: 'global.css',      isFile: true,  parent: 'styles' },
  { id: 'varCss',     name: 'variables.css',   isFile: true,  parent: 'styles' },
  { id: 'idx',        name: 'index.ts',        isFile: true,  parent: 'src' },
  { id: 'app',        name: 'App.tsx',         isFile: true,  parent: 'src' },
  { id: 'btest',      name: 'Button.test.tsx', isFile: true,  parent: 'unit' },
  { id: 'htest',      name: 'hooks.test.ts',   isFile: true,  parent: 'unit' },
  { id: 'utest',      name: 'utils.test.ts',   isFile: true,  parent: 'unit' },
  { id: 'atest',      name: 'app.test.ts',     isFile: true,  parent: 'e2e' },
  { id: 'flowtest',   name: 'flow.test.ts',    isFile: true,  parent: 'e2e' },
  { id: 'mockapi',    name: 'api.mock.ts',     isFile: true,  parent: 'mocks' },
  { id: 'mockuser',   name: 'user.mock.ts',    isFile: true,  parent: 'mocks' },
  { id: 'apidoc',     name: 'API.md',          isFile: true,  parent: 'docs' },
  { id: 'guide',      name: 'guide.md',        isFile: true,  parent: 'docs' },
  { id: 'contrib',    name: 'CONTRIBUTING.md', isFile: true,  parent: 'docs' },
  { id: 'webpack',    name: 'webpack.config.js', isFile: true, parent: 'build' },
  { id: 'babelrc',    name: '.babelrc',        isFile: true,  parent: 'build' },
  { id: 'deploy',     name: 'deploy.sh',       isFile: true,  parent: 'scripts' },
  { id: 'seed',       name: 'seed.ts',         isFile: true,  parent: 'scripts' },
  { id: 'pkg',        name: 'package.json',    isFile: true,  parent: 'root' },
  { id: 'tsconfig',   name: 'tsconfig.json',   isFile: true,  parent: 'root' },
  { id: 'readme',     name: 'README.md',       isFile: true,  parent: 'root' },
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
