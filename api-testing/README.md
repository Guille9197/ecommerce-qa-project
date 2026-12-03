# API Testing

## Overview

This section demonstrates REST API testing using Postman and JavaScript assertions.

The objective is to validate HTTP responses, status codes, response structure, and basic data integrity.

## Tools

- Postman
- JavaScript
- GitHub

## Practice API

**API:** JSONPlaceholder  
**Base URL:** https://jsonplaceholder.typicode.com

JSONPlaceholder is a public REST API used for learning and practicing API testing.

**Note:** This API is used as a practice environment and is separate from the nopCommerce Demo Store used for manual testing.

## Project Structure

```text
api-testing/
├── README.md
├── postman/
│   └── API_Testing.postman_collection.json
└── evidence/
    ├── .gitkeep
    └── API-001_Get_Posts_Test_Results.png
```

## Test Cases

| Test ID | Scenario | Method | Result |
|---|---|---|---|
| API-001 | Retrieve all posts | GET | PASS |

## API-001 — Retrieve All Posts

**Endpoint:** `/posts`

**Method:** GET

**Automated Validations:**

1. Verify HTTP status code is 200.
2. Verify the response contains exactly 100 posts.
3. Verify every post contains an ID property.
4. Verify every post contains a title property.

**Execution Results:**

- HTTP Status: 200 OK
- Response Time: 338 ms (recorded execution)
- Total Assertions: 4
- Passed: 4
- Failed: 0

## Future Work

- Validate response data types.
- Test individual resources.
- Test query parameters.
- Test POST, PUT, PATCH and DELETE methods.
- Implement negative test scenarios.
- Execute collections using Newman.
- Integrate API testing with GitHub Actions.
