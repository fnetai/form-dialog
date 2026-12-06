# @fnet/form-dialog

The Flownet form for a screen that says something and asks for nothing: a welcome, a
statement between two questions, a busy screen, the end.

```yaml
- welcome:
    form: npm:@fnet/form-dialog
    props:
      title: Tell us about your visit
      description: Five short questions. It takes about a minute.
      controls:
        - title: Start
```

It is the frame of a screen (`@fnet/react-layout-asya`) with no content: a title, a
description, `progress` (a number for how far, `true` for busy) and buttons. A button without
an action of its own says the step is done, and the flow goes on; with `m::action` it runs
steps of the flow instead.

As a React component:

```jsx
import Dialog from '@fnet/form-dialog';

<Dialog title="Thank you" description="Your answers are on their way." />
```

The reference:
[.justai/expert/reference/form-dialog.md](https://github.com/fnetai/form-dialog/blob/main/.justai/expert/reference/form-dialog.md).
