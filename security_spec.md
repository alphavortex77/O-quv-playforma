# Security Specification — O‘quv Platforma Firestore Rules

## 1. Data Invariants
- Every `/users/{userId}` document belongs exclusively to the verified Firebase Auth user whose `request.auth.uid == userId`.
- Every `/users/{userId}/attempts/{attemptId}` document MUST have `uid == userId == request.auth.uid`, valid enum `kind`/`mode`, bounded strings, immutable `createdAt == request.time`, and bounded `wrongQuestionIds` array (`<= 150`).
- `/test/connection` allows read-only startup connection probe without leaking user data.

## 2. Adversarial Test Vectors
1. Unauthenticated read on `/users/u1` -> `PERMISSION_DENIED`.
2. Unverified email user writing `/users/u1` -> `PERMISSION_DENIED`.
3. Cross-user write (`u2` writing `/users/u1/attempts/a1`) -> `PERMISSION_DENIED`.
4. Shadow field injection (`isAdmin: true`) on profile create -> `PERMISSION_DENIED`.
5. Oversight on immutable `uid` or `createdAt` during profile update -> `PERMISSION_DENIED`.
6. Client-forged `createdAt` timestamp not equal to `request.time` -> `PERMISSION_DENIED`.
7. Resource exhaustion string (> 200 chars in `title`) -> `PERMISSION_DENIED`.
8. Oversized ID path variable (> 128 chars or invalid chars) -> `PERMISSION_DENIED`.
9. Unbounded `wrongQuestionIds` (> 150 items) -> `PERMISSION_DENIED`.
10. Non-owner `list` query on `/users` or `/users/u1/attempts` -> `PERMISSION_DENIED`.
11. Mutating an immutable `QuizAttempt` after completion -> `PERMISSION_DENIED`.
12. Invalid `kind` or `mode` enum on `QuizAttempt` -> `PERMISSION_DENIED`.
