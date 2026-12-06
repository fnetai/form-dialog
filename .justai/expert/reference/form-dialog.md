---
tags:
  - form-dialog
  - form
  - screen
  - welcome
  - statement
  - ux
  - typeform
  - flownet
  - reference

summary: |
  The reference for `@fnet/form-dialog`: the Flownet form for a screen that says something
  and asks for nothing. A welcome before the questions, a statement between two of them, a
  busy screen, the end. It is the frame of a screen with no content, so its props are the
  frame's: a title, a description, progress and the buttons. The document covers the step in
  a flow, the four screens it is used for, the buttons and where they lead, changing a
  screen that is shown, what changed from 0.2.10, and the symptoms.

queries:
  # Questions
  - "How do I show a welcome screen in a flow?"
  - "What is @fnet/form-dialog?"
  - "How do I show a message between two questions?"
  - "How do I show a thank you screen at the end of a flow?"
  - "How do I show that something is in progress in a form?"
  - "How does a button of a dialog go to another step?"
  - "How do I end a flow of forms?"
  - "Which Typeform screens does form-dialog cover?"

  # Noun/keyword phrases
  - "@fnet/form-dialog"
  - "form: npm:@fnet/form-dialog"
  - "welcome screen"
  - "statement screen"
  - "end screen"
  - "thank you screen"
  - "controls title m::action"
  - "progress true"

  # Imperative/task forms
  - "Show a screen with a title and a Start button"
  - "Show a screen and go on when its button is clicked"
  - "Show a busy screen while a step works"
  - "Go back to an earlier step from a button"

  # Symptoms
  - "the flow never ends after the last screen"
  - "the button does nothing"
  - "the screen has no button"
---

# `@fnet/form-dialog`

The reference for `@fnet/form-dialog` 0.2.11, on `@fnet/react-layout-asya` 0.2.3, built with
the Flownet CLI after 1.28.0. The statements are tests in `tests/dialog.test.mjs`, and the
flows `form/01` and `form/02` of the Flownet reference play it.

## What it is for

Not every screen of a form is a question. Before the first question there is a welcome;
between two parts, a sentence that says what comes next; while something is sent, a screen
that says so; at the end, thanks. These screens say something and ask for nothing.

`@fnet/form-dialog` is that screen. It is the frame of a screen
(`@fnet/react-layout-asya`) with no content in it, so everything it can show is the frame's:
a title, a description, progress and buttons. The reference of the frame says how they are
sized and placed on each screen.

## In a flow

```yaml
main:
  steps:
    - welcome:
        form: npm:@fnet/form-dialog
        props:
          title: Tell us about your visit
          description: Five short questions. It takes about a minute.
          controls:
            - title: Start

    - thanks:
        form: npm:@fnet/form-dialog
        props:
          title: Thank you
          description: Your answers are on their way.
```

A button without an action of its own says that the step is done, and the flow goes on to
the next step. So the order of the screens is the order of the steps.

## The four screens

| Screen | Write | Then |
| --- | --- | --- |
| a welcome | `title`, `description`, one control (`Start`) | the button goes on |
| a statement between questions | the same, with `progress: 0.6` for how far | the button goes on; a second control can go back |
| busy | `progress: true`, no controls | a step changes or replaces the screen when the work is done |
| the end | `title`, `description`, no controls | the flow stays there; with a control it goes on, or returns |

These are the Welcome Screen, the Statement and the End Screen of Typeform.

## Buttons

```yaml
controls:
  - title: Continue
  - title: Back
    m::action:
      next: first-question
```

- The first control is the next step: it is drawn filled and has the keyboard focus, so
  Enter goes on. `focus: true` on another control makes that one the next step.
- A control with `m::action` runs those steps instead: `next:` jumps, `call:` does
  something and stays. Without `m::action` it says the step is done.
- `variant` (`outlined`, `text`), `color: error`, `disabled`: see the reference of the frame.

## Changing a screen that is shown

A step can change the dialog while it is on the screen, with the functions the frame gives
the flow (`f::`):

```yaml
controls:
  - title: Rename
    m::action:
      call: use:f::setTitle
      args: Renamed by a step
```

`setTitle`, `setDescription`, `setProgress`, `setControls` and the others are listed in the
reference of the frame. Reference flow: `form/04.yml` of the Flownet CLI.

## What changed from 0.2.10

The node is the same three lines: the frame, with the props it was given. What changed is
the frame it asks for: `@fnet/react-layout-asya` `^0.2.3` instead of `^0.1`.

| | 0.2.10 | 0.2.11 |
| --- | --- | --- |
| drawn with | Material UI, sizes set from the window | plain elements, sizes from the room the frame is given |
| buttons | all filled, small | one next step, filled, with the focus; the others quiet; 44 points high |
| a phone held sideways | the same stack | one column of words and a button |
| dark | no | follows the reader |
| `progress: <number>` | a busy line | how far |

The props are the same and mean the same. A flow that shows this form needs no change.

## Symptoms

| Symptom | Cause | Do |
| --- | --- | --- |
| the flow never ends after the last screen | the last form has no control, so nothing says it is done | add a control, or let a step before it return |
| the button does nothing | its `m::action` has neither `next:` nor a step that ends the form | add `next:`, or remove `m::action` |
| the screen has no button | `controls` is empty | add one |
| Enter does not go on | the focus is elsewhere, or the next step is `disabled` | click the screen; check `disabled` |

## Looking at it

| Command | Does |
| --- | --- |
| `fnode build`, then `frun test` | `tests/dialog.test.mjs` on the built package: the four screens in a DOM |
| `frun look` | serves the demo page; `?show=welcome`, `statement`, `end`, `busy` |
