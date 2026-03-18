**Cornerstone Bank**

Corporate Expense Management Prepaid Card Program

\
**Solution Design**
## **1A. Program Architecture**
The program is structured across four layers, each aligned to regulatory ownership, fund custody, and transaction processing responsibilities under RBI PPI Master Directions 2021 and card network rules.

|**Layer**|**Role & Responsibility**|
| :- | :- |
|Cornerstone Bank|Licensed PPI issuer of record. Holds RBI PPI authorization. Owns float (the deposits metric). Manages settlement with card networks. Hosts the Program General Account (PGA).|
|M2P Fintech|Program manager and processor. Provides BIN sponsorship (Visa/MasterCard), card management system (CMS), authorization switch, spend control engine, real-time dashboard APIs, and corporate admin portal.|
|Corporate (e.g., ACME Corp)|Program participant. Funds the program via their current account, allocates balances to employees, configures spend controls. Liability is capped to prefunded pool balance.|
|Employee|End cardholder. Receives physical + virtual prepaid card mapped to a single full-KYC PPI wallet. Transacts on POS, eCom, and card-linked UPI (RuPay preferred for native UPI support).|

**Account & Ledger Structure**

No separate bank accounts are created for employees. All employee balances are ledger entries within M2P's CMS, backed by the PGA held at Cornerstone.

|**Account Layer**|**Description**|
| :- | :- |
|Corporate Current Account|Existing account at Cornerstone. Standard CA not part of the PPI structure. Source of funds.|
|Program General Account (PGA)|Escrow/nodal account held at Cornerstone. Holds aggregate float backing all issued PPIs. This is the balance Cornerstone's RMs track as a deposits metric. M2P exposes a real-time PGA balance feed to Cornerstone's RM dashboard or CBS via API/webhook.|
|Corporate Pool (Ledger)|Virtual balance within the PGA, maintained by M2P per corporate. Allocated from the PGA upon corporate load.|
|Sub-Pools (Optional)|Department or cost-centre level allocations. Useful for enterprise clients managing multiple teams or projects.|
|Employee Card Wallet|Individual full-KYC PPI wallet linked to one physical + one virtual card (same PAN, same wallet). Balance ≤ ₹2,00,000 per RBI PPI norms. UPI linked via VPA registered on Cornerstone or M2P co-branded app.|

**Fund Flow Step by Step**

|**Step**|**Action**|**Detail**|
| :- | :- | :- |
|1\. Load|Corporate CA → PGA|Corporate finance admin initiates transfer from their Cornerstone current account to the PGA. On credit confirmation, M2P updates the corporate pool ledger balance in real time via API/webhook.|
|2\. Allocate|PGA Pool → Employee Wallets|Admin allocates via M2P's corporate portal: PGA pool → individual card wallets (or sub-pools). This is a pure ledger movement no bank transfer involved. Changes take effect immediately.|
|3\. Authorize|Employee Transaction|Employee transacts → acquiring bank → Visa/MC/NPCI network → M2P's authorization switch. Control engine evaluates all checks in <300ms → approve/decline → back to network. A hold is placed on wallet balance at authorization to prevent overspend before settlement.|
|4\. Settle|Network → PGA Debit|Card networks settle with Cornerstone as issuer. PGA is debited based on settlement obligations. M2P nets all transactions and reconciles network settlement files against internal ledger. Card wallets are net-settled  not gross-debited per transaction.|
|5\. Recall|Wallets → CA|Admin triggers month-end sweep. Only available balance is recalled (ledger balance minus pending authorization holds). Expired holds release on T+5 to T+7 reconciliation cycle. Swept funds move: employee wallets → corporate pool → corporate current account.|

**UPI Enablement**

RuPay cards are preferred for native card-linked UPI support. The transaction flow is:

- Employee initiates UPI payment → UPI App → PSP → NPCI → M2P's authorization switch (acting on behalf of Cornerstone as issuer) → Card wallet
- Authorization passes through M2P's control engine identically to a card swipe same balance checks, MCC rules, and velocity limits apply across both channels
- VPA is registered on Cornerstone's bank-branded app or M2P's co-branded interface. This is critical for UPI fraud control (see Part 3)


##
##
##
##
##
## **1B. Spend Controls Implementation**
Spend controls operate at two levels: program-level (configured by M2P + Cornerstone, non-overridable) and card-level (configured by the corporate admin within those bounds). The control engine sits within M2P's authorization switch, evaluated in real time before every approve/decline.

|**Control Type**|**Configured By**|**How It Works at Authorization**|
| :- | :- | :- |
|MCC Blocks|Bank + M2P|Program-wide blocks set at BIN profile (e.g., MCC 6010/6011 for cash, 5921 for liquor). Cannot be overridden by corporate admin. Admin can further restrict  e.g., travel-only MCCs 3000–3999, 7011.|
|Per-Card Spend Limits|Corporate Admin|Per-transaction, daily, weekly, and monthly limits. Set via portal; changes propagate to CMS within 60 seconds. Employee receives SMS notification on limit change.|
|Channel Restrictions|Bank + Admin|POS / eCom / UPI / ATM toggles. Bank sets channel policy at BIN level; admin toggles within permitted bounds. ATM is OFF by default.|
|Balance Controls|System Enforced|Authorization switch checks available balance (ledger minus holds) before approval. No overdraft permitted on prepaid. Partial approval configurable per program.|
|Velocity Controls|Bank + Admin|Max transactions per day, max cumulative value per week. Prevents card sharing and misuse in field operations.|

**Decline Handling**

The control engine evaluates checks in this order: (1) card status → (2) balance → (3) MCC → (4) channel → (5) velocity/limit. The first failed check immediately returns an ISO 8583 decline code to the network.

|**Scenario**|**ISO 8583 Code**|**Notification**|
| :- | :- | :- |
|Insufficient funds|51|Employee: SMS/push  'Insufficient balance'|
|MCC not permitted|57|Employee: SMS/push  'Merchant category not allowed'|
|Restricted card / channel|62|Employee: SMS/push  'Transaction not permitted'|
|Spend limit exceeded|61|Employee: SMS/push  'Spend limit reached'|

Every decline is simultaneously visible on the corporate admin dashboard with timestamp, merchant name, amount, and reason in real time.

## **1C. Key Architecture Assumption**
- Cornerstone's CBS supports API-triggered fund transfers Cornerstone’s core banking system likely Finacle 10.x or Oracle FLEXCUBE exposes REST/SOAP APIs for near-real-time fund transfer triggers between the corporate current account and the PGA. 
- Cornerstone holds a valid RBI PPI issuer authorization The entire program structure Cornerstone as issuer of record, PGA hosted at Cornerstone, and regulatory ownership rests on Cornerstone holding an active PPI license under RBI PPI Master Directions 2021. 
- Cornerstone is a live NPCI member / UPI participant Card-linked UPI requires the issuing bank to be a UPI-enabled entity registered with NPCI. This design assumes Cornerstone is already live on the UPI platform. 
- M2P holds or directly sponsors the Visa/MasterCard BIN This design treats M2P as a principal or associate member of Visa/MasterCard with the ability to sponsor BINs. BIN sponsorship may alternatively come via a third-party sponsor bank. 
- All 500 pilot employees are India residents, and the program will be successfully delivered within the 12-week timeline with minimum KYC requirements fulfilled.


**Risk & Edge Cases\
\
Risk 1 Month-End Recall Racing Against Pending Authorizations**

|**Dimension**|**Detail**|
| :- | :- |
|Scenario|Corporate admin triggers bulk balance recall at 11:45 PM on the last day of the month. M2P's system sweeps 'available balance' from all 500 employee cards to the PGA. However, 37 employees used their cards at POS terminals in the last 2 hours  those transactions are authorized but not yet settled (settlement typically runs 24–48 hours post-authorization). If the recall sweeps the full ledger balance without accounting for pending holds, settlement files arriving the next day will have no funded backing  pushing the PGA into a shortfall.|
|Business Impact|Cornerstone faces a float shortfall of ₹5–15 lakh for a 500-card program (assuming ₹1,000–3,000 average outstanding auth per card). Ops team must manually reconcile and chase the corporate for top-up. Employees may have cards declined on Day 1 of the new month. Reputational risk to the program at launch.|
|Mitigation|**Product**: M2P's recall API must sweep only Available Balance = Ledger Balance Minus Authorization Holds. Requires M2P's CMS to maintain a real-time hold ledger. <br>**Operational**: Recall window defined as T+2 from last transaction date (e.g., sweep on 3rd of month for prior month).  <br>**Contractual**: Recall SLA defined as 'available balance only; settled balance sweep on T+2' in the program agreement between M2P and Cornerstone.|

##
##
## **Risk 2: MCC Misclassification Leading to Policy Breach**

|**Dimension**|**Detail**|
| :- | :- |
|Scenario|Corporate configures spend controls to block specific categories such as liquor or entertainment. However, merchant categorization is dependent on card network MCC tagging, which is often inconsistent in India. For example, a restaurant that serves alcohol may be tagged under a general dining MCC instead of liquor. As a result, a transaction that should be restricted gets approved because it passes MCC validation.|
|Business Impact|Unauthorized transactions occur despite configured controls, leading to policy violations. For regulated clients such as BFSI or pharma, this can trigger audit observations and internal compliance escalations. Repeated incidents reduce trust in the platform’s control framework and can impact program credibility, especially during early-stage deployment.|
|Mitigation||

||
| :- |

|||
| :- | :- |

|**Product:** Implement dual-layer controls combining MCC-based rules with merchant-level blacklisting for high-risk or known exceptions. Introduce real-time alerts for transactions occurring in borderline or potentially misclassified MCCs. <br>**Operational:** Conduct periodic audits of top merchants by spend volume to identify and correct misclassification patterns. Maintain a dynamic merchant exception list. <br>**Contractual:** Clearly communicate in client agreements that MCC classification is determined by card networks and may not be fully deterministic, with controls applied on a best-effort basis.|
| :- |

|||
| :- | :- |
## **Risk 3 Dual Dispute Pipeline on Card-Linked UPI Transactions**

|**Dimension**|**Detail**|
| :- | :- |
|Scenario|An employee pays ₹8,500 via card-linked UPI. The vendor claims non-receipt. The corporate raises a chargeback with Cornerstone. The dispute enters NPCI's UDIR (Unified Dispute and Issue Resolution) pipeline as a UPI dispute. Simultaneously, Cornerstone's card ops team opens a chargeback via Visa/Mastercard because the underlying instrument is a card. The transaction is now in two separate dispute pipelines. If M2P's system lacks deduplication, the employee may be credited twice once via UDIR auto-resolution (T+5) and once via the card chargeback process (T+30–45). Both credits flow from the PGA  Cornerstone's liability.|
|Business Impact|At scale 500 cards, UPI enabled even a 0.5% error rate on ₹2–3 crore monthly volume produces ₹1–1.5 lakh in unrecovered float per month. More critically, it creates regulatory exposure: RBI's grievance redressal framework requires disputes to be resolved, not duplicated. A failed audit on dispute handling could trigger a show-cause notice for Cornerstone.|
|Mitigation|**Product**: M2P must implement transaction-level dispute deduplication using the NPCI UPI transaction reference (UMN) and the card authorization ID (RRNO) as composite keys. Once a dispute is opened on either channel, the other must be locked.  <br>**Operational SOP**: Cornerstone's card ops team checks NPCI UDIR portal status before opening a card chargeback. A simple lookup tool and training are essential. <br>**Contractual**: Dispute handling SLA and double-credit liability must be clearly defined in the program agreement  recommend M2P indemnity clause for tech-layer errors.|

**Stakeholder Communication**
## **Context**
**Question from Cornerstone's Head of Corporate Banking (pre-sales call):**

"Our corporate clients are worried about fraud specifically, employees loading personal UPI apps linked to these cards and draining their balance. How do we prevent that?"

## **Response  as delivered on the call**

That is a legitimate concern, and the good news is it is fully addressed in how we have designed the program.

1. First, a card can only be linked to a UPI VPA through a registration flow that requires the card number and CVV. In our setup, these credentials are delivered exclusively through your bank's corporate admin portal  not directly to the employee. An employee cannot link the card to PhonePe or Google Pay without those credentials, which only the admin controls.

1. Second, we configure the program so that card-linked UPI is only permitted through a specific, whitelisted VPA  registered on your bank-branded app or M2P's co-branded interface. Any attempt to link the card to an unregistered UPI handle is blocked at the network layer before any transaction can occur.

1. Third, even if a UPI transaction does go through, it is still subject to the same MCC controls and daily spend limits the corporate admin has set. There is no way to spend outside the configured policy envelope, regardless of channel.

Your corporate clients retain full control: credentialed registration only, whitelisted VPAs only, and every transaction within the policy limits they define. We can demonstrate this in the pilot configuration before go-live.

##
##
##
##
##
## **Prioritization Trade-off: ATM Cash Withdrawal**
## **Recommendation: Defer ATM Access Do Not Include a Pilot Launch**

**The Core Trade-off**

Including ATM cash withdrawal at pilot launch requires RBI's enhanced PPI compliance review KYC uplift, AML thresholds, and specific provisions under PPI MD 2021 Section 9 for cash-out. This adds 4–8 weeks to RBI approval timelines, potentially pushing go-live from 12 weeks to 20+. A delay that affects all three pilot clients to accommodate one client's edge-case is an asymmetric risk the program cannot absorb at this stage.

**Decision Framework**

|**Option**|**Assessment**|
| :- | :- |
|Include at Pilot Launch|Delays all 3 clients by 4–8 weeks. Triggers enhanced AML/KYC compliance review. One client's requirement dictates the program's regulatory posture. Not recommended.|
|Defer to Phase 2 ✓ Recommended|Pilot proceeds on schedule with all 3 clients. ATM access scoped for Phase 2, with Cornerstone's compliance team proactively engaging RBI from day one of pilot launch.|
|Exclude Permanently|Not recommended. Cash access is a legitimate field-ops need. Permanent exclusion reduces Cornerstone's addressable market in future rollouts.|

**Workaround for the Logistics Company**

The logistics company's stated need is cash access for field agents in areas with limited POS coverage. Two practical alternatives within the pilot's regulatory boundaries:

|**Workaround**|**How It Works**|**Limitations**|
| :- | :- | :- |
|PoS Cash-Back on Full-KYC PPI Cards|RBI PPI MD 2021 permits cash withdrawal at PoS terminals for full-KYC PPIs  up to ₹2,000 per transaction, ₹10,000 per month. Many Kirana stores, petrol pumps, and FMCG retailers in tier-3 locations are PoS-enabled and offer cash-back. This does not require ATM enablement on the BIN and avoids the compliance trigger.|Requires employee to hold full-KYC PPI (not semi-closed). Monthly limit of ₹10,000 may not meet all field agents' cash needs. Coverage depends on PoS density in the specific geography.|
|Petty Cash Float via Team Lead Card|The corporate pre-loads a slightly higher balance onto a designated team lead card per zone. The team lead draws PoS cash-back and distributes to agents needing cash. Operationally manageable across a 12-week pilot with 300 field agents organized in teams.|Not a scalable long-term solution. Requires internal process discipline from the logistics company. Best treated as a tactical bridge for the pilot window only.|

|<p>**Important regulatory note**</p><p>A commonly cited workaround  UPI-based cash withdrawal at BC agent points  does not apply here. AePS (Aadhaar Enabled Payment System) at BC agents draws from a linked bank savings account, not from a PPI wallet. There is no mechanism for a BC agent to dispense cash against a prepaid card balance. Additionally, cash withdrawal is not permitted at all on small/semi-closed PPIs under RBI rules  only full-KYC PPIs permit it, and only via ATM or PoS cash-back channels.</p>|
| :- |

**Framing for Cornerstone's Product Head**

- Here is where I want to be direct: we have a choice between closing the pilot with all three clients on time, or adding a capability that triggers a compliance review that could delay everyone by two months. I would recommend against letting one client's edge-case hold the program hostage.
- The logistics company's field agents can be served through PoS cash-back on their full-KYC cards it covers the majority of their cash need within the pilot's regulatory framework. I can walk through this with them before pilot kickoff so expectations are set correctly.
- For Phase 2, I would suggest your compliance team begin the RBI engagement on ATM enablement the day we launch the pilot. By the time we have pilot data and are ready to scale, the regulatory groundwork is already laid. We keep all three clients in, go live on time, and have a credible path to full ATM access post-pilot.
- The pilot's success depends on demonstrating the core expense management value cleanly. Adding complexity now risks the whole program not just this one feature.





