---
tags:
  - form-dialog
  - flownet
  - index
  - form
  - ux

summary: |
  The index for `@fnet/form-dialog` (repo `fnetai/form-dialog`): the Flownet form for a screen
  that says something and asks for nothing: a welcome, a statement, a busy screen, the end. It
  names the reference document, the tests and the demo page.

queries:
  # Questions
  - "What is the fnetai/form-dialog repo?"
  - "Where is the documentation of @fnet/form-dialog?"
  - "Which version of @fnet/form-dialog do these documents describe?"

  # Noun/keyword phrases
  - "Index of @fnet/form-dialog documents"
  - "fnetai/form-dialog documents"

  # Imperative/task forms
  - "Find the document for a welcome or thank you screen in a flow"
---

# `@fnet/form-dialog`

The Flownet form for a screen that says something and asks for nothing: a welcome before the
questions, a statement between two of them, a busy screen, the end. It is the frame of a
screen (`@fnet/react-layout-asya`) with no content.

The documents describe `@fnet/form-dialog` 0.2.11, on `@fnet/react-layout-asya` 0.2.3, built
with the Flownet CLI after 1.28.0.

## Documents

| Document | Holds |
| --- | --- |
| `expert/reference/form-dialog.md` | the reference: the step in a flow, the four screens it is used for, the buttons and where they lead, changing a screen that is shown, what changed from 0.2.10, symptoms |

## Sources

| Folder | Holds |
| --- | --- |
| `src/` | `index.js`: the frame, with the props it was given |
| `tests/` | `dialog.test.mjs`: the four screens drawn into a DOM |
| `app/` | a demo page with the four screens |
