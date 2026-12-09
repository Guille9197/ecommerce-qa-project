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

### Evidence

![API-001 Test Results](evidence/API-001_Get_Posts_Test_Results.png)

## Future Work

- Validate response data types.
- Test individual resources.
- Test query parameters.
- Test POST, PUT, PATCH and DELETE methods.
- Implement negative test scenarios.
- Execute collections using Newman.
- Integrate API testing with GitHub Actions.

## API-002 — Get Single Post

### Objective
Verify that the API successfully retrieves a single post using its unique ID.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-002 |
| Method | GET |
| Endpoint | `https://jsonplaceholder.typicode.com/posts/1` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Post ID | ID equals 1 | PASS |
| 3 | User ID | userId exists | PASS |
| 4 | Post title | Non-empty string | PASS |
| 5 | Post body | Non-empty string | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%

### Evidence

![API-002 Test Results](evidence/API-002_Get_Single_Post_5_Tests_Passed.png)

### Conclusion

The endpoint successfully retrieved the requested post. All five automated assertions passed, confirming the expected response status and required response fields.

## API-003 — Create a Post

### Objective
Verify that the API accepts a POST request and returns the expected response when creating a post.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-003 |
| Method | POST |
| Endpoint | `https://jsonplaceholder.typicode.com/posts` |
| Expected Status Code | 201 Created |
| Actual Status Code | 201 Created |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 201 Created | PASS |
| 2 | Generated ID | ID exists in response | PASS |
| 3 | Post title | Matches submitted title | PASS |
| 4 | Post body | Matches submitted body | PASS |
| 5 | User ID | Equals 1 | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%
- Response time: 367 ms

### Evidence

![API-003 Test Results](evidence/API-003_Create_Post_5_Tests_Passed.png)

### Conclusion

The API successfully processed the POST request and returned a 201 Created status. All five automated assertions passed. JSONPlaceholder simulates resource creation; the created post is not permanently stored.

## API-004 — Get Comments by Post ID

### Objective
Verify that the API retrieves comments associated with a specific post ID.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-004 |
| Method | GET |
| Endpoint | `https://jsonplaceholder.typicode.com/posts/1/comments` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Comments collection | Non-empty array | PASS |
| 3 | Post ID | All comments belong to post ID 1 | PASS |
| 4 | Email field | Every comment has a non-empty email | PASS |
| 5 | Body field | Every comment has a non-empty body | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%
- Response time: 167 ms

### Evidence

![API-004 Test Results](evidence/API-004_Get_Comments_by_Post_ID_5_Tests_Passed.png)

### Conclusion

The endpoint successfully retrieved the comments associated with post ID 1. All five automated assertions passed.

## API-005 — Get Posts by User ID

### Objective
Verify that the API retrieves posts belonging to a specific user using a query parameter.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-005 |
| Method | GET |
| Endpoint | `https://jsonplaceholder.typicode.com/posts?userId=1` |
| Query Parameter | `userId=1` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Response count | Exactly 10 posts | PASS |
| 3 | User ID | All posts belong to user ID 1 | PASS |
| 4 | Title field | Every post has a non-empty title | PASS |
| 5 | Body field | Every post has a non-empty body | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%
- Response time: 82 ms

### Evidence

![API-005 Test Results](evidence/API-005_Get_Posts_by_User_ID_5_Tests_Passed.png)

### Conclusion

The endpoint successfully retrieved the 10 posts associated with user ID 1. All five automated assertions passed.

## API-006 — Get Non-Existing Post

### Objective
Verify that the API correctly handles requests for a post that does not exist.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-006 |
| Method | GET |
| Endpoint | `https://jsonplaceholder.typicode.com/posts/9999` |
| Expected Status Code | 404 Not Found |
| Actual Status Code | 404 Not Found |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 404 Not Found | PASS |
| 2 | Response body | Empty JSON object | PASS |

### Execution Summary

- Total assertions: 2
- Passed: 2
- Failed: 0
- Pass rate: 100%

### Evidence

![API-006 Test Results](evidence/API-006_Get_Non_Existing_Post_2_Tests_Passed.png)

### Conclusion

The API correctly returned a 404 Not Found status when requesting a non-existing post. Both automated assertions passed, confirming that the API handles requests for unavailable resources as expected.

## API-007 — Update an Existing Post

### Objective
Verify that the API successfully updates an existing post using a PUT request.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-007 |
| Method | PUT |
| Endpoint | `https://jsonplaceholder.typicode.com/posts/1` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Post ID | ID equals 1 | PASS |
| 3 | Updated title | Matches submitted title | PASS |
| 4 | Updated body | Matches submitted body | PASS |
| 5 | User ID | ID equals 1 | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%

### Evidence

![API-007 Test Results](evidence/API-007_Update_Existing_Post_5_Tests_Passed.png)

### Conclusion

The API successfully processed the PUT request and returned the updated post data. All five automated assertions passed.

Note: JSONPlaceholder simulates the update response; changes are not permanently stored.

## API-008 — Partially Update a Post

### Objective
Verify that the API can partially update an existing post using the PATCH method while preserving fields that were not modified.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-008 |
| Method | PATCH |
| Endpoint | `https://jsonplaceholder.typicode.com/posts/1` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Request Body

```json
{
  "title": "Partially Updated QA Portfolio Test"
}
```

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Post ID | ID equals 1 | PASS |
| 3 | Updated title | Matches the new title | PASS |
| 4 | User ID | Equals 1 | PASS |
| 5 | Post body | Remains present and non-empty | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%

### Evidence

![API-008 Test Results](evidence/API-008_Partially_Update_Post_5_Tests_Passed.png)

### Conclusion

The API successfully processed the partial update request. The title was updated while the other expected post information remained available in the response. All five automated assertions passed.

## API-009 — Delete an Existing Post

### Objective
Verify that the API successfully processes a request to delete an existing post using the DELETE method.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-009 |
| Method | DELETE |
| Endpoint | `https://jsonplaceholder.typicode.com/posts/1` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Response body | Empty JSON object | PASS |

### Execution Summary

- Total assertions: 2
- Passed: 2
- Failed: 0
- Pass rate: 100%

### Evidence

![API-009 Test Results](evidence/API-009_Delete_Existing_Post_2_Tests_Passed.png)

### Conclusion

The API successfully processed the DELETE request and returned the expected HTTP status code and empty JSON response. Both automated assertions passed.

Note: JSONPlaceholder simulates deletion. This request does not permanently delete data from a real database.

## API-010 — Get User Details

### Objective
Verify that the API successfully retrieves a user's details using their unique ID and returns the expected user information.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-010 |
| Method | GET |
| Endpoint | `https://jsonplaceholder.typicode.com/users/1` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | User ID | ID equals 1 | PASS |
| 3 | User name | Non-empty string | PASS |
| 4 | Email format | Valid email format | PASS |
| 5 | Phone number | Phone number exists | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%

### Evidence

![API-010 Test Results](evidence/API-010_Get_User_Details_Test_Results.png)

### Conclusion

The endpoint successfully retrieved the requested user's information. All five automated assertions passed, confirming the response status and the presence and format of the expected user details.

## API-011 — Get Albums by User ID

### Objective
Verify that the API successfully retrieves all albums associated with a specific user ID.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-011 |
| Method | GET |
| Endpoint | `https://jsonplaceholder.typicode.com/albums?userId=1` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Album count | Exactly 10 albums | PASS |
| 3 | User ID | All albums belong to user ID 1 | PASS |
| 4 | Album ID | Every album has an ID | PASS |
| 5 | Album title | Every album has a non-empty title | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%

### Evidence

![API-011 Test Results](evidence/API-011_Get_Albums_by_User_ID_Test_Results.png)

### Conclusion

The endpoint successfully retrieved the 10 albums associated with user ID 1. All five automated assertions passed.

## API-012 — Get Comments by Post ID

### Objective
Verify that the API successfully retrieves comments associated with a specific post ID.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-012 |
| Method | GET |
| Endpoint | `https://jsonplaceholder.typicode.com/comments?postId=1` |
| Query Parameter | `postId=1` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Number of comments | Exactly 5 comments | PASS |
| 3 | Post association | All comments belong to post ID 1 | PASS |
| 4 | Email validation | Every comment has a valid email format | PASS |
| 5 | Required fields | Every comment has a name and body | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%

### Evidence

![API-012 Test Results](evidence/API-012_Get_Comments_By_Post_ID_5_Tests_Passed.png)

### Conclusion

The endpoint successfully retrieved the comments associated with post ID 1. All five automated assertions passed, confirming the response status, comment count, post association, email format, and required comment fields.

## API-013 — Get Photos by Album ID

### Objective
Verify that the API retrieves all photos associated with a specific album ID.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-013 |
| Method | GET |
| Endpoint | `https://jsonplaceholder.typicode.com/photos?albumId=1` |
| Query Parameter | `albumId=1` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Number of photos | Exactly 50 photos | PASS |
| 3 | Album association | All photos belong to album ID 1 | PASS |
| 4 | Photo information | Each photo has an ID and title | PASS |
| 5 | Image URLs | Each photo has valid image URLs | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%
- Response time: 76 ms

### Evidence

![API-013 Test Results](evidence/API-013_Get_Photos_By_Album_ID.png)

### Conclusion

The endpoint successfully retrieved all 50 photos associated with album ID 1. All five automated assertions passed, confirming the response status, album association, photo information, and image URL formats.

## API-014 — Get Todos by User ID

### Objective
Verify that the API retrieves all todos associated with a specific user ID.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-014 |
| Method | GET |
| Endpoint | `https://jsonplaceholder.typicode.com/todos?userId=1` |
| Query Parameter | `userId=1` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Number of todos | Exactly 20 todos | PASS |
| 3 | User association | All todos belong to user ID 1 | PASS |
| 4 | Todo information | Each todo has an ID and title | PASS |
| 5 | Completed field | Each todo has a boolean value | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%
- Response time: 313 ms

### Evidence

![API-014 Test Results](evidence/API-014_Get_Todos_By_User_ID.png)

### Conclusion

The endpoint successfully retrieved all 20 todos associated with user ID 1. All five automated assertions passed, confirming the response status, user association, todo information, and completed field data type.

## API-015 — Get Posts with Pagination

### Objective
Verify that the API correctly retrieves posts using pagination parameters.

### Request Details

| Field | Value |
|---|---|
| Test Case ID | API-015 |
| Method | GET |
| Endpoint | `https://jsonplaceholder.typicode.com/posts?_page=1&_limit=10` |
| Query Parameters | `_page=1`, `_limit=10` |
| Expected Status Code | 200 OK |
| Actual Status Code | 200 OK |
| Response Time | 346 ms |
| Result | PASS |

### Test Scenarios

| # | Validation | Expected Result | Status |
|---|---|---|---|
| 1 | HTTP status code | 200 OK | PASS |
| 2 | Response count | Exactly 10 posts | PASS |
| 3 | Pagination | Posts belong to page 1 | PASS |
| 4 | Post fields | Each post has an ID and title | PASS |
| 5 | User ID | Each post has a valid user ID | PASS |

### Execution Summary

- Total assertions: 5
- Passed: 5
- Failed: 0
- Pass rate: 100%

### Evidence

![API-015 Test Results](evidence/API-015_Get_Posts_With_Pagination.png)

### Conclusion

The endpoint successfully retrieved 10 posts using pagination parameters. All five automated assertions passed.
