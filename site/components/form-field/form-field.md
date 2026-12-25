# Form field

No section uses this right now. `sections/contact/contact.md` says why there is no contact form.

White field, muted border, 12 px corners. [Web] The label is always visible above the field. The old form only had placeholders, which disappear when you type.

```html
<label class="field">Your email <input class="input" type="email" required autocomplete="email"></label>
```

- Errors are berry text with `role="alert"`, in words that say what to do.
- The sent message uses `.success` with `role="status"`.
