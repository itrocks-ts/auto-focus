[![npm version](https://img.shields.io/npm/v/@itrocks/auto-focus?logo=npm)](https://www.npmjs.org/package/@itrocks/auto-focus)
[![npm downloads](https://img.shields.io/npm/dm/@itrocks/auto-focus)](https://www.npmjs.org/package/@itrocks/auto-focus)
[![GitHub](https://img.shields.io/github/last-commit/itrocks-ts/auto-focus?color=2dba4e&label=commit&logo=github)](https://github.com/itrocks-ts/auto-focus)
[![issues](https://img.shields.io/github/issues/itrocks-ts/auto-focus)](https://github.com/itrocks-ts/auto-focus/issues)
[![discord](https://img.shields.io/discord/1314141024020467782?color=7289da&label=discord&logo=discord&logoColor=white)](https://25.re/ditr)

# auto-focus

Sets focus on the first form field within a specified DOM element.

Add `data-auto-focus="off"` to a form whose first field should not receive focus when it is
inserted, for example when a page starts with read-only information that must remain visible.

*This documentation was written by an artificial intelligence and may contain errors or approximations.
It has not yet been fully reviewed by a human. If anything seems unclear or incomplete,
please feel free to contact the author of this package.*

## Installation

```bash
npm i @itrocks/auto-focus
```

## Usage

`@itrocks/auto-focus` exports a single helper function `autoFocus`.

Pass a form to `autoFocus` to focus the [first eligible field](#behaviour) in document order.
For example, a `<div contenteditable="true">` before a text input receives focus first.
If the input comes first, it receives focus instead.

### Minimal example

```ts
import { autoFocus } from '@itrocks/auto-focus'

// After your form is rendered in the DOM
const form = document.querySelector<HTMLFormElement>('#login-form')

if (form) {
  autoFocus(form)
}
```

Whenever this code runs, the first non‑readonly, visible field in the
`#login-form` will receive focus (for example the `email` input).

### Example with a framework / SPA

You can call `autoFocus` in any place where you have access to the
rendered form element, for example after mounting a component.

```ts
import { autoFocus } from '@itrocks/auto-focus'

// Example: generic helper that you can call from your UI framework
export function focusFirstField (form: HTMLFormElement | null) {
  if (form) {
    autoFocus(form)
  }
}
```

In a framework that gives you a form ref (React, Vue, Svelte, etc.),
you can wire this helper to the appropriate lifecycle hook so that the
first meaningful field is focused as soon as the dialog or page opens.

## API

### `function autoFocus(element: HTMLFormElement): void`

Moves the browser focus to the first relevant field within the given
form.

#### Parameters

- `element: HTMLFormElement` – the form whose fields should be inspected.

#### Behaviour

1. The helper checks descendants matching `[contenteditable="true"]`, `input`, `select` or `textarea` in document order.
2. It skips submit inputs, fields with a `readonly` attribute and fields hidden by
   `display: none` or `visibility: hidden`.
3. It calls `.focus()` on the first remaining field.

If no eligible element is found, nothing happens.

#### Return value

- `void` – the function performs a side effect (focusing the element)
  and does not return anything.

## Typical use cases

- **Login / authentication forms** – automatically focus the username or
  email field when the page or modal opens.
- **Search bars** – give immediate focus to the search input when
  navigating to a search page.
- **Modal or slide‑in forms** – when opening a dialog that contains a
  form (new record, quick edit, filter panel, etc.), call `autoFocus`
  once the dialog content is attached to the DOM so the user can start
  typing right away.
- **Wizard steps / multi‑page forms** – at each step transition, focus
  the first relevant field of the new step to keep keyboard navigation
  fluid.
- **Accessibility / UX polish** – ensure keyboard users and screen
  reader users land on the primary input instead of having to tab
  through buttons or hidden fields.
