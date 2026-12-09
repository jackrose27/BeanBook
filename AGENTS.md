
# BeanBook — AWS Passion Project

## Project Overview
BeanBook is a social coffee journal where users can log,
rate, review, and discover different coffees.

This is a college project for CIS 455: Cloud Architecture.

## Planned AWS Architecture
- Amazon S3: Static frontend hosting.
- Amazon API Gateway: API endpoints.
- AWS Lambda: Backend application logic.
- Amazon DynamoDB: Persistent data storage.

## AWS Environment Constraints
- Deploy using AWS Academy Learner Lab.
- Use the us-east-1 region.
- Use the existing LabRole.
- Do not create new IAM users or roles.
- Never hardcode or commit AWS credentials.
- Verify that AWS services are supported by Learner Lab.
- Keep infrastructure simple and inexpensive.

## MVP Requirements
- Allow users to submit coffee reviews.
- Record coffee name, roaster, roast level, flavor notes,
  and rating.
- Allow users to browse existing reviews.
- Complete at least one end-to-end workflow on AWS.
- Use at least three AWS services for essential functions.

## Development Guidelines
- Prioritize simplicity over unnecessary features.
- Explain significant architectural decisions.
- Explain how requests flow between AWS services.
- Help me understand generated code and configuration.
- Include input validation and basic error handling.
- Test functionality before considering a feature complete.
- Do not introduce new AWS services without justification.


## Academic Requirements
I must be able to defend the architecture, explain
the deployment configuration, trace data flow,
and understand the core application logic.

I want to understand the system, not just build it.
