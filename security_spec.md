# security_spec.md - Firebase Firestore Security Design

This specification enforces Attribute-Based Access Control (ABAC) and a Zero-Trust environment for the OfferHub Firestore database.

## 1. Data Invariants
1. **Phones/Products (`/phones/{phoneId}`)**:
   - Anyone (authenticated or guest) can read the products index.
   - Only authenticated administrators (with verification checks or defined as admins) can create, update, or delete products.
   - No user can submit or update a product with an invalid ID format.
   - Price, rating, and score must be numeric and correctly bounded.

2. **Contacts/Submissions (`/contacts/{contactId}`)**:
   - Anonymous or signed-in users can write a ContactSubmission.
   - Only authenticated administrators can read/list the contacts container.
   - Submissions cannot be modified or deleted once created.

---

## 2. The "Dirty Dozen" Spoof/Evasion Payloads
We define twelve high-severity exploit payloads that must be strictly blocked (`PERMISSION_DENIED`) by our Firestore security rules.

| ID | Collection | Action | Attack Vector | Expected Outcome |
|----|------------|--------|---------------|------------------|
| D1 | `/phones` | Create | Anonymous client attempts to add a new product spoofing specs | PERMISSION_DENIED |
| D2 | `/phones` | Create | Authenticated user (non-admin) tries to create product | PERMISSION_DENIED |
| D3 | `/phones` | Update | Standard user attempts to change price of arbitrary product | PERMISSION_DENIED |
| D4 | `/phones` | Delete | Guest/User attempts to delete a catalog item | PERMISSION_DENIED |
| D5 | `/phones` | Create | Admin attempts to create product with negative price | PERMISSION_DENIED |
| D6 | `/phones` | Create | Injecting a 1MB massive payload as product name (Denial of Wallet) | PERMISSION_DENIED |
| D7 | `/contacts`| Read | Standard guest attempts to read contact submissions in bulk | PERMISSION_DENIED |
| D8 | `/contacts`| Update | User attempts to tamper with/modify their feedback text | PERMISSION_DENIED |
| D9 | `/contacts`| Delete | User attempts to delete support feedback post-submission | PERMISSION_DENIED |
| D10| `/contacts`| Create | Malicious client submits email without verification (if verified required) | PERMISSION_DENIED |
| D11| `/contacts`| Create | Submission with empty message or missing required fields | PERMISSION_DENIED |
| D12| `/contacts`| Read | Attempt to fetch someone else's specific Contact document | PERMISSION_DENIED |

---

## 3. Test Runner Design Reference
A clean configuration block for testing our assertions.

```ts
// firestore.rules.test.ts (Drafting proof-of-concept tests)
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";

describe("OfferHub Firestore Security", () => {
  it("should enforce read-only public products catalog", async () => {
    // Guest context should succeed reading products
    await assertSucceeds(getDoc(guestDb, "phones/iphone-15"));
  });
  
  it("should prevent non-admin writes to products", async () => {
    await assertFails(setDoc(userDb, "phones/iphone-15", { price: 2 }));
  });
});
```
