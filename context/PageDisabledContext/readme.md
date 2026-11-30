!Disclaimer! The code in this folder was never tested!

What does the PageDisabledContext do?

The PageDisabledContext is a mechanism that works through context to allow different components to work together without drilling down properties.

Usage:

Use this context and provider when you have different components working together that separately can be placed in editMode, but other components should be disabled. We use the context so that we do not have to prop drill a disabled state and allow the disabled value to be moved across components.
