import fs from 'node:fs/promises'
import { join } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { createHighlighterCore } from '@shikijs/core'
import { createJavaScriptRegexEngine } from '@shikijs/engine-javascript'
import { createOnigurumaEngine } from '@shikijs/engine-oniguruma'
import { expect, it } from 'vitest'
import { grammars } from '../packages/tm-grammars/index'
import theme from '../packages/tm-themes/themes/vitesse-black.json'

const sampleDir = fileURLToPath(new URL('../samples', import.meta.url))

const JS_ENGINE_EXPECT_FAIL: string[] = [
  // 3 overlapping-recursion rules in simnJS/verse-grammar are unsupported by the JS regex engine.
  'verse',
]

const JS_ENGINE_INDEPENDENT_SNAPSHOT: string[] = [
  // Constructor and record-field signature types differ between the engines.
  'agda',
  'pascal',
  'sparql',
  'splunk',
  'sql',
  'stylus',
  'cobol',
  'hlsl',
]

for (const g of grammars) {
  const sample = join(sampleDir, `${g.name}.sample`)
  if (!await fs.stat(sample).catch(() => false)) {
    continue
  }
  it(g.name, async () => {
    using shikiWasm = await createHighlighterCore({
      themes: [theme as any],
      langs: [
        () => import(`../packages/tm-grammars/grammars/${g.name}.json`),
      ],
      engine: createOnigurumaEngine(() => import('@shikijs/engine-oniguruma/wasm-inlined')),
    })
    using shikiJs = await createHighlighterCore({
      themes: [theme as any],
      langs: [
        () => import(`../packages/tm-grammars/grammars/${g.name}.json`),
      ],
      engine: createJavaScriptRegexEngine(),
    })

    const resultWasm = shikiWasm
      .codeToTokensBase(await fs.readFile(sample, 'utf-8'), { lang: g.name, theme: 'vitesse-black', tokenizeTimeLimit: 0 })
      .flat()
      .map(i => (i.color || '').padEnd(15, ' ') + i.content)
      .join('\n')

    await expect(resultWasm)
      .toMatchFileSnapshot(`./__snapshots__/${g.name}.txt`)

    let resultJs = ''
    let resultJsError: any
    try {
      resultJs = shikiJs
        .codeToTokensBase(await fs.readFile(sample, 'utf-8'), { lang: g.name, theme: 'vitesse-black', tokenizeTimeLimit: 0 })
        .flat()
        .map(i => (i.color || '').padEnd(15, ' ') + i.content)
        .join('\n')
    }
    catch (e) {
      resultJsError = e
    }

    if (JS_ENGINE_EXPECT_FAIL.includes(g.name)) {
      expect(resultJsError)
        .toBeTruthy()
      return
    }
    else if (resultJsError) {
      throw resultJsError
    }

    if (JS_ENGINE_INDEPENDENT_SNAPSHOT.includes(g.name)) {
      await expect(resultJs)
        .toMatchFileSnapshot(`./__snapshots__/${g.name}.js.${process.platform}.txt`)
    }
    else {
      expect(resultJs).toBe(resultWasm)
    }
  })
}
