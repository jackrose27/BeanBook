# BeanBook

BeanBook is a planned social coffee journal for CIS 455 (Cloud Architecture). Users will be able to record coffees they’ve tried, share ratings and reviews, and discover new coffees by browsing reviews.

## MVP

- Submit a review with the coffee name, roaster, roast level, flavor notes, and rating.
- Browse existing reviews.
- Validate review submissions and show clear errors when a request fails.

The project will test an end-to-end workflow on AWS by submitting a review through the website and confirming that the saved review appears when browsing.

## Planned AWS architecture

| Service | Role in BeanBook |
| --- | --- |
| Amazon S3 | Hosts the static frontend. |
| Amazon API Gateway | Exposes endpoints for submitting and listing reviews. |
| AWS Lambda | Validates submissions and handles requests to save or retrieve reviews. |
| Amazon DynamoDB | Stores reviews so they can be retrieved later. |

The browser loads the website from S3 and sends review requests to API Gateway. API Gateway invokes Lambda, which writes a review to DynamoDB on submission or reads stored reviews when a user browses. Lambda returns the result through API Gateway so the website can display the reviews, confirm a submission, or show an error.

## Deployment

BeanBook is intended to run in AWS Academy Learner Lab in `us-east-1`. The backend will use the existing `LabRole`, and deployment will use no new IAM users or roles. AWS credentials must stay out of the source code and Git history. Confirm Learner Lab support for the planned services before deployment and keep infrastructure costs low.
