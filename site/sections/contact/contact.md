# Contact

**Uses:** section-heading, card, button, text-link. **Replaces:** `Contact.jsx`.

`grid grid-2`: `profile.invite` and the links (GitHub, LinkedIn, Instagram) on the left, the email card on the right.

- `Write an email` opens the visitor’s own email app with a subject filled in.
- `Copy address` is for people without an email app. It says `Copied` for 3 seconds. If the browser blocks copying, it selects the address instead.

## Why there is no form

The old form sent through EmailJS straight from the browser. That had 2 problems no code in the page can fix:

- Its key was public, so anyone could send messages with a script and never open the site.
- Nothing proved who was writing. Anyone could type another person’s address.

With the visitor’s own email, their provider signs the message and Oscar’s spam filter checks it.

Do not bring a form back without all of these: sending from `api/` with a secret key, a bot check, a limit per visitor, and a code sent to the visitor’s address to prove it is theirs.
