#### Create resource
```bash
terraform -chdir=deployment/terraform init
terraform -chdir=deployment/terraform apply
```

#### How to deploy
```bash
npm run build
firebase deploy --only hosting --project gen-lang-client-0006564151
```

Hosting is moving S3 → GCP/Firebase (Dec 2026): config in `firebase.json`,
runbook in `TRIPS_PLAN.md`. Note `gsutil` is broken on this machine
(Python 3.15) — use `gcloud storage` for the GCS path. The AWS terraform
under `deployment/` is kept as the legacy record only.

Trips live at `/trips/` (React route, data in `src/Trips.js`) with static
subpages under `public/trips/<slug>/` — Kerala 2026 is the first.

## Pre-commit Hooks

`pre-commit install` once (trailing-whitespace/EOF fixes run on every commit).

## AWS Resources

This project provisions several AWS resources using Terraform:

- S3 bucket for static website hosting
- CloudFront distribution for CDN
- Route53 DNS records
- Lambda function for cache invalidation
- SQS queues for stock name processing (with Dead Letter Queue)
