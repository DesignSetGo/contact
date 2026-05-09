# Contact form

Visitor-facing iframe DSGo app at `/apps/contact`. Uses `dsgo.email.send({to: 'admin', replyTo})` so the site owner gets the visitor's message and can reply directly to the visitor's email address.

## Bridge surface
- `dsgo.email.send` (the only call this app makes)
- `email.recipients: ["admin"]` in the manifest declares the allowed `to` value
- `replyTo` carries the visitor's address so wp_mail's reply-to header matches

## Constraints
The bridge restricts `to` to `'admin' | 'current_user'`. Apps cannot send mail to arbitrary addresses; this prevents using the bridge as a mail relay.

## Site prereq
None for the app itself. Email delivery on designsetgo.dev depends on whatever mail transport the host provides (no SMTP plugin currently configured); the bridge call resolves when wp_mail returns, which is independent of actual SMTP delivery.

## Live
https://designsetgo.dev/apps/contact

## Deploy
designsetgo apps deploy examples/contact --site https://designsetgo.dev
