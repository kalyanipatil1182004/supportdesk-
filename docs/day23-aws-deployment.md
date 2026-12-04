# Day 23 - AWS Cloud Deployment to Staging

## 1. Objective

The objective of this task is to understand AWS cloud fundamentals and prepare the Dockerized SupportDesk application for secure staging deployment.

## 2. Target AWS Architecture

The planned staging architecture consists of:

1. **Amazon EC2** - Hosts the Dockerized SupportDesk application.
2. **Docker Containers** - Runs the Frontend and Backend API separately.
3. **Reverse Proxy** - Routes incoming HTTPS requests to the appropriate application service.
4. **Amazon RDS PostgreSQL** - Stores application data in a private database.
5. **Amazon S3** - Stores attachments in a private bucket with public access blocked.
6. **IAM Role** - Provides the EC2 instance with least-privilege access to S3.
7. **Amazon CloudWatch** - Collects application logs and monitoring information.
8. **VPC and Security Groups** - Restrict network access between application and database resources.

## 3. Planned Request Flow

User Browser
    |
    | HTTPS
    v
Reverse Proxy
    |
    v
EC2 Instance
    |
    +---- SupportDesk Frontend Container
    |
    +---- SupportDesk Backend API Container
                |
                +---- Private RDS PostgreSQL
                |
                +---- Private S3 Attachments Bucket

CloudWatch collects logs and monitoring information.
EC2 uses an IAM Role for authorized S3 access.

## 4. Security Requirements

- Only required web traffic should be publicly accessible.
- SSH access must not be open to everyone.
- PostgreSQL port 5432 must not be publicly accessible.
- RDS should accept database connections only from the EC2 security group.
- S3 Block Public Access must remain enabled.
- Application secrets must not be committed to Git.
- EC2 should use an IAM Role instead of embedded long-lived AWS access keys.
- HTTPS should be configured for staging access.

## 5. Cost Constraints

- Use only AWS Free Tier-eligible resources as instructed.
- Do not create paid resources.
- Verify service eligibility, region, usage limits and possible additional charges before provisioning.
- Do not create resources until AWS account verification and access are resolved.
- AWS Budget alerts are for notifications and are not a hard spending limit.

## 6. Current Status

- Day 23 feature branch created.
- AWS deployment documentation file created.
- AWS customer verification issue reported to AWS Support.
- Cloud resource provisioning is pending verification and Free Tier eligibility checks.

## 7. Pending Work

- Confirm AWS account verification and service access.
- Confirm eligible AWS region and Free Tier usage limits.
- Review existing AWS resources and account limits.
- Prepare secure staging infrastructure.
- Deploy Dockerized SupportDesk.
- Configure HTTPS and monitoring.
- Test staging APIs using Postman.
- Record deployment evidence and rollback instructions.
