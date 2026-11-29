# Deploy Smart Parking to Azure

GitHub Actions uploads the tested commit, builds it on the VM, backs up SQLite, applies migrations, and starts the app. Set up the VM and GitHub once, then merge to `main` to deploy.

This guide uses the **first public IP for SSH** and the **second public IP for the parking website**.

## 1. Prepare the VM once

Sign in to the first public IP as your existing Azure Linux user. Add the deploy public key to that user's `~/.ssh/authorized_keys` and test SSH with the matching private key. Install Node.js 24 and npm system-wide, plus `sqlite3`, `curl`, and `flock` (`util-linux` on Ubuntu). Builds need outbound access to npm and Google Fonts.

Run these commands as your normal SSH user:

```sh
deploy_user=$(id -un)
app_dir="$HOME/smart-parking"
install -d -m 0700 "$app_dir" "$app_dir/shared" "$app_dir/backups"
```

For a fresh install, create the private environment file:

```sh
(umask 077; set -C; printf 'DATABASE_URL=file:%s/shared/parking.db\nAUTH_SECRET=%s\n' \
    "$app_dir" "$(openssl rand -hex 32)" > "$app_dir/shared/.env")
```

If you have an existing installation under `/srv/smart-parking`, stop its service and copy the database and `.env` into the new shared directory before deploying. Make sure your SSH user owns both files, keep the existing `AUTH_SECRET`, and set `DATABASE_URL` to `file:` followed by the absolute path to `shared/parking.db`. For a fresh install, Prisma creates the schema on deploy. The hosted seed creates Manager and Staff demo accounts after migration. From a private SSH session on the VM, read `~/smart-parking/shared/demo-credentials.json` for their generated passwords. The login emails are `hosted-manager@demo.local` and `hosted-staff@demo.local`. Keep the file private. Redeployments preserve existing accounts and passwords.

Run this in the same SSH session to create or update the systemd unit. The example uses `/usr/bin/npm`. Adjust it if system-wide npm is installed elsewhere.

```sh
sudo tee /etc/systemd/system/smart-parking.service >/dev/null <<EOF
[Unit]
Description=Smart Parking
After=network.target

[Service]
User=$deploy_user
WorkingDirectory=$app_dir/current
EnvironmentFile=$app_dir/shared/.env
ExecStart=/usr/bin/npm run start -- --hostname 127.0.0.1 --port 3001
Restart=on-failure
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF
```

Print the sudoers rule for your user:

```sh
printf '%s ALL=(root) NOPASSWD: /usr/bin/systemctl stop smart-parking.service, /usr/bin/systemctl start smart-parking.service\n' "$deploy_user"
```

Run `sudo visudo -f /etc/sudoers.d/smart-parking` and paste the printed line. Then enable the service. The first deployment starts it.

```sh
sudo systemctl daemon-reload
sudo systemctl enable smart-parking.service
```

## 2. Connect the parking hostname

Copy the DNS name from the **second Azure public IP's Overview** page and confirm it resolves to that IP. Allow public TCP 80 and 443 through the second NIC, and allow SSH from your GitHub runner through the first NIC. Keep the second NIC's source-based route persistent so HTTPS replies still leave through it after reboot.

If Caddy handles public HTTPS, add this to its active Caddyfile, using the exact Azure hostname:

```caddyfile
parking-management-system.eastasia.cloudapp.azure.com {
    reverse_proxy 127.0.0.1:3001
}
```

Validate and reload Caddy. If Nginx handles public HTTPS, use its existing certificate setup for the parking hostname. Proxy to `http://127.0.0.1:3001`, forward the original host and HTTPS scheme, and disable buffering for `/api/availability/stream`.

## 3. Configure GitHub and deploy

In **Settings → Environments → production**, set:

| Kind | Name | Value |
| --- | --- | --- |
| Variable | `AZURE_SSH_HOST` | First public IP or its hostname |
| Variable | `AZURE_HOST` | Parking hostname on the second public IP, without `https://` |
| Variable | `AZURE_USER` | Your existing SSH username. On the VM, run `id -un`. |
| Secret | `AZURE_SSH_KEY` | Private deploy key matching the public key authorized on the VM |
| Secret | `AZURE_KNOWN_HOSTS` | Exact SSH address, followed by the key type and public key from `/etc/ssh/ssh_host_ed25519_key.pub` on the trusted VM |

If these settings are already entered, verify that the SSH and web addresses match the table. Merge the workflow and deploy script with the home directory update to `main`. GitHub Actions transfers the project files and starts the service, so you can skip cloning or copying the repository to the VM.

Open **Actions → Deploy Smart Parking** to watch the run. Use **Run workflow** on `main` to deploy the current commit again.

## 4. Verify

On the VM:

```sh
systemctl status smart-parking.service
curl -fsS http://127.0.0.1:3001/login -o /dev/null
```

Open `https://<parking-hostname>/login` from your computer. If loopback works and HTTPS times out, check the second NIC's TCP 443 rule, return route, and proxy listener. If the service fails, check `journalctl -u smart-parking.service -n 100`.

A failed build leaves the previous release running. A migration or startup failure can leave the service offline. The deployment log gives the SQLite backup path. Repoint `~/smart-parking/current` to a previous release only if it supports the current schema. Restoring a pre-deploy backup discards writes made after that backup. Keep the active and previous releases and monitor disk space under `~/smart-parking`.
