# App Under Maintenance Control Panel

A tiny web panel to put your app under maintenance in real time. Flip a switch, edit the message,
and every connected app shows it instantly. No build step, no dependencies.

Companion Android app that reacts to it:
[AppUnderMaintenanceDemo](https://github.com/sharmadhiraj/AppUnderMaintenanceDemo).

**[Try the live demo](https://sharmadhiraj.github.io/app-under-maintenance-control-panel/)**
(mock data, nothing is sent anywhere)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/demo-dark.gif">
  <img src="docs/demo-light.gif" width="640" alt="Toggling maintenance and editing the message with a live phone preview">
</picture>

## Features

- One switch for maintenance on/off, one message for users
- Live preview of the dialog, updating as you type, plus one-click message templates
- Confirmation before blocking users
- Email and password sign-in, only your account can write
- Runs in demo mode with mock data when `config.js` is missing
- Light and dark theme

## Setup

1. Create a Firebase project. Enable **Realtime Database** and **Authentication > Email/Password**,
   then add your own user.
2. Paste [database.rules.json](database.rules.json) into the database rules, with your email in it.
3. Copy `config-example.js` to `config.js` and fill in your project ID and web API key
   (Project settings > Your apps > Web).
4. Serve the folder and open it:

   ```sh
   python3 -m http.server
   ```

To host it, upload the folder to Firebase Hosting or any static host, and add the domain under
Authentication > Settings > Authorized domains. The web API key is public by design, the rules are
what keep the database safe.

## Data

```
is_under_maintenance: true | false
under_maintenance_message: "We will be back at 5 PM"
```

Read by [AppUnderMaintenanceDemo](https://github.com/sharmadhiraj/AppUnderMaintenanceDemo), or any
client that listens to those two keys.

## Original article

The idea started with
[this article](https://medium.com/@sharmadhiraj.np/build-an-app-under-maintenance-feature-with-the-control-panel-using-the-firebase-real-time-f0815ef38c20).
It is the original idea but now stale: the project has since been rewritten (sign-in, rules, live
preview, no build step). Follow this README instead.
