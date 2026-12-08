# Security Specification — SNU B.Sc. Biotechnology Syllabus Tracker

## Phase 1 & 2: Data Invariants & Source of Truth
- **Master Source of Truth**: `/users/{userId}` owned strictly by `request.auth.uid == userId` with `request.auth.token.email_verified == true`.
- **Subcollection Master Gate**: `/users/{userId}/unitNotes/{unitId}` requires the parent `/users/{userId}` document to exist (`exists(...)`), `ownerId == request.auth.uid`, and `unitId == {unitId}`.
- **No Global Listing**: Users collection does NOT allow `list` queries so student PII (`email`, `displayName`) cannot be enumerated.
- **Bounded Arrays**: `completedUnitIds` is bounded to `<= 150` items and `completedPracticalIds` to `<= 250` items.
- **Strict Server Timestamps**: `createdAt` and `updatedAt` must equal `request.time`; `createdAt` and `uid`/`ownerId`/`unitId` are immutable after creation.

## Phase 0: The "Dirty Dozen" Payloads (All Must Yield PERMISSION_DENIED)
1. **Unauthenticated Read/Write**: Read `/users/userA` or write `/users/userA` with `auth == null`.
2. **Unverified Email Write**: Write `/users/userA` with `auth.uid == 'userA'` and `auth.token.email_verified == false`.
3. **Cross-Tenant Read**: User B (`uid: 'userB'`) attempts `get` on `/users/userA` or `list` on `/users/userA/unitNotes`.
4. **Cross-Tenant Write / Identity Spoofing**: User B attempts `create` on `/users/userA` or `/users/userB` with `uid: 'userA'`.
5. **Users Collection Scraping**: Any user attempts `list` on `/users`.
6. **Shadow Field Injection**: User A sends `create` or `update` on `/users/userA` with an unexpected ghost key `isAdmin: true` or `role: 'admin'`.
7. **ID Poisoning**: Write to `/users/userA/unitNotes/bad$id!with@invalid` or an ID > 128 chars.
8. **Array Exhaustion (Denial of Wallet)**: Write `completedUnitIds` with 151 strings or `completedPracticalIds` with 251 strings, or non-string first element `[123]`.
9. **Client Timestamp Forgery**: Write `createdAt` or `updatedAt` with a hardcoded past/future timestamp instead of `request.time`.
10. **Immortal Field Mutation**: On `update` to `/users/userA`, attempt to mutate `uid` or `createdAt`.
11. **Orphaned Note Write**: User A writes `/users/userA/unitNotes/mc1_u1` before parent `/users/userA` exists.
12. **Note Payload Oversize / Invalid Enum**: Write `note` > 5000 chars or `confidence: 'invalid_state'` on `/users/userA/unitNotes/mc1_u1`.
