# Day 23 - AWS Deployment Configuration Checklist

## 1. AWS Account Readiness
- [ ] AWS customer identity verification completed.
- [ ] AWS Support confirms account access is ready.
- [ ] Root account MFA enabled.
- [ ] Deployment identity and permissions reviewed.
- [ ] AWS region selected.
- [ ] Existing AWS resources and service limits reviewed.

## 2. Cost and Free Tier Verification
- [ ] EC2 Free Tier eligibility verified.
- [ ] RDS Free Tier eligibility verified.
- [ ] S3 storage and request limits reviewed.
- [ ] CloudWatch usage and charges reviewed.
- [ ] Public IPv4 and data transfer charges reviewed.
- [ ] No paid resources will be created.
- [ ] Budget alert configured, if eligible and appropriate.

## 3. EC2 and Docker
- [ ] Eligible EC2 instance type selected.
- [ ] Operating system selected.
- [ ] Docker installation planned.
- [ ] SupportDesk API image prepared.
- [ ] SupportDesk Frontend image prepared.
- [ ] Application health checks verified.
- [ ] Required environment variables prepared securely.

## 4. Networking and Security
- [ ] VPC and subnet configuration reviewed.
- [ ] Security groups reviewed.
- [ ] Only required web ports exposed.
- [ ] SSH access restricted.
- [ ] PostgreSQL port 5432 not publicly accessible.
- [ ] RDS access restricted to the application security group.
- [ ] HTTPS configuration planned.

## 5. RDS PostgreSQL
- [ ] Free Tier eligibility and database limits verified.
- [ ] PostgreSQL version selected.
- [ ] Private database networking configured.
- [ ] Database credentials stored securely.
- [ ] Backup and retention settings reviewed.
- [ ] Application database connectivity tested.

## 6. S3 and IAM
- [ ] Private S3 bucket planned.
- [ ] S3 Block Public Access enabled.
- [ ] EC2 IAM role planned.
- [ ] Least-privilege S3 permissions defined.
- [ ] No long-lived AWS access keys embedded in the application.

## 7. Monitoring and Deployment
- [ ] CloudWatch logging configuration planned.
- [ ] Application logs verified.
- [ ] Staging deployment URL documented.
- [ ] Postman staging API tests prepared.
- [ ] Deployment commit SHA recorded.
- [ ] Rollback procedure documented.

## 8. Final Evidence
- [ ] AWS resource inventory recorded.
- [ ] Security group configuration evidence captured.
- [ ] RDS private access evidence captured.
- [ ] S3 public access block evidence captured.
- [ ] Budget alert evidence captured.
- [ ] Deployment and testing results documented.

## Current Status

AWS customer verification is pending AWS Support review.
Cloud resource creation and deployment have not started.
All resource provisioning is subject to Free Tier eligibility verification and approval.
