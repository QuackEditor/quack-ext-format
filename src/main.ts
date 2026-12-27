import { commands } from 'quack'

// The editor owns applying edits to the captured revision, even on Save All.
// Keep provider order, file patterns and every executable visible in quack.json.
export function activate(): void {
  commands.register('document', { run: ctx => ctx.format('document') })
  commands.register('selection', { run: ctx => ctx.format('selection') })
  commands.register('toggle', { run: ctx => ctx.format('toggleOnSave') })
}
