import { assert, editor, run, test } from 'quack/test'

for (const [command, action] of [['document', 'document'], ['selection', 'selection'], ['toggle',
  'toggleOnSave']] as const)
{
  test(command, async () => {
    editor.setDocument('src/cart.ts', 'const price=10')
    await run(command)
    assert.equal(editor.formats, [action])
    assert.equal(editor.executed, [])
    assert.equal(editor.ran, [])
  })
}
