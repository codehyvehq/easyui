# Stepper

Where someone is in a fixed series of steps.

## You provide

The steps in order. `StepperProgress` for a short wizard, `StepperPills` for two or three steps.

## Parts

- `Stepper`: Progress through a fixed sequence of steps, e.g. onboarding or a multi-step form.
- `StepperItem`: One step. Its state comes from its `step` index against the stepper's `value`.
- `StepperTrigger`: Wraps the indicator and labels. A button when the stepper has `onValueChange`,
  otherwise plain content.
- `StepperIndicator`: The numbered dot. Shows a check once the step is completed.
- `StepperTitle`: The step's name.
- `StepperDescription`: A short line under the title.
- `StepperSeparator`: The line to the next step. Fills with the brand colour once this step is
  completed.
- `StepperProgress`: The quiet form of a stepper: "Step 2 of 3", the current step's name and how far
  along that is ("67%") on one line, over a thin `Progress` bar filled to the same point. For a
  short wizard whose steps need no overview; use `Stepper` when people should see or jump between
  every step.
- `StepperPills`: Steps as tiles side by side, with the controls' 6px corner: a circled number, the
  title and a subtitle. The current tile is raised with a filled number; a finished tile takes a
  brand outline and a check on its right; upcoming tiles stay quiet. For a wizard of two or three
  steps.
