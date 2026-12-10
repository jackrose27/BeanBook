# BeanBook

BeanBook is a social coffee journal. Browse the coffee catalog, log how you brewed a coffee and what it tasted like, and see recent reviews in the community feed.

## Features

- **Feed** shows reviews newest first, with the coffee name, roaster, rating, brewing method, and tasting notes.
- **Discover** shows the coffee catalog, including each coffee’s roaster, roast level, origin, and description.
- **Log Coffee** lets you select a coffee already in the catalog and publish a review with a 1–5 star rating, brewing method, and tasting notes. A shared demo token enables submissions, and reviews are attributed to a single demo account.

## AWS architecture

| Service | Role in BeanBook |
| --- | --- |
| Amazon S3 | Serves the compiled React, TypeScript, and Material UI frontend as static files. |
| Amazon API Gateway | Routes REST API requests to Lambda and handles the browser’s CORS preflight for submissions. |
| AWS Lambda | Lists coffees and reviews, validates submissions, and writes new reviews. |
| Amazon DynamoDB | Persists the coffee catalog and reviews in two tables. |

The browser loads the app from S3 and sends requests to API Gateway. Each route uses a Lambda proxy integration. The Lambda function accesses DynamoDB through the AWS SDK using the existing `LabRole`, then returns a JSON response through API Gateway.

| Request | Lambda | What it does |
| --- | --- | --- |
| `GET /coffees` | `getCoffees` | Reads the catalog for Discover, the review form, and the feed. |
| `GET /reviews` | `getReviews` | Reads all review pages and returns reviews sorted newest first. |
| `POST /reviews` | `createReview` | Checks the `X-Demo-Token` header, validates the review, verifies the coffee exists, and saves the review. Returns HTTP 201 on success. |

The catalog stores the coffee name, roaster, and roast level once per coffee. Each review stores the associated `coffeeId` alongside its rating, tasting notes, brewing method, demo user ID, generated review ID, and timestamp. The feed fetches reviews and coffees in parallel and matches them by `coffeeId`. The review list scans the table and sorts in Lambda, a simple approach for the small demo dataset that reads more data as the table grows.

## Run locally

Use Node.js 22.12 or later in the Node.js 22 release line. The frontend runs locally and calls the deployed AWS API.

```sh
cd frontend
npm ci
cp -n .env.example .env.local
```

Set `VITE_API_URL` in `frontend/.env.local` to the API Gateway stage’s HTTPS invoke URL, including the stage path and omitting the trailing slash. From `frontend/`, run `npm run dev` and open the localhost URL printed by Vite. Enter the demo token in the review form when submitting.

## Deploy in AWS Academy Learner Lab

Use `us-east-1` and the existing `LabRole` for all three Lambda functions. Keep AWS credentials and the demo token out of Git.

1. Create DynamoDB tables `BeanBook-Coffees` and `BeanBook-Reviews` with string partition keys `coffeeId` and `reviewId`, respectively. Add at least one coffee with `coffeeId`, `name`, `roaster`, `origin`, `roastLevel`, and `description`. If you use other table names, set `COFFEES_TABLE` and `REVIEWS_TABLE` on the functions that use those tables.
2. From `backend/`, run `npm ci`, then run `npm run package:getCoffees`, `npm run package:getReviews`, and `npm run package:createReview`. Upload each ZIP from `backend/dist/` to its corresponding Lambda function. Use the Node.js 22.x runtime and the `index.handler` handler. Set `DEMO_TOKEN` as an environment variable on `createReview`.
3. Create the three REST API routes shown above with Lambda proxy integration. Configure `OPTIONS /reviews` to allow the frontend origin, `POST`, and the `Content-Type` and `X-Demo-Token` headers. Deploy the API to a stage. [API Gateway CORS documentation](https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors.html)
4. Set `VITE_API_URL` to the deployed stage URL and run `npm run build` from `frontend/`. Upload the contents of `frontend/dist/` to S3. The app uses hash routing, so opening `index.html` also supports navigation to `#/discover` and `#/log`.
5. For a hosted submission demo, open `index.html` through the bucket’s HTTPS REST object URL if the lab permits browser access to the static files. S3’s website endpoint is HTTP-only, and the form accepts submissions from HTTPS pages or localhost. The local frontend can demo the same AWS backend. [S3 endpoint documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html)

## Verify the review workflow

1. Open **Discover** and confirm the seeded coffee appears with its roaster and roast level.
2. Open **Log Coffee**, select the coffee, and enter a rating, brewing method, tasting notes, and the demo token. Publish the review and confirm the app returns to the **Feed**.
3. Reload the feed and confirm the review still appears. In DynamoDB, check that the review’s `coffeeId` matches the catalog item.
4. Try submitting with an incorrect demo token and confirm that the form displays an error. The API should return HTTP 403.

**Verification status (December 10, 2026).** Frontend lint and production build passed. Backend type checking and all three Lambda packaging commands passed. Both GET routes on the configured AWS API returned HTTP 500 during the live check. The hosted review workflow still needs end-to-end verification.
