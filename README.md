# How Is Hannah Feeling?

A tiny joke website with three possible statuses:

- Bad → red
- Okay → yellow
- Good → green

Hannah can update the status through a password-protected modal.

## Run locally

1. Install Node.js 18 or newer.
2. Open this folder in Terminal.
3. Run:

```bash
npm install
ADMIN_PASSWORD="choose-a-password" npm start
```

4. Visit `http://localhost:3000`.

If you do not set a password, the temporary default password is `hannah`.

## Deploy

This can be deployed to services that run Node apps, such as Render, Railway, or Fly.io.

Set this environment variable in your host's settings:

```text
ADMIN_PASSWORD=your-secret-password
```

The start command is:

```text
npm start
```

## Important persistence note

The included version stores the status in `data.json`. That works locally and on hosts with a persistent disk.

Some hosts use temporary filesystems, which may reset the status after a restart or redeploy. On Render, attach a persistent disk and mount it to the app directory, or replace the JSON file with a small database.

## Customize

Edit the text in `public/index.html` and the styling in `public/styles.css`.
