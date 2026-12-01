# Mary T Sweeney campaign tools

Three small web apps for a local election campaign in Letterkenny, Co. Donegal.

| App | Address | Who uses it |
|---|---|---|
| Campaign room | `/` (password protected, encrypted) | Mary T and her core team |
| Mary T Canvass | `/canvass/` | Door-to-door canvassers |
| Count Day Tally | `/tally/` | Tally volunteers at the count |

- See HANDOVER.md for the project state and how to continue.
- The campaign room is encrypted with AES-256-GCM, and the password is never stored in this repository. Without it, the page can't be read.
- The two phone apps hold no strategy or vote figures. They work offline, install from the browser ("Add to Home screen"), and send results to the campaign's own Google Sheet. See [backend/SETUP.md](backend/SETUP.md).
- No voter's name, address or voting intention is recorded. Canvass results are street totals only. Contact details are kept only when a person asks to be contacted and agrees.
