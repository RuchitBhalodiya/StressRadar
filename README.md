# StressRadar

NPA forecasting and portfolio stress testing.

This is an educational dashboard for synthetic term-loan portfolios. It runs calculations in browser memory. Refresh or sign out to discard the portfolio. Downloads stay on your computer.

## Run on your Mac

Install Node.js 22 or newer. In Terminal, change to the extracted project directory and run

    npm install
    npm start

Open http://127.0.0.1:3000 and enter employee and the temporary password printed in Terminal. The password changes on restart unless you set PORTAL_PASSWORD. Use a fresh password distinct from any other website.

## Deploy from GitHub

1. Use the RuchitBhalodiya/StressRadar repository on the main branch. Keep workspace.html outside public.
2. Import the repository in Vercel as an Other project. The included vercel.json configures the build and public directory.
3. In Environment Variables set PORTAL_PASSWORD to a unique random secret at least 12 characters long. PORTAL_USER defaults to employee. Keep both out of Git. Deploy and test the login. Change the variable and redeploy to reset the password.
4. The server returns the workspace only on successful login. Static-only hosting such as GitHub Pages cannot run this login. Do not publish the standalone offline copy if access control matters.

## Try the workflow

Choose Explore demo for 24 generated accounts. Alternatively open Column guide and sample file to download an example workbook. Upload an Excel workbook or comma-separated UTF-8 CSV, then choose a scenario. Select an ID in Accounts for risk signals. Provisioning explains the assumptions. Reports exports a risk register, a borrower-level large exposure screen and a printable dashboard.

Required columns are account_id, customer_name, outstanding_amount in rupees and dpd_days. Enter borrower_id consistently across loans to link exposures. Download the templates for optional fields. Enter explicit grades for doubtful and loss accounts. The model does not infer ageing beyond SUB. Use only trusted files with plain values.

## Limits

Shared login and in-memory throttling per server instance are intended for demonstrations. Use an identity provider, persistent rate limiting, independent security review and model validation before considering real data. The scenarios use illustrative PDs, recovery assumptions and simplified provision rates. The tool does not implement full RBI IRAC, IFRS 9 or Ind AS 109 rules. The large exposure export is an internal screen only. The original portal's model and data were unavailable for comparison.
