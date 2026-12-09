# Raxwo.lk
## Admin access

The lock in the footer leads to the administrator sign-in. Use an active
`super_admin` or `sales_admin` account with a unique password.

To provision a new administrator, set `RAXWO_ADMIN_EMAIL` and
`RAXWO_ADMIN_PASSWORD` in the backend environment. Use a unique password
at least 16 characters long and an email that is not already registered.
The server creates the account when it connects to MongoDB. Remove the
provisioning variables after the account is created.

Use a unique `JWT_SECRET` in the deployment environment so sessions survive
server restarts. Existing administrator sessions must sign in again after the
upgrade, and the old demo administrator passwords are retired.
