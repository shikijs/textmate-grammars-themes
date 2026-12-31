import type { GrammarSource } from './scripts/grammars/types'

// @keep-sorted { "keys": ["name"] }
export const sourcesVSCode: GrammarSource[] = [
  {
    name: 'bat',
    aliases: ['batch', 'cmd'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/bat/syntaxes/batchfile.tmLanguage.json',
    categories: ['scripting'],
  },
  {
    name: 'bibtex',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/latex/syntaxes/Bibtex.tmLanguage.json',
    categories: ['markup'],
  },
  {
    name: 'c',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/cpp/syntaxes/c.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'c3',
    displayName: 'C3',
    source: 'https://github.com/c3lang/vscode-c3/blob/main/syntaxes/c3.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'cairo',
    displayName: 'Cairo',
    source: 'https://github.com/starkware-libs/cairo-lang/blob/master/src/starkware/cairo/lang/ide/vscode-cairo/syntaxes/cairo.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'chapel',
    displayName: 'Chapel',
    aliases: ['chpl'],
    source: 'https://github.com/chapel-lang/chapel-vscode/blob/main/syntaxes/chapel.tmLanguage.json',
    categories: ['general'],
    license: 'Apache-2.0',
    licenseUrl: 'https://raw.githubusercontent.com/chapel-lang/chapel-vscode/main/LICENSE',
  },
  {
    name: 'clojure',
    aliases: ['clj'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/clojure/syntaxes/clojure.tmLanguage.json',
    categories: ['general', 'lisp'],
  },
  {
    name: 'coffee',
    aliases: ['coffeescript'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/coffeescript/syntaxes/coffeescript.tmLanguage.json',
    categories: ['web', 'scripting', 'general'],
  },
  {
    name: 'coq',
    source: 'https://github.com/rocq-prover/vsrocq/blob/main/client/syntax/rocq.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'cpp',
    aliases: ['c++'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/cpp/syntaxes/cpp.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'csharp',
    aliases: ['c#', 'cs'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/csharp/syntaxes/csharp.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'css',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/css/syntaxes/css.tmLanguage.json',
    categories: ['web'],
    // TODO: Remove this once the CSS grammar supports the CSS Properties and Values API.
    patch: (grammar) => {
      const atRules = grammar.repository?.['at-rules']
      if (!atRules?.patterns) {
        throw new Error('Failed to find CSS `at-rules` patterns')
      }

      if (atRules.patterns.some((pattern: any) =>
        pattern.patterns?.some((nested: any) => nested.name === 'meta.at-rule.property.body.css'),
      )) {
        return
      }

      atRules.patterns.unshift({
        begin: '(?i)(?=@property(?:[\\s{;]|/\\*|$))',
        end: '(?<=})(?!\\G)',
        patterns: [
          {
            name: 'meta.at-rule.property.header.css',
            begin: '(?i)\\G(@)property',
            beginCaptures: {
              0: { name: 'keyword.control.at-rule.property.css' },
              1: { name: 'punctuation.definition.keyword.css' },
            },
            end: '(?=\\s*\\{)',
            patterns: [
              { include: '#comment-block' },
              { include: '#escapes' },
              {
                name: 'variable.parameter.property-name.css',
                match: '--[-A-Z_a-z[^\\x00-\\x7F]](?:[-0-9A-Z_a-z[^\\x00-\\x7F]]|\\\\(?:\\h{1,6}|.))*',
              },
            ],
          },
          {
            name: 'meta.at-rule.property.body.css',
            begin: '\\{',
            beginCaptures: {
              0: { name: 'punctuation.section.property.begin.bracket.curly.css' },
            },
            end: '}',
            endCaptures: {
              0: { name: 'punctuation.section.property.end.bracket.curly.css' },
            },
            patterns: [
              {
                name: 'meta.property.css',
                begin: '(?i)(?<![-\\w])(syntax|inherits|initial-value)(?=\\s*:)',
                beginCaptures: {
                  1: { name: 'meta.property-name.css support.type.property-name.css' },
                },
                end: '(?=;|})',
                patterns: [
                  {
                    begin: '(:)\\s*',
                    beginCaptures: {
                      1: { name: 'punctuation.separator.key-value.css' },
                    },
                    contentName: 'meta.property-value.css',
                    end: '(?=;|})',
                    patterns: [
                      { include: '#comment-block' },
                      {
                        name: 'constant.language.boolean.css',
                        match: '(?i)(?<![-\\w])(true|false)(?![-\\w])',
                      },
                      { include: '#property-values' },
                    ],
                  },
                ],
              },
              { include: '#rule-list-innards' },
              { include: '$self' },
            ],
          },
        ],
      })
    },
  },
  {
    name: 'dart',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/dart/syntaxes/dart.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'diff',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/diff/syntaxes/diff.tmLanguage.json',
    categories: ['utility'],
  },
  {
    name: 'docker',
    aliases: ['dockerfile'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/docker/syntaxes/docker.tmLanguage.json',
    categories: ['config'],
  },
  {
    name: 'fsharp',
    displayName: 'F#',
    aliases: ['f#', 'fs'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/fsharp/syntaxes/fsharp.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'git-commit',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/git-base/syntaxes/git-commit.tmLanguage.json',
    categories: ['utility'],
  },
  {
    name: 'git-rebase',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/git-base/syntaxes/git-rebase.tmLanguage.json',
    categories: ['utility'],
  },
  {
    name: 'go',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/go/syntaxes/go.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'groovy',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/groovy/syntaxes/groovy.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'handlebars',
    aliases: ['hbs'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/handlebars/syntaxes/Handlebars.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'hlsl',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/hlsl/syntaxes/hlsl.tmLanguage.json',
    categories: ['dsl'],
  },
  {
    name: 'html-derivative',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/html/syntaxes/html-derivative.tmLanguage.json',
    categories: ['web', 'markup'],
  },
  {
    name: 'html',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/html/syntaxes/html.tmLanguage.json',
    categories: ['web', 'markup'],
  },
  {
    name: 'hurl',
    source: 'https://github.com/nikeee/language-hurl/blob/main/grammars/hurl.tmlanguage.json',
    categories: ['web', 'utility'],
  },
  {
    name: 'ini',
    displayName: 'INI',
    aliases: ['properties'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/ini/syntaxes/ini.tmLanguage.json',
    categories: ['data'],
  },
  {
    name: 'java',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/java/syntaxes/java.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'javascript',
    displayName: 'JavaScript',
    aliases: ['js', 'cjs', 'mjs'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/javascript/syntaxes/JavaScript.tmLanguage.json',
    categories: ['web', 'scripting', 'general'],
  },
  {
    name: 'json',
    displayName: 'JSON',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/json/syntaxes/JSON.tmLanguage.json',
    categories: ['web', 'data'],
  },
  {
    name: 'jsonc',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/json/syntaxes/JSONC.tmLanguage.json',
    categories: ['web', 'data'],
  },
  {
    name: 'jsonl',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/json/syntaxes/JSONL.tmLanguage.json',
    categories: ['web', 'data'],
  },
  {
    name: 'jsx',
    displayName: 'JSX',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/javascript/syntaxes/JavaScriptReact.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'julia',
    aliases: ['jl'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/julia/syntaxes/julia.tmLanguage.json',
    categories: ['web', 'data'],
  },
  {
    name: 'latex',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/latex/syntaxes/LaTeX.tmLanguage.json',
    categories: ['markup'],
  },
  {
    name: 'less',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/less/syntaxes/less.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'llvm',
    source: 'https://github.com/llvm/llvm-project/blob/main/llvm/utils/vscode/llvm/syntaxes/ll.tmLanguage.yaml',
    categories: ['dsl'],
    // TODO: Remove this once the patch applied to the upstream grammar.
    // Comments from @slevithan:
    // `\x` is invalid in most regex flavors, but Oniguruma sometimes treats it the same as `\x00`, but in other cases it's buggy and does bad things.
    // The author would just need to change `\x` to any one of `\x00`, `\x0`, or `\0`.
    // In fact, it looks like the author made an error with this regex, because a word boundary `\b` would never match on the border of a null character.
    // From context, it's pretty clear they meant to use `\h` instead of `\x`.
    patch: (grammar) => {
      const pattern = (grammar.patterns as any[]).find(p => p.name === 'constant.numeric.float' && p.match === '\\b0x\\x+\\b')
      if (!pattern) {
        throw new Error('Failed to find llvm\'s `\\x` pattern')
      }
      pattern.match = '\\b0x\\h+\\b'
    },
  },
  {
    name: 'lua',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/lua/syntaxes/lua.tmLanguage.json',
    categories: ['scripting'],
  },
  {
    name: 'make',
    aliases: ['makefile'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/make/syntaxes/make.tmLanguage.json',
    categories: ['config'],
  },
  {
    name: 'markdown',
    aliases: ['md'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/markdown-basics/syntaxes/markdown.tmLanguage.json',
    categories: ['web', 'markup'],
  },
  {
    name: 'objective-c',
    aliases: ['objc'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/objective-c/syntaxes/objective-c.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'objective-cpp',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/objective-c/syntaxes/objective-c++.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'openscad',
    aliases: ['scad'],
    source: 'https://github.com/tbuser/openscad.tmbundle/blob/master/Syntaxes/OpenSCAD.tmLanguage',
    categories: ['dsl'],
  },
  {
    name: 'org',
    source: 'https://github.com/vscode-org-mode/vscode-org-mode/blob/develop/syntaxes/org.tmLanguage.json',
    categories: ['markup'],
  },
  {
    name: 'perl',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/perl/syntaxes/perl.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'php',
    displayName: 'PHP',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/php/syntaxes/php.tmLanguage.json',
    categories: ['general', 'web'],
  },
  {
    name: 'pkl',
    source: 'https://github.com/apple/pkl.tmbundle/blob/main/Syntaxes/pkl.tmLanguage',
    categories: ['data'],
  },
  {
    name: 'powershell',
    aliases: ['ps', 'ps1', 'pwsh'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/powershell/syntaxes/powershell.tmLanguage.json',
  },
  {
    name: 'pug',
    aliases: ['jade'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/pug/syntaxes/pug.tmLanguage.json',
    categories: ['web', 'markup'],
  },
  {
    name: 'python',
    displayName: 'Python',
    aliases: ['py'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/python/syntaxes/MagicPython.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'r',
    source: 'https://github.com/posit-dev/positron/blob/main/extensions/positron-r/syntaxes/r.tmGrammar.gen.json',
    categories: ['data'],
    license: 'MIT',
    licenseUrl: 'https://raw.githubusercontent.com/posit-dev/positron/refs/heads/main/extensions/positron-r/syntaxes/LICENSE.md',
  },
  {
    name: 'raku',
    displayName: 'Raku',
    aliases: ['perl6'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/perl/syntaxes/perl6.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'ron',
    displayName: 'RON',
    source: 'https://github.com/a5huynh/vscode-ron/blob/master/syntaxes/ron.tmGrammar.json',
    categories: ['data'],
  },
  {
    name: 'rosmsg',
    source: 'https://github.com/jtbandes/ros-tmlanguage/blob/main/ROS%20Interface.tmLanguage.yaml',
    categories: ['general'],
  },
  {
    name: 'rst',
    displayName: 'reStructuredText',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/restructuredtext/syntaxes/rst.tmLanguage.json',
    categories: ['markup'],
  },
  {
    name: 'ruby',
    aliases: ['rb'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/ruby/syntaxes/ruby.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'rust',
    aliases: ['rs'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/rust/syntaxes/rust.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'scss',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/scss/syntaxes/scss.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'shaderlab',
    aliases: ['shader'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/shaderlab/syntaxes/shaderlab.tmLanguage.json',
    categories: ['dsl'],
  },
  {
    name: 'shellscript',
    displayName: 'Shell',
    aliases: ['bash', 'sh', 'shell', 'zsh'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/shellscript/syntaxes/shell-unix-bash.tmLanguage.json',
    categories: ['scripting'],
  },
  {
    name: 'sql',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/sql/syntaxes/sql.tmLanguage.json',
    categories: ['dsl'],
  },
  {
    name: 'swift',
    source: 'https://github.com/jtbandes/swift-tmlanguage/blob/main/Swift.tmLanguage.yaml',
    categories: ['general'],
  },
  {
    name: 'tex',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/latex/syntaxes/TeX.tmLanguage.json',
    categories: ['markup'],
  },
  {
    name: 'tsv',
    displayName: 'TSV',
    source: 'https://github.com/mechatroner/vscode_rainbow_csv/blob/master/syntaxes/tsv.tmLanguage.json',
    categories: ['data'],
  },
  {
    name: 'tsx',
    displayName: 'TSX',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/typescript-basics/syntaxes/TypeScriptReact.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'typescript',
    aliases: ['ts', 'cts', 'mts'],
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/typescript-basics/syntaxes/TypeScript.tmLanguage.json',
    categories: ['web', 'scripting', 'general'],
  },
  {
    name: 'vb',
    displayName: 'Visual Basic',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/vb/syntaxes/asp-vb-net.tmLanguage.json',
    categories: ['general', 'scripting'],
  },
  {
    name: 'xml',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/xml/syntaxes/xml.tmLanguage.json',
    categories: ['markup', 'data'],
  },
  {
    name: 'xsl',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/xml/syntaxes/xsl.tmLanguage.json',
    categories: ['markup'],
  },
]

// @keep-sorted { "keys": ["name"] }
export const sourcesCommunity: GrammarSource[] = [
  {
    name: 'abap',
    source: 'https://github.com/pvl/abap.tmbundle/blob/master/Syntaxes/ABAP.tmLanguage',
  },
  {
    name: 'abnf',
    displayName: 'ABNF',
    source: 'https://github.com/Alhadis/language-grammars/blob/master/grammars/abnf.cson',
  },
  {
    name: 'actionscript-3',
    displayName: 'ActionScript',
    aliases: ['actionscript', 'as3'],
    source: 'https://github.com/BowlerHatLLC/vscode-as3mxml/blob/main/distribution/src/assembly/syntaxes/AS3.tmLanguage',
    categories: ['scripting'],
  },
  {
    name: 'ada',
    source: 'https://github.com/AdaCore/ada_language_server/blob/master/integration/vscode/ada/advanced/ada.tmLanguage.json',
  },
  {
    name: 'ahk',
    displayName: 'AutoHotkey',
    aliases: ['ahk1'],
    source: 'https://github.com/mark-wiemer/ahkpp/blob/main/language/ahk.tmLanguage.yaml',
    categories: ['scripting'],
    license: 'MIT',
    licenseUrl: 'https://raw.githubusercontent.com/mark-wiemer/ahkpp/main/license.md',
  },
  {
    name: 'ahk2',
    displayName: 'AutoHotkey2',
    source: 'https://github.com/thqby/vscode-autohotkey2-lsp/blob/main/syntaxes/ahk2.tmLanguage.json',
    categories: ['scripting'],
    license: 'GNU',
    licenseUrl: 'https://raw.githubusercontent.com/thqby/vscode-autohotkey2-lsp/main/LICENSE',
  },
  {
    name: 'al',
    displayName: 'AL',
    source: 'https://github.com/microsoft/AL/blob/master/grammar/alsyntax.tmlanguage',
    categories: ['general'],
    license: 'MIT',
    licenseUrl: 'https://raw.githubusercontent.com/microsoft/AL/master/LICENSE.TXT',
  },
  {
    name: 'apache',
    source: 'https://github.com/colinta/ApacheConf.tmLanguage/blob/main/ApacheConf.tmLanguage',
  },
  {
    name: 'apex',
    source: 'https://github.com/forcedotcom/apex-tmLanguage/blob/main/grammars/apex.tmLanguage',
  },
  {
    name: 'apl',
    displayName: 'APL',
    source: 'https://github.com/Alhadis/language-apl/blob/master/grammars/apl.cson',
  },
  {
    name: 'applescript',
    source: 'https://github.com/textmate/applescript.tmbundle/blob/master/Syntaxes/AppleScript.tmLanguage',
    categories: ['scripting'],
  },
  {
    name: 'ara',
    source: 'https://github.com/ara-lang/highlighting/blob/main/syntaxes/ara.json',
  },
  {
    name: 'asciidoc',
    aliases: ['adoc'],
    source: 'https://github.com/asciidoctor/asciidoctor-vscode/blob/main/syntaxes/asciidoc.tmLanguage.json',
    categories: ['markup'],
  },
  {
    name: 'asm',
    displayName: 'Assembly',
    source: 'https://github.com/13xforever/x86_64-assembly-vscode/blob/master/syntaxes/language-x86_64-assembly.tmLanguage',
  },
  {
    name: 'astro',
    source: 'https://github.com/withastro/astro/blob/main/packages/language-tools/vscode/syntaxes/astro.tmLanguage.src.yaml',
    categories: ['web'],
    license: 'MIT',
    licenseUrl: 'https://raw.githubusercontent.com/withastro/astro/main/packages/language-tools/vscode/LICENSE',
  },
  {
    name: 'awk',
    source: 'https://github.com/luggage66/vscode-awk/blob/master/syntaxes/awk.tmLanguage',
  },
  {
    name: 'ballerina',
    source: 'https://github.com/ballerina-platform/ballerina-grammar/blob/master/syntaxes/ballerina.tmLanguage',
  },
  {
    name: 'baml',
    displayName: 'BAML',
    source: 'https://github.com/BoundaryML/textMate-baml/blob/main/grammars/baml.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'beancount',
    source: 'https://github.com/Lencerf/vscode-beancount/blob/master/syntaxes/beancount.tmLanguage',
  },
  {
    name: 'berry',
    aliases: ['be'],
    source: 'https://github.com/berry-lang/berry/blob/master/tools/plugins/vscode/skiars.berry-1.2.0/syntaxes/berry.json',
  },
  {
    name: 'bicep',
    source: 'https://github.com/Azure/bicep/blob/main/src/textmate/bicep.tmlanguage',
  },
  {
    name: 'bird2',
    displayName: 'BIRD2 Configuration',
    aliases: ['bird'],
    source: 'https://github.com/bird-chinese-community/BIRD-tm-language-grammar/blob/main/grammars/bird2.tmLanguage.json',
    categories: ['config'],
  },
  {
    name: 'blade',
    source: 'https://github.com/laravel/vs-code-extension/blob/main/syntaxes/blade.tmLanguage.json',
    categories: ['web', 'markup'],
  },
  {
    name: 'bsl',
    displayName: '1C (Enterprise)',
    aliases: ['1c'],
    source: 'https://github.com/1c-syntax/vsc-language-1c-bsl/blob/master/syntaxes/1c.tmLanguage.json',
    categories: ['general', 'dsl'],
    license: 'MIT',
    licenseUrl: 'https://raw.githubusercontent.com/1c-syntax/vsc-language-1c-bsl/refs/heads/master/LICENSE.md',
  },
  {
    name: 'cadence',
    displayName: 'Cadence',
    aliases: ['cdc'],
    source: 'https://github.com/onflow/vscode-cadence/blob/master/extension/language/syntaxes/cadence.tmGrammar.json',
  },
  {
    name: 'cangjie',
    displayName: 'Cangjie',
    aliases: ['cj'],
    source: 'https://github.com/Zxilly/playground-cj/blob/master/src/grammars/Cangjie.tmLanguage.json',
    categories: ['general'],
    license: 'Apache-2.0',
    licenseUrl: 'https://raw.githubusercontent.com/Zxilly/playground-cj/master/LICENSE',
  },
  {
    name: 'clarity',
    displayName: 'Clarity',
    source: 'https://github.com/hirosystems/clarity.tmbundle/blob/main/Syntaxes/clarity.JSON-tmLanguage',
    // It calls itself "a LISP language":
    // https://github.com/clarity-lang/reference/blob/master/reference.md#design
    categories: ['lisp'],
  },
  {
    name: 'cmake',
    source: 'https://github.com/twxs/vs.language.cmake/blob/master/syntaxes/CMake.tmLanguage',
    categories: ['config'],
  },
  {
    name: 'cobol',
    source: 'https://github.com/spgennard/vscode_cobol/blob/main/syntaxes/COBOL.tmLanguage.json',
  },
  {
    name: 'codeowners',
    displayName: 'CODEOWNERS',
    source: 'https://github.com/jasonnutter/vscode-codeowners/blob/master/syntaxes/codeowners.tmLanguage.json',
  },
  {
    name: 'codeql',
    displayName: 'CodeQL',
    aliases: ['ql'],
    source: 'https://github.com/github/vscode-codeql/blob/main/syntaxes/ql.tmLanguage.json',
  },
  {
    name: 'common-lisp',
    displayName: 'Common Lisp',
    aliases: ['lisp'],
    source: 'https://github.com/qingpeng9802/vscode-common-lisp/blob/master/syntaxes/commonlisp.tmLanguage.json',
    categories: ['general', 'lisp'],
  },
  {
    name: 'crystal',
    source: 'https://github.com/crystal-lang-tools/vscode-crystal-lang/blob/master/syntaxes/crystal.json',
  },
  {
    name: 'csv',
    displayName: 'CSV',
    source: 'https://github.com/mechatroner/vscode_rainbow_csv/blob/master/syntaxes/csv.tmLanguage.json',
    categories: ['data'],
  },
  {
    name: 'cue',
    source: 'https://github.com/cue-lang/vscode-cue/blob/master/extension/syntaxes/cue.tmLanguage.json',
  },
  {
    name: 'cypher',
    aliases: ['cql'],
    source: 'https://github.com/adam-cowley/neo4j-vscode/blob/main/cypher/cypher.tmLanguage',
  },
  {
    name: 'd',
    source: 'https://github.com/Pure-D/code-d/blob/master/syntaxes/d.json',
  },
  {
    name: 'd2',
    displayName: 'D2',
    aliases: ['d2lang'],
    source: 'https://github.com/d2lang/d2-vscode/blob/master/syntaxes/d2.tmLanguage.json',
    categories: ['dsl'],
    license: 'BSD-3-Clause',
    licenseUrl: 'https://raw.githubusercontent.com/d2lang/d2-vscode/master/LICENSE.txt',
  },
  {
    name: 'dax',
    displayName: 'DAX',
    source: 'https://github.com/huyza/dax-language/blob/master/syntaxes/dax.grammer.json',
  },
  {
    name: 'desktop',
    source: 'https://github.com/nico-castell/desktop-file-support/blob/main/syntaxes/desktop.tmLanguage.json',
    categories: ['config'],
  },
  {
    name: 'dotenv',
    displayName: 'dotEnv',
    source: 'https://github.com/dotenv-org/dotenv-vscode/blob/master/syntaxes/dotenv.tmLanguage.json',
  },
  {
    name: 'dream-maker',
    source: 'https://github.com/gbasood/vscode-atomic-dreams/blob/master/syntaxes/dm.tmLanguage.json',
  },
  {
    name: 'edge',
    source: 'https://github.com/edge-js/edge-vscode/blob/main/syntaxes/edge.tmLanguage.json',
  },
  {
    name: 'elixir',
    source: 'https://github.com/expert-lsp/vscode-expert/blob/main/syntaxes/elixir.json',
  },
  {
    name: 'elm',
    source: 'https://github.com/elm-tooling/elm-language-client-vscode/blob/main/syntaxes/elm-syntax.json',
  },
  {
    name: 'emacs-lisp',
    aliases: ['elisp'],
    source: 'https://github.com/Alhadis/language-emacs-lisp/blob/master/grammars/emacs-lisp.cson',
    categories: ['lisp'],
  },
  {
    name: 'env-spec',
    displayName: '@env-spec',
    aliases: ['varlock'],
    source: 'https://github.com/dmno-dev/varlock/blob/main/packages/vscode-plugin/syntaxes/env-spec.tmLanguage.json',
    categories: ['config'],
  },
  {
    name: 'erb',
    displayName: 'ERB',
    source: 'https://github.com/textmate/ruby.tmbundle/blob/master/Syntaxes/HTML%20(Ruby%20-%20ERB).tmLanguage',
  },
  {
    name: 'erlang',
    aliases: ['erl'],
    source: 'https://github.com/erlang-ls/grammar/blob/main/Erlang.plist',
  },
  {
    name: 'fennel',
    source: 'https://github.com/kongeor/vsc-fennel/blob/master/syntaxes/fennel.tmLanguage.json',
    categories: ['lisp'],
  },
  {
    name: 'fish',
    displayName: 'Fish',
    source: 'https://github.com/bmalehorn/vscode-fish/blob/master/syntaxes/fish.tmLanguage.json',
    categories: ['scripting'],
  },
  {
    name: 'fluent',
    displayName: 'Fluent',
    aliases: ['ftl'],
    source: 'https://github.com/macabeus/vscode-fluent/blob/master/syntaxes/fluent.tmLanguage.json',
  },
  {
    name: 'fortran-fixed-form',
    displayName: 'Fortran (Fixed Form)',
    aliases: [
      'f',
      'for',
      'f77',
    ],
    source: 'https://github.com/fortran-lang/vscode-fortran-support/blob/main/syntaxes/fortran_fixed-form.tmLanguage.json',
  },
  {
    name: 'fortran-free-form',
    displayName: 'Fortran (Free Form)',
    aliases: [
      'f90',
      'f95',
      'f03',
      'f08',
      'f18',
    ],
    source: 'https://github.com/fortran-lang/vscode-fortran-support/blob/main/syntaxes/fortran_free-form.tmLanguage.json',
  },
  {
    name: 'gdresource',
    displayName: 'GDResource',
    aliases: ['tscn', 'tres'],
    source: 'https://github.com/godotengine/godot-vscode-plugin/blob/master/syntaxes/GDResource.tmLanguage.json',
  },
  {
    name: 'gdscript',
    aliases: ['gd'],
    source: 'https://github.com/godotengine/godot-vscode-plugin/blob/master/syntaxes/GDScript.tmLanguage.json',
  },
  {
    name: 'gdshader',
    source: 'https://github.com/godotengine/godot-vscode-plugin/blob/master/syntaxes/GDShader.tmLanguage.json',
  },
  {
    name: 'genie',
    source: 'https://github.com/vala-lang/vala-vscode/blob/master/syntaxes/genie.YAML-tmLanguage',
  },
  {
    name: 'gherkin',
    source: 'https://github.com/alexkrechik/VSCucumberAutoComplete/blob/master/syntaxes/feature.tmLanguage.json',
  },
  {
    name: 'gleam',
    source: 'https://github.com/gleam-lang/vscode-gleam/blob/main/syntaxes/gleam.tmLanguage.json',
  },
  {
    name: 'glimmer-js',
    aliases: ['gjs'],
    source: 'https://github.com/lifeart/vsc-ember-syntax/blob/master/syntaxes/source.gjs.json',
  },
  {
    name: 'glimmer-ts',
    aliases: ['gts'],
    source: 'https://github.com/lifeart/vsc-ember-syntax/blob/master/syntaxes/source.gts.json',
  },
  {
    name: 'glsl',
    source: 'https://github.com/polym0rph/GLSL.tmbundle/blob/master/Syntaxes/GLSL.tmLanguage',
  },
  {
    name: 'gn',
    displayName: 'GN',
    source: 'https://github.com/google/gn-language-server/blob/main/vscode-gn/syntaxes/gn.tmLanguage.json',
    categories: ['config'],
  },
  {
    name: 'gnuplot',
    displayName: 'Gnuplot',
    source: 'https://github.com/MarioSchwalbe/vscode-gnuplot/blob/master/syntaxes/gnuplot.tmLanguage',
  },
  {
    name: 'go-template',
    displayName: 'Go Template',
    aliases: ['gotmpl', 'gotemplate'],
    source: 'https://github.com/jinliming2/vscode-go-template/blob/master/syntaxes/go-template.tmLanguage.json',
    categories: ['markup', 'web'],
  },
  {
    name: 'graphql',
    aliases: ['gql'],
    source: 'https://github.com/graphql/graphiql/blob/main/packages/vscode-graphql-syntax/grammars/graphql.json',
    categories: ['web'],
  },
  {
    name: 'hack',
    source: 'https://github.com/slackhq/vscode-hack/blob/master/syntaxes/hack.json',
    categories: ['general'],
  },
  {
    name: 'haml',
    source: 'https://github.com/karuna/haml-vscode/blob/master/syntaxes/haml.json',
    categories: ['markup', 'web'],
  },
  {
    name: 'haskell',
    aliases: ['hs'],
    source: 'https://github.com/octref/language-haskell/blob/master/syntaxes/haskell.json',
    categories: ['general'],
  },
  {
    name: 'haxe',
    source: 'https://github.com/vshaxe/haxe-TmLanguage/blob/master/haxe.YAML-tmLanguage',
    categories: ['general'],
  },
  {
    name: 'hcl',
    source: 'https://github.com/hashicorp/syntax/blob/main/syntaxes/hcl.tmGrammar.json',
  },
  {
    name: 'heex',
    displayName: 'HEEx',
    source: 'https://github.com/phoenixframework/vscode-phoenix/blob/main/syntaxes/heex.json',
    categories: ['web'],
  },
  {
    name: 'hjson',
    source: 'https://github.com/hjson/textmate-hjson/blob/master/Syntaxes/Hjson.tmLanguage',
    categories: ['data'],
  },
  {
    name: 'http',
    displayName: 'HTTP',
    source: 'https://github.com/Huachao/vscode-restclient/blob/master/syntaxes/http.tmLanguage.json',
    categories: ['web', 'utility'],
  },
  {
    name: 'hxml',
    displayName: 'HXML',
    source: 'https://github.com/vshaxe/haxe-TmLanguage/blob/master/hxml.YAML-tmLanguage',
    categories: ['dsl'],
  },
  {
    name: 'hy',
    displayName: 'Hy',
    source: 'https://github.com/hylang/vscode-hy/blob/master/syntaxes/hy.tmLanguage.json',
    categories: ['lisp'],
  },
  {
    name: 'imba',
    source: 'https://github.com/imba/imba/blob/master/packages/vscode-imba/syntaxes/imba.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'janet',
    displayName: 'Janet',
    source: 'https://github.com/janet-lang/vscode-janet/blob/master/syntaxes/janet.tmLanguage',
    categories: ['general', 'lisp'],
  },
  {
    name: 'jinja',
    displayName: 'Jinja',
    source: 'https://github.com/samuelcolvin/jinjahtml-vscode/blob/main/syntaxes/jinja.tmLanguage.json',
    categories: ['web', 'markup'],
  },
  {
    name: 'jison',
    source: 'https://github.com/cdibbs/language-jison/blob/master/grammars/jison.cson',
    categories: ['data', 'web'],
  },
  {
    name: 'jq',
    displayName: 'jq',
    source: 'https://github.com/wader/vscode-jq/blob/master/syntaxes/jq.tmLanguage.json',
    categories: ['data', 'scripting'],
  },
  {
    name: 'json5',
    source: 'https://github.com/mrmlnc/vscode-json5/blob/master/syntaxes/json5.json',
    categories: ['data', 'web'],
  },
  {
    name: 'jsonnet',
    source: 'https://github.com/heptio/vscode-jsonnet/blob/master/syntaxes/jsonnet.tmLanguage.json',
  },
  {
    name: 'jssm',
    aliases: ['fsl'],
    source: 'https://github.com/StoneCypher/sublime-jssm/blob/master/jssm.tmLanguage',
  },
  {
    name: 'just',
    displayName: 'Just',
    aliases: ['justfile'],
    source: 'https://github.com/nefrob/vscode-just/blob/main/syntaxes/just.tmLanguage.json',
  },
  {
    name: 'kdl',
    displayName: 'KDL',
    source: 'https://github.com/kdl-org/vscode-kdl/blob/main/syntaxes/kdl.tmLanguage.json',
    categories: ['markup'],
  },
  {
    name: 'kotlin',
    aliases: ['kt', 'kts'],
    source: 'https://github.com/fwcd/vscode-kotlin/blob/main/syntaxes/kotlin.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'kusto',
    aliases: ['kql'],
    source: 'https://github.com/rosshamish/kuskus/blob/master/kusto-syntax-highlighting/syntaxes/kusto.tmLanguage.json',
  },
  {
    name: 'lean',
    aliases: ['lean4'],
    source: 'https://github.com/leanprover/vscode-lean4/blob/master/vscode-lean4/syntaxes/lean4.json',
    categories: ['general'],
    // vscode-textmate drops `dashComment` when its only include is the unbundled `source.lean4.markdown`.
    patch(grammar) {
      for (const name of [
        'dashComment',
        'docComment',
        'modDocComment',
        'blockComment',
      ]) {
        const rule = grammar.repository?.[name]
        if (!Array.isArray(rule?.patterns))
          continue
        rule.patterns = rule.patterns.filter((p: any) => p.include !== 'source.lean4.markdown')
        if (!rule.patterns.length)
          delete rule.patterns
      }
    },
  },
  {
    name: 'liquid',
    displayName: 'Liquid',
    source: 'https://github.com/Shopify/liquid-tm-grammar/blob/main/grammars/liquid.tmLanguage.json',
  },
  {
    name: 'log',
    displayName: 'Log file',
    source: 'https://github.com/emilast/vscode-logfile-highlighter/blob/master/syntaxes/log.tmLanguage',
    categories: ['utility'],
  },
  {
    name: 'logo',
    source: 'https://github.com/textmate/logo.tmbundle/blob/master/Syntaxes/Logo.tmLanguage',
  },
  {
    name: 'luau',
    source: 'https://github.com/JohnnyMorganz/Luau.tmLanguage/blob/main/Luau.tmLanguage',
  },
  {
    name: 'macaulay2',
    displayName: 'Macaulay2',
    aliases: ['m2'],
    source: 'https://github.com/Macaulay2/language-macaulay2/blob/master/grammars/macaulay2.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'marko',
    source: 'https://github.com/marko-js/language-server/blob/main/packages/vscode/syntaxes/marko.tmLanguage.json',
    categories: ['web', 'markup'],
  },
  {
    name: 'matlab',
    source: 'https://github.com/mathworks/MATLAB-Language-grammar/blob/40d9a0cd3b628f80cdcf948bbe1747a527ed5dd5/Matlab.tmbundle/Syntaxes/MATLAB.tmLanguage',
  },
  {
    name: 'mdc',
    displayName: 'MDC',
    source: 'https://github.com/nuxt-content/vscode-mdc/blob/main/syntaxes/mdc.standalone.tmLanguage.json',
    categories: ['web', 'markup'],
  },
  {
    name: 'mdx',
    source: 'https://github.com/wooorm/markdown-tm-language/blob/main/source.mdx.tmLanguage',
    categories: ['web', 'markup'],
  },
  {
    name: 'mipsasm',
    displayName: 'MIPS Assembly',
    aliases: ['mips'],
    source: 'https://github.com/textmate/mips.tmbundle/blob/master/Syntaxes/MIPS.tmLanguage',
  },
  {
    name: 'mojo',
    displayName: 'Mojo',
    source: 'https://github.com/modular/vscode-mojo/blob/main/syntaxes/mojo.syntax.json',
  },
  {
    name: 'move',
    displayName: 'Move',
    source: 'https://github.com/damirka/move-syntax/blob/main/syntaxes/move.tmLanguage.json',
  },
  {
    name: 'narrat',
    aliases: ['nar'],
    source: 'https://github.com/liana-p/narrat-syntax-highlighting-vscode/blob/main/syntaxes/narrat.tmLanguage.yaml',
  },
  {
    name: 'nextflow-groovy',
    displayName: 'Nextflow Groovy',
    source: 'https://github.com/nextflow-io/vscode-language-nextflow/blob/main/syntaxes/groovy.tmLanguage.json',
  },
  {
    name: 'nextflow',
    aliases: ['nf'],
    source: 'https://github.com/nextflow-io/vscode-language-nextflow/blob/main/syntaxes/nextflow.tmLanguage.json',
  },
  {
    name: 'nginx',
    displayName: 'Nginx',
    source: 'https://github.com/hangxingliu/vscode-nginx-conf-hint/blob/main/src/syntax/nginx.tmLanguage',
    categories: ['config'],
  },
  {
    name: 'nim',
    source: 'https://github.com/pragmagic/vscode-nim/blob/master/syntaxes/nim.json',
  },
  {
    name: 'nix',
    displayName: 'Nix',
    source: 'https://github.com/nix-community/vscode-nix-ide/blob/main/dist/nix.tmLanguage.json',
  },
  {
    name: 'nsis',
    displayName: 'NSIS',
    source: 'https://github.com/idleberg/nsis-org/blob/main/packages/textmate/data/nsis.json',
    license: 'MIT',
    licenseUrl: 'https://raw.githubusercontent.com/idleberg/nsis-org/main/packages/textmate/LICENSE-MIT',
  },
  {
    name: 'nushell',
    aliases: ['nu'],
    source: 'https://github.com/nushell/vscode-nushell-lang/blob/main/syntaxes/nushell.tmLanguage.json',
  },
  {
    name: 'ocaml',
    source: 'https://github.com/reasonml-editor/vscode-reasonml/blob/master/syntaxes/ocaml.json',
    categories: ['general'],
  },
  {
    name: 'odin',
    displayName: 'Odin',
    source: 'https://github.com/DanielGavin/ols/blob/master/editors/vscode/syntaxes/odin.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'pascal',
    source: 'https://github.com/alefragnani/vscode-language-pascal/blob/master/syntaxes/pascal.tmLanguage',
    categories: ['general'],
  },
  {
    name: 'plsql',
    displayName: 'PL/SQL',
    source: 'https://github.com/zabel-xyz/plsql-language/blob/master/syntaxes/plsql.tmLanguage',
  },
  {
    name: 'po',
    displayName: 'Gettext PO',
    aliases: ['pot', 'potx'],
    source: 'https://github.com/textmate/gettext.tmbundle/blob/master/Syntaxes/Gettext.tmLanguage',
    categories: ['utility'],
  },
  {
    name: 'polar',
    displayName: 'Polar',
    source: 'https://github.com/osohq/polar-grammar/blob/main/syntaxes/polar.tmLanguage.json',
  },
  {
    name: 'postcss',
    source: 'https://github.com/vuejs/vetur/blob/master/syntaxes/vue-postcss.json',
    categories: ['web'],
  },
  {
    name: 'powerquery',
    displayName: 'PowerQuery',
    source: 'https://github.com/microsoft/powerquery-language/blob/master/PowerQuery.tmLanguage.json',
  },
  {
    name: 'prisma',
    source: 'https://github.com/prisma/language-tools/blob/main/packages/vscode/syntaxes/prisma.tmLanguage.json',
  },
  {
    name: 'prolog',
    displayName: 'Prolog',
    source: 'https://github.com/arthwang/vsc-prolog/blob/master/syntaxes/prolog.swi.tmLanguage.json',
  },
  {
    name: 'proto',
    aliases: ['protobuf'],
    source: 'https://github.com/DrBlury/protobuf-vsc-extension/blob/main/syntaxes/proto.tmLanguage.json',
  },
  {
    name: 'puppet',
    source: 'https://github.com/octref/puppet-vscode/blob/main/syntaxes/puppet.tmLanguage',
  },
  {
    name: 'purescript',
    source: 'https://github.com/nwolverson/vscode-language-purescript/blob/master/syntaxes/purescript.json',
  },
  {
    name: 'qml',
    displayName: 'QML',
    source: 'https://github.com/seanwu1105/vscode-qt-for-python/blob/master/syntaxes/qml.tmLanguage.json',
    categories: ['dsl'],
  },
  {
    name: 'qmldir',
    displayName: 'QML Directory',
    source: 'https://github.com/seanwu1105/vscode-qt-for-python/blob/master/syntaxes/qmldir.tmLanguage.json',
    categories: ['dsl'],
  },
  {
    name: 'qss',
    displayName: 'Qt Style Sheets',
    source: 'https://github.com/seanwu1105/vscode-qt-for-python/blob/master/syntaxes/qss.tmLanguage.json',
    categories: ['dsl'],
  },
  {
    name: 'racket',
    source: 'https://github.com/Eugleo/magic-racket/blob/master/syntaxes/racket.tmLanguage.json',
    categories: ['lisp'],
  },
  {
    name: 'razor',
    source: 'https://github.com/dotnet/razor/blob/main/src/Razor/src/Microsoft.VisualStudio.RazorExtension/EmbeddedGrammars/aspnetcorerazor.tmLanguage.json',
  },
  {
    name: 'rbs',
    displayName: 'RBS',
    aliases: ['ruby-signature'],
    source: 'https://github.com/soutaro/vscode-rbs-syntax/blob/master/syntaxes/rbs.tmLanguage.json',
    categories: ['general'],
    license: 'MIT',
    licenseUrl: 'https://raw.githubusercontent.com/soutaro/vscode-rbs-syntax/master/LICENSE',
  },
  {
    name: 'reg',
    displayName: 'Windows Registry Script',
    source: 'https://github.com/mihai-vlc/reg-vscode/blob/master/syntaxes/reg.tmLanguage',
    categories: ['dsl'],
  },
  {
    name: 'regexp',
    displayName: 'RegExp',
    aliases: ['regex'],
    source: 'https://github.com/MagicStack/MagicPython/blob/master/grammars/MagicRegExp.tmLanguage',
  },
  {
    name: 'rel',
    source: 'https://github.com/relationalai-oss/rel_vscode/blob/master/syntaxes/rel.tmLanguage.json',
  },
  {
    name: 'rescript',
    displayName: 'ReScript',
    aliases: ['res'],
    source: 'https://github.com/rescript-lang/rescript-vscode/blob/master/grammars/rescript.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'rhai',
    displayName: 'Rhai',
    source: 'https://github.com/rhaiscript/vscode-rhai/blob/master/syntax/rhai.tmLanguage.json',
    categories: ['scripting', 'general'],
    license: 'MPL-2.0',
    licenseUrl: 'https://raw.githubusercontent.com/rhaiscript/vscode-rhai/master/LICENSE',
  },
  {
    name: 'riscv',
    displayName: 'RISC-V',
    source: 'https://github.com/zhuanhao-wu/vscode-riscv-support/blob/master/syntaxes/riscv.tmLanguage',
  },
  {
    name: 'routeros',
    displayName: 'RouterOS Script',
    aliases: ['rsc', 'mikrotik'],
    source: 'https://github.com/cperezabo/vscode-language-routeros/blob/main/syntaxes/routeros.tmLanguage.json',
    categories: ['scripting'],
  },
  {
    name: 'sas',
    displayName: 'SAS',
    source: 'https://github.com/rpardee/sas/blob/master/syntaxes/sas.tmLanguage',
  },
  {
    name: 'sass',
    source: 'https://github.com/TheRealSyler/vscode-sass-indented/blob/master/syntaxes/sass.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'scala',
    source: 'https://github.com/scala/vscode-scala-syntax/blob/main/syntaxes/Scala.tmLanguage.json',
  },
  {
    name: 'scheme',
    source: 'https://github.com/sjhuangx/vscode-scheme/blob/master/syntaxes/scheme.tmLanguage',
    categories: ['general', 'lisp'],
  },
  {
    name: 'sdbl',
    displayName: '1C (Query)',
    aliases: ['1c-query'],
    source: 'https://github.com/1c-syntax/vsc-language-1c-bsl/blob/master/syntaxes/1c-query.tmLanguage.json',
    categories: ['dsl'],
    license: 'MIT',
    licenseUrl: 'https://raw.githubusercontent.com/1c-syntax/vsc-language-1c-bsl/refs/heads/master/LICENSE.md',
  },
  {
    name: 'shellsession',
    aliases: ['console'],
    source: 'https://github.com/hronro/sublime-linguist-syntax/blob/master/syntaxes/ShellSession.tmLanguage',
    categories: ['scripting'],
  },
  {
    name: 'slim',
    source: 'https://github.com/borama/vscode-ruby-slim/blob/main/syntaxes/slim.tmLanguage.json',
    categories: ['web', 'markup'],
  },
  {
    name: 'smalltalk',
    source: 'https://github.com/leocamello/vscode-smalltalk/blob/master/syntaxes/gnu-smalltalk.YAML-tmLanguage',
  },
  {
    name: 'smithy',
    displayName: 'Smithy',
    source: 'https://github.com/smithy-lang/smithy-vscode/blob/main/syntaxes/smithy.tmLanguage.json',
    categories: ['web'],
    license: 'Apache-2.0',
    licenseUrl: 'https://raw.githubusercontent.com/smithy-lang/smithy-vscode/main/LICENSE',
  },
  {
    name: 'solidity',
    source: 'https://github.com/juanfranblanco/vscode-solidity/blob/master/syntaxes/solidity.json',
  },
  {
    name: 'soy',
    aliases: ['closure-templates'],
    // There's also Medium/soy-sublime, but this one is a bit newer and is what
    // Linguist uses
    source: 'https://github.com/mthadley/language-closure-templates/blob/master/grammars/closure-templates.json',
  },
  {
    name: 'sparql',
    source: 'https://github.com/stardog-union/stardog-vsc/blob/master/stardog-rdf-grammars/syntaxes/sparql.tmLanguage.json',
  },
  {
    name: 'splunk',
    aliases: ['spl'],
    source: 'https://github.com/arcsector/vscode-splunk-search-syntax/blob/master/syntaxes/splunk_search.tmLanguage',
  },
  {
    name: 'ssh-config',
    source: 'https://github.com/Alhadis/language-etc/blob/master/grammars/ssh-config.cson',
  },
  {
    name: 'stata',
    source: 'https://github.com/kylebarron/language-stata/blob/vscode/grammars/stata.json',
  },
  {
    name: 'stylus',
    aliases: ['styl'],
    source: 'https://github.com/d4rkr00t/language-stylus/blob/master/syntaxes/stylus.json',
    categories: ['web'],
  },
  {
    name: 'surrealql',
    displayName: 'SurrealQL',
    aliases: ['surql'],
    source: 'https://github.com/surrealdb/surrealql-grammar/blob/main/syntaxes/surrealql.tmLanguage.json',
    categories: ['dsl'],
  },
  {
    name: 'svelte',
    displayName: 'Svelte',
    source: 'https://github.com/sveltejs/language-tools/blob/master/packages/svelte-vscode/syntaxes/svelte.tmLanguage.src.yaml',
    categories: ['web'],
  },
  {
    name: 'system-verilog',
    displayName: 'SystemVerilog',
    aliases: ['sv', 'systemverilog'],
    source: 'https://github.com/mshr-h/vscode-verilog-hdl-support/blob/main/syntaxes/systemverilog.tmLanguage.json',
  },
  {
    name: 'systemd',
    displayName: 'Systemd Units',
    source: 'https://github.com/hangxingliu/vscode-systemd/blob/main/src/syntax/systemd.tmLanguage',
    categories: ['config'],
  },
  {
    name: 'talonscript',
    displayName: 'TalonScript',
    aliases: ['talon'],
    source: 'https://github.com/mrob95/vscode-TalonScript/blob/master/syntaxes/talon.tmLanguage.json',
    categories: ['scripting', 'dsl', 'config'],
  },
  {
    name: 'tasl',
    displayName: 'Tasl',
    source: 'https://github.com/underlay/vscode-tasl/blob/main/syntaxes/tasl.tmLanguage.json',
  },
  {
    name: 'tcl',
    source: 'https://github.com/sleutho/tcl/blob/master/syntaxes/tcl.tmLanguage',
  },
  {
    name: 'templ',
    displayName: 'Templ',
    source: 'https://github.com/templ-go/templ-vscode/blob/main/syntaxes/templ.tmLanguage.json',
  },
  {
    name: 'terraform',
    displayName: 'Terraform',
    aliases: ['tf', 'tfvars'],
    source: 'https://github.com/hashicorp/syntax/blob/main/syntaxes/terraform.tmGrammar.json',
  },
  {
    name: 'toml',
    source: 'https://github.com/textmate/toml.tmbundle/blob/master/Syntaxes/TOML.tmLanguage',
    categories: ['data'],
  },
  {
    name: 'tsrx',
    displayName: 'TSRX',
    source: 'https://github.com/tsrx-org/tsrx/blob/main/grammars/textmate/tsrx.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'turtle',
    source: 'https://github.com/stardog-union/stardog-vsc/blob/master/stardog-rdf-grammars/syntaxes/turtle.tmLanguage.json',
  },
  {
    name: 'twig',
    displayName: 'Twig',
    source: 'https://github.com/mblode/vscode-twig-language-2/blob/master/src/syntaxes/twig.tmLanguage',
  },
  {
    name: 'typespec',
    displayName: 'TypeSpec',
    aliases: ['tsp'],
    source: 'https://github.com/microsoft/typespec/blob/main/grammars/typespec.json',
  },
  {
    name: 'v',
    source: 'https://github.com/vlang/vscode-vlang/blob/master/syntaxes/v.tmLanguage.json',
  },
  {
    name: 'vala',
    source: 'https://github.com/vala-lang/vala-vscode/blob/master/syntaxes/vala.YAML-tmLanguage',
  },
  {
    name: 'verilog',
    source: 'https://github.com/mshr-h/vscode-verilog-hdl-support/blob/main/syntaxes/verilog.tmLanguage.json',
  },
  {
    name: 'verse',
    displayName: 'Verse',
    source: 'https://github.com/simnJS/verse-grammar/blob/main/grammars/verse.tmLanguage.json',
    categories: ['general'],
    license: 'MIT',
    licenseUrl: 'https://raw.githubusercontent.com/simnJS/verse-grammar/main/LICENSE',
  },
  {
    name: 'veryl',
    displayName: 'Veryl',
    source: 'https://github.com/veryl-lang/veryl/blob/master/support/vscode/syntaxes/veryl.tmLanguage.json',
    license: 'MIT',
    licenseUrl: 'https://raw.githubusercontent.com/veryl-lang/veryl/master/support/vscode/LICENSE',
  },
  {
    name: 'vhdl',
    source: 'https://github.com/jonasjj/awesome-vhdl/blob/master/syntaxes/vhdl.tmLanguage',
  },
  {
    name: 'viml',
    displayName: 'Vim Script',
    aliases: ['vim', 'vimscript'],
    source: 'https://github.com/dunstontc/viml/blob/master/syntaxes/viml.tmLanguage.json',
  },
  {
    name: 'vue-html',
    source: 'https://github.com/vuejs/vetur/blob/master/syntaxes/vue-html.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'vue-vine',
    source: 'https://github.com/vue-vine/assets/blob/main/grammars/vue-vine.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'vue',
    source: 'https://github.com/vuejs/language-tools/blob/master/extensions/vscode/syntaxes/vue.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'vyper',
    aliases: ['vy'],
    source: 'https://github.com/tintinweb/vscode-vyper/blob/master/syntaxes/vyper.tmLanguage.json',
  },
  {
    name: 'wasm',
    displayName: 'WebAssembly',
    source: 'https://github.com/wasmerio/vscode-wasm/blob/master/syntaxes/wat.json',
    categories: ['web'],
  },
  {
    name: 'wenyan',
    displayName: 'Wenyan',
    aliases: ['文言'],
    source: 'https://github.com/wenyan-lang/highlight/blob/master/wenyan.tmLanguage.json',
  },
  {
    name: 'wgsl',
    source: 'https://github.com/PolyMeilex/vscode-wgsl/blob/master/syntaxes/wgsl.tmLanguage.json',
    categories: ['web'],
  },
  {
    name: 'wikitext',
    aliases: ['mediawiki', 'wiki'],
    source: 'https://github.com/Frederisk/Wikitext-VSCode-Extension/blob/master/syntaxes/wikitext.tmLanguage.yaml',
    categories: ['markup'],
  },
  {
    name: 'wit',
    displayName: 'WebAssembly Interface Types',
    source: 'https://github.com/wasmerio/vscode-wasm/blob/master/syntaxes/wit.json',
    categories: ['web'],
  },
  {
    name: 'wolfram',
    aliases: ['wl'],
    source: 'https://github.com/WolframResearch/vscode-wolfram/blob/master/syntaxes/wolfram.tmLanguage.json',
  },

  {
    name: 'yaml',
    displayName: 'YAML',
    aliases: ['yml'],
    source: 'https://github.com/textmate/yaml.tmbundle/blob/master/Syntaxes/YAML.tmLanguage',
    categories: ['data'],
  },
  {
    name: 'zenscript',
    source: 'https://github.com/CraftTweaker/ZenScript-tmLanguage/blob/master/zenscript.tmLanguage.json',
  },
  {
    name: 'zig',
    displayName: 'Zig',
    source: 'https://github.com/ziglang/vscode-zig/blob/master/syntaxes/zig.tmLanguage.json',
    categories: ['general'],
  },
]

/**
 * Grammars from VS Code marketplace
 * Some grammars have compilation step and do not include the built grammar on GitHub,
 * so pull from VS Code marketplace instead.
 */
// @keep-sorted { "keys": ["name"] }
export const sourcesMarketplace: GrammarSource[] = [
  {
    name: 'agda',
    displayName: 'Agda',
    source: 'https://github.com/fredrik-bakke/agda-syntax-vscode/blob/main/package.json',
    marketplace: {
      name: 'FredrikBakke.agda-syntax',
      grammar: 'agda',
    },
    categories: ['general'],
  },
  {
    name: 'mermaid',
    displayName: 'Mermaid',
    aliases: ['mmd'],
    source: 'https://github.com/bpruitt-goddard/vscode-mermaid-syntax-highlight/blob/master/syntaxes/mermaid.tmLanguage.yaml',
    marketplace: {
      name: 'bpruitt-goddard.mermaid-markdown-syntax-highlighting',
      grammar: 'mermaid',
    },
    // TODO: Remove this once the upstream grammar treats the entire injected
    // block as mermaid without requiring a fenced code block wrapper.
    // See https://github.com/shikijs/textmate-grammars-themes/pull/131
    patch: (grammar) => {
      (grammar.patterns as any[]).push({ include: '#mermaid' })
    },
  },
  {
    name: 'moonbit',
    displayName: 'MoonBit',
    aliases: ['mbt', 'mbti'],
    source: 'https://github.com/moonbitlang/moonbit-tmLanguage/blob/main/grammars/moonbit.tmLanguage.json',
    categories: ['general'],
  },
  {
    name: 'typst',
    displayName: 'Typst',
    aliases: ['typ'],
    source: 'https://github.com/Myriad-Dreamin/tinymist/blob/main/editors/vscode/package.json',
    marketplace: {
      name: 'myriad-dreamin.tinymist',
      grammar: 'typst',
    },
    patch(grammar) {
      const replacements: Record<string, string> = {
        'source.bibtex': 'text.bibtex',
        'source.fs': 'source.fsharp',
        'source.twig': 'text.html.twig',
        'source.typst-code': '#code',
      }
      return JSON.parse(JSON.stringify(grammar, (key, value) =>
        key === 'include'
          ? replacements[value] ?? value
          : value))
    },
  },
]

/**
 * Languages that extend other languages with injections with no entry language.
 */
// @keep-sorted { "keys": ["name"] }
export const virtualLanguages: GrammarSource[] = [
  {
    name: 'angular-html',
    displayName: 'Angular HTML',
    source: 'https://github.com/onivim/vscode-exthost/blob/master/extensions/html/syntaxes/html-derivative.tmLanguage.json',
    categories: ['web'],
    scopeName: 'text.html.derivative.ng',
  },
  {
    name: 'angular-ts',
    displayName: 'Angular TypeScript',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/typescript-basics/syntaxes/TypeScript.tmLanguage.json',
    categories: ['web'],
    scopeName: 'source.ts.ng',
  },
  {
    name: 'ts-tags',
    displayName: 'TypeScript with Tags',
    aliases: ['lit'],
    source: () => ({
      patterns: [
        {
          include: 'source.ts',
        },
      ],
      scopeName: 'source.ts.tags',
    }),
    categories: ['web'],
  },
  {
    name: 'tsx-tags',
    displayName: 'TSX with Tags',
    source: () => ({
      patterns: [
        {
          include: 'source.tsx',
        },
      ],
      scopeName: 'source.tsx.tags',
    }),
    categories: ['web'],
  },
]

/**
 * Injections are sub-grammars that are embedded in other grammars.
 *
 * Use `embeddedIn` to specify the grammars that the injection is embedded in.
 */
export const sourcesInjections: GrammarSource[] = [
  {
    name: 'cpp-macro',
    source: 'https://github.com/microsoft/vscode/blob/main/extensions/cpp/syntaxes/cpp.embedded.macro.tmLanguage.json',
    embeddedIn: ['cpp'],
  },
  {
    name: 'jinja-html',
    source: 'https://github.com/samuelcolvin/jinjahtml-vscode/blob/main/syntaxes/jinja-html.tmLanguage.json',
    embeddedIn: ['jinja'],
  },
  {
    name: 'macaulay2-simpledoc',
    source: 'https://github.com/Macaulay2/language-macaulay2/blob/master/grammars/simpledoc.tmLanguage.json',
    embeddedIn: ['macaulay2'],
  },
  {
    name: 'slim-interpolated-ruby',
    source: 'https://github.com/borama/vscode-ruby-slim/blob/main/syntaxes/interpolated-ruby.json',
    embeddedIn: ['slim'],
    injectTo: [
      'text.slim',
    ],
  },
  // ========== Vue ==========
  {
    name: 'vue-directives',
    source: 'https://github.com/vuejs/language-tools/blob/master/extensions/vscode/syntaxes/vue.directives.tmLanguage.json',
    embeddedIn: ['vue'],
    injectTo: [
      'source.vue',
      'text.html.markdown',
      'text.html.derivative',
      'text.pug',
    ],
  },
  {
    name: 'vue-interpolations',
    source: 'https://github.com/vuejs/language-tools/blob/master/extensions/vscode/syntaxes/vue.interpolations.tmLanguage.json',
    embeddedIn: ['vue'],
    injectTo: [
      'source.vue',
      'text.html.markdown',
      'text.html.derivative',
      'text.pug',
    ],
  },
  {
    name: 'vue-v-pre-html',
    source: 'https://github.com/vuejs/language-tools/blob/master/extensions/vscode/syntaxes/vue.v-pre.html.tmLanguage.json',
    embeddedIn: ['vue'],
    injectTo: [
      'text.html.vue',
      'text.html.markdown',
      'text.html.derivative',
      'text.pug',
    ],
  },
  {
    name: 'vue-v-pre-pug',
    source: 'https://github.com/vuejs/language-tools/blob/master/extensions/vscode/syntaxes/vue.v-pre.pug.tmLanguage.json',
    embeddedIn: ['vue'],
    injectTo: [
      'text.html.vue',
      'text.html.markdown',
      'text.html.derivative',
      'text.pug',
    ],
  },
  {
    name: 'vue-pug-raw-text',
    source: 'https://github.com/vuejs/language-tools/blob/master/extensions/vscode/syntaxes/vue-pug-raw-text.json',
    embeddedIn: ['vue'],
    injectTo: [
      'text.html.vue',
      'text.pug',
    ],
  },
  {
    name: 'vue-sfc-style-variable-injection',
    source: 'https://github.com/vuejs/language-tools/blob/master/extensions/vscode/syntaxes/vue-sfc-style-variable-injection.json',
    embeddedIn: ['vue'],
    injectTo: [
      'source.vue',
    ],
  },
  {
    name: 'markdown-vue',
    source: 'https://github.com/vuejs/language-tools/blob/master/extensions/vscode/syntaxes/markdown-vue.json',
    embeddedIn: ['vue'],
    injectTo: [
      'text.html.markdown',
    ],
  },
  // ========== Angular ==========
  {
    name: 'angular-template-blocks',
    source: 'https://github.com/angular/vscode-ng-language-service/blob/main/syntaxes/template-blocks.json',
    embeddedIn: ['angular-ts', 'angular-html'],
    injectTo: [
      'text.html.derivative',
      'text.html.derivative.ng',
      'source.ts.ng',
    ],
    patch(grammar) {
      return JSON.parse(JSON.stringify(grammar, null, 2).replace(/(text\.html\.derivative)/g, 'text.html.derivative.ng'))
    },
  },
  {
    name: 'angular-let-declaration',
    source: 'https://github.com/angular/vscode-ng-language-service/blob/main/syntaxes/let-declaration.json',
    embeddedIn: ['angular-ts', 'angular-html'],
    injectTo: [
      'text.html.derivative',
      'text.html.derivative.ng',
      'source.ts.ng',
    ],
    patch(grammar) {
      return JSON.parse(JSON.stringify(grammar, null, 2).replace(/(text\.html\.derivative)/g, 'text.html.derivative.ng'))
    },
  },
  {
    name: 'angular-template-tag',
    source: 'https://github.com/angular/vscode-ng-language-service/blob/main/syntaxes/template-tag.json',
    embeddedIn: ['angular-ts', 'angular-html'],
    injectTo: [
      'text.html.derivative',
      'text.html.derivative.ng',
      'source.ts.ng',
    ],
    patch(grammar) {
      return JSON.parse(JSON.stringify(grammar, null, 2).replace(/(text\.html\.derivative)/g, 'text.html.derivative.ng'))
    },
  },
  {
    name: 'angular-host-object-literal',
    source: 'https://github.com/angular/vscode-ng-language-service/blob/main/syntaxes/host-object-literal.json',
    embeddedIn: ['angular-ts'],
    injectTo: ['source.ts.ng'],
  },
  {
    name: 'angular-template',
    source: 'https://github.com/angular/vscode-ng-language-service/blob/main/syntaxes/template.json',
    embeddedIn: ['angular-ts', 'angular-html'],
    injectTo: [
      'text.html.derivative',
      'text.html.derivative.ng',
      'source.ts.ng',
    ],
    patch(grammar) {
      return JSON.parse(JSON.stringify(grammar, null, 2).replace(/(text\.html\.derivative)/g, 'text.html.derivative.ng'))
    },
  },
  {
    name: 'angular-inline-style',
    source: 'https://github.com/angular/vscode-ng-language-service/blob/main/syntaxes/inline-styles.json',
    embeddedIn: ['angular-ts'],
    injectTo: ['source.ts.ng'],
    patch(grammar) {
      return JSON.parse(JSON.stringify(grammar, null, 2).replace(/(text\.html\.derivative)/g, 'text.html.derivative.ng'))
    },
  },
  {
    name: 'angular-inline-template',
    source: 'https://github.com/angular/vscode-ng-language-service/blob/main/syntaxes/inline-template.json',
    embeddedIn: ['angular-ts'],
    injectTo: ['source.ts.ng'],
    patch(grammar) {
      return JSON.parse(JSON.stringify(grammar, null, 2).replace(/(text\.html\.derivative)/g, 'text.html.derivative.ng'))
    },
  },
  {
    name: 'angular-expression',
    source: 'https://github.com/angular/vscode-ng-language-service/blob/main/syntaxes/expression.json',
    embeddedIn: ['angular-ts', 'angular-html'],
  },
  // ========== Lit ==========
  {
    name: 'es-tag-html',
    source: 'https://github.com/0x00000001A/es6-string-html/blob/master/syntaxes/es6-inline-html.json',
    embeddedIn: ['ts-tags', 'tsx-tags'],
    injectTo: ['source.ts', 'source.js', 'source.tsx'],
  },
  {
    name: 'es-tag-css',
    source: 'https://github.com/0x00000001A/es6-string-html/blob/master/syntaxes/es6-inline-css.json',
    embeddedIn: ['ts-tags', 'tsx-tags'],
    injectTo: ['source.ts', 'source.js', 'source.tsx'],
  },
  {
    name: 'es-tag-glsl',
    source: 'https://github.com/0x00000001A/es6-string-html/blob/master/syntaxes/es6-inline-glsl.json',
    embeddedIn: ['ts-tags', 'tsx-tags'],
    injectTo: ['source.ts', 'source.js', 'source.tsx'],
  },
  {
    name: 'es-tag-graphql',
    source: 'https://github.com/graphql/graphiql/blob/main/packages/vscode-graphql-syntax/grammars/graphql.js.json',
    embeddedIn: ['ts-tags', 'tsx-tags'],
    injectTo: ['source.ts', 'source.js', 'source.tsx'],
  },
  {
    name: 'es-tag-sql',
    source: 'https://github.com/frigus02/vscode-sql-tagged-template-literals/blob/main/extension-syntax-only/syntaxes/grammar.json',
    embeddedIn: ['ts-tags', 'tsx-tags'],
    injectTo: ['source.ts', 'source.js', 'source.tsx'],
  },
  {
    name: 'es-tag-xml',
    source: 'https://github.com/0x00000001A/es6-string-html/blob/master/syntaxes/es6-inline-xml.json',
    embeddedIn: ['ts-tags', 'tsx-tags'],
    injectTo: ['source.ts', 'source.js', 'source.tsx'],
  },
  // ========== Others ==========
  {
    name: 'elixir-heex',
    source: 'https://github.com/phoenixframework/vscode-phoenix/blob/main/syntaxes/elixir-heex.json',
    embeddedIn: ['elixir'],
    injectTo: ['source.elixir'],
  },
  {
    name: 'markdown-nix',
    source: 'https://github.com/nix-community/vscode-nix-ide/blob/main/dist/injection.json',
    embeddedIn: ['nix'],
    injectTo: [
      'text.html.markdown',
    ],
  },
]

export const sources = [
  ...sourcesVSCode,
  ...sourcesCommunity,
  ...sourcesMarketplace,
  ...virtualLanguages,
  ...sourcesInjections,
]
