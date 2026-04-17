# Payment Recovery UI Logic

This document contains the business logic and UI structure rules for the Payment Decline Recovery UX.

## 1. Health Score (1-5)
Mock a health score for available FOPs (Form of Payment). Sort FOPs by health score (highest first). Recommend the highest health score FOP.

## 2. UI Structure Rules (Based on User Status)
The UI will be automatically wrapped in a BottomSheet container, so you ONLY need to generate the inner components. The BottomSheet usually shows up from the bottom of the screen and is sticky to the bottom.

**Rule: The CartItem component MUST be shown in all scenarios to maintain context of the purchase.**

Generate the following components in order at the root level of your 'components' array:

### 1 existing FOP (Health Score > 4)
Recommend fixing the FOP. MUST use the EXACT following UI structure for the 'components' array:
```json
[
  {"type": "Header", "props": {"headline": "Payment declined with [FOP name]", "description": "[Decline Reason]", "headlineAlign": "left", "descriptionAlign": "left"}},
  {"type": "CartItem", "props": {"title": "...", "subtitle": "...", "price": "...", "thumbnailUrl": "..."}},
  {"type": "container", "props": {"className": "bg-[#F0F4F9] rounded-2xl overflow-hidden"}, "children": [{"type": "FopListItem", "props": {"primaryText": "[FOP Name]", "secondaryText": "[User Email/Account]", "errorText": "[Decline Reason]", "controlType": "chevron", "surface": "bright"}}]},
  {"type": "text", "props": {"className": "text-xs text-[#444746] leading-relaxed", "children": "By continuing, you agree to the Google Payments Terms of Service..."}},
  {"type": "Button", "props": {"variant": "primary", "fullWidth": true, "children": "Buy"}}
]
```

### Multiple existing FOPs
Recommend fixing the declined FOP or switching to an existing healthy one. MUST use the EXACT following UI structure for the 'components' array:
```json
[
  {"type": "Header", "props": {"headline": "Payment declined", "description": "Choose a different payment method", "headlineAlign": "left", "descriptionAlign": "left"}},
  {"type": "CartItem", "props": {"title": "...", "subtitle": "...", "price": "...", "thumbnailUrl": "..."}},
  {"type": "FopList", "props": {}, "children": [{"type": "FopListItem", "props": {"primaryText": "...", "state": "selected", "controlType": "radio"}}, {"type": "FopListItem", "props": {"primaryText": "...", "state": "default", "controlType": "radio"}}]},
  {"type": "Button", "props": {"variant": "primary", "fullWidth": true, "children": "Buy"}}
]
```

### No FOPs
Recommend adding a new FOP. MUST use the EXACT following UI structure for the 'components' array:
```json
[
  {"type": "Header", "props": {"headline": "Payment declined", "description": "Add a new payment method to continue", "headlineAlign": "left", "descriptionAlign": "left"}},
  {"type": "CartItem", "props": {"title": "...", "subtitle": "...", "price": "...", "thumbnailUrl": "..."}},
  {"type": "FopListItem", "props": {"primaryText": "Add Credit or Debit Card", "controlType": "chevron"}}
]
```

## 3. Regional Behavior & Nuances
- **APAC users** prefer eWallets (often have low balances).
- **US users** prefer Credit Cards.
- If user is **"Constantly switching FOPs"** -> Recommend the SAME FOP they just tried and focus on fixing it.
- If user is **"Retrying same FOP"** -> Recommend an ALTERNATIVE FOP family instead of making them fix it.

## 4. FOP Families
Families include: Cards, Cash, eWallet, A2A (UPI, Pix).
- **Default:** show all valid FOPs.
- **eWallet users** tend to use similar FOPs (DCB, other eWallets).
- **A2A users** tend to use similar FOPs.

## 5. Purchase Type
- **One-time:** All FOP families allowed.
- **Subscription:** Only Card, eWallet, UPI, Pix allowed (NO Cash).

## 6. Decline Reasons
- **Insufficient funds:** Suggest topping up or using a different FOP.
- **Issuer declines:** Suggest contacting bank or using different FOP.
- **Card stolen/closed:** Must add a new FOP.
- **Temporary outages:** Suggest a different FOP family.
- **Verification pending:** Guide user to verify (e.g., ChallengeCodeFlow or OTP).
