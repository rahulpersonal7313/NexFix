# NexFix Security Specification (ABAC & Zero-Trust)

## 1. Data Invariants
1. Public visitors can ONLY read published services, products, projects, and FAQs.
2. Unpublished drafts are strictly private to verified administrators.
3. Client enquiries (`/enquiries/{enquiryId}`) contain confidential contact details (email, phone, budget) and must NEVER be readable or listable by public visitors.
4. Enquiry creation is public with strict payload validation: status must start as 'new', rate-limited fields, max payload boundaries.
5. All administrative mutations (updating service details, products, archiving enquiries) require verified admin credentials.
6. Document path IDs must adhere to regex `^[a-zA-Z0-9_\\-]+$` and be bounded to <= 128 characters.
7. Activity logs are write-only / viewable by administrators for auditing.

## 2. Dirty Dozen Attack Scenarios Checked
1. Public trying to list all enquiries -> PERMISSION_DENIED.
2. Public trying to read another user's enquiry by guessing document ID -> PERMISSION_DENIED.
3. Public attempting to write directly to `/services` or `/products` -> PERMISSION_DENIED.
4. Public attempting to create an enquiry with status 'reviewed' or inject 'internalNotes' -> PERMISSION_DENIED.
5. Malicious client submitting an enquiry with a 2MB string -> PERMISSION_DENIED.
6. Spoofed email without verified token claiming admin privileges -> PERMISSION_DENIED.
7. Attempting to bypass schema with ghost keys in `/enquiries` -> PERMISSION_DENIED.
8. Unauthenticated delete on any collection -> PERMISSION_DENIED.
9. Attempting to read `/activityLogs` -> PERMISSION_DENIED.
10. Attempting to overwrite `/siteSettings` -> PERMISSION_DENIED.
11. Path poisoning with arbitrary slashes or special characters -> PERMISSION_DENIED.
12. Attempting to update an archived enquiry without admin credentials -> PERMISSION_DENIED.
