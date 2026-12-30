# Accordion

Sections that open one at a time, for questions and long settings.

## You provide

A heading that says what is inside, so most people need not open it.

## Don't

- Hide something everyone has to read.

## Parts

- `Accordion`: A stack of disclosure sections. `type="single"` opens one at a time; `"multiple"`
  lets several stay open.
- `AccordionItem`: One section: a trigger and its content. Items are separated by a subtle line.
- `AccordionTrigger`: The heading button. The chevron turns when the section opens.
- `AccordionContent`: The section body. Height animates open and closed; reduced motion skips it.
