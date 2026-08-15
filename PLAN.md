# Kathrose Student Residence Website Plan

| Status | Detail |
| --- | --- |
| Document | Working design plan |
| Prepared | August 15, 2026 |
| Current phase | Strategy, content architecture, and visual direction |
| Next phase | Complete operational content, then make interface decisions during implementation |

## Project brief

Create a bilingual marketing website for a supervised student residence at **25 Kathrose Drive, North York, Ontario M3B 1G7**. The residence offers furnished rooms, prepared meals, an on-site resident host or supervisor, and transportation along select school routes.

The website must help prospective students and parents understand the living arrangement, inspect the property, compare room pricing and availability, and inquire. It should present a comfortable, well-managed student home, not a conventional apartment rental, institutional dormitory, or vacation property.

This plan defines strategy, information architecture, content requirements, and visual direction. Typography, colour, hero composition, grids, components, and interactions remain open until the property content is complete and implementation begins.

## 1. Confirmed facts and planning decisions

### Property and service

| Item | Confirmed information |
| --- | --- |
| Property working name | Kathrose House or Kathrose Residence |
| Umbrella brand | `[PLACEHOLDER: reusable multi-property brand]` |
| Address | 25 Kathrose Drive, North York, Ontario M3B 1G7 |
| Residence model | Shared student accommodation with a resident host or supervisor |
| Primary audiences | International high-school students; college and university students |
| Meals | Provided |
| Transportation | Pickup and drop-off along select routes |
| Contact | (437) 533-8888 |
| Public information | Address, pricing, and room availability may be published |
| Languages | English and Simplified Chinese |
| Existing media | Thirteen professional property photographs |

### Settled direction

| Decision | Direction |
| --- | --- |
| Offer | Individual student accommodation, not an entire-house rental |
| Differentiators | Meals, resident support, and select-route transportation |
| Conversion model | Inquiry, not instant booking |
| Visual foundation | Existing property photography |
| Aesthetic | Warm editorial minimalism |
| Visual balance | Approximately 70% residential hospitality and 30% functional clarity |
| Implementation scope | Defer detailed visual and component decisions |

## 2. Operational information required before publication

Keep these placeholders visible in planning materials and unpublished in the live site.

| Area | Information required |
| --- | --- |
| Room inventory | Room names or identifiers; private or shared occupancy; bed configuration; dimensions; bathroom arrangement; study setup; storage; current photographs |
| Pricing and availability | Monthly price; inclusions; deposit and payment terms; status or available date; earliest move-in date; minimum stay |
| Utilities and facilities | Included utilities and Wi-Fi; laundry access and usage limits |
| Meals | Number and schedule of meals; weekday and weekend differences; dietary accommodations; kitchen access |
| Transportation | Schools, areas, or routes served; schedule; eligibility; capacity; additional costs |
| Residence operations | Resident host's role; house rules; visitor policy; quiet hours; emergency and overnight arrangements |
| Special accommodation | Whether parent-accompanied accommodation remains available; occupancy, duration, and pricing conditions |
| Inquiry process | Preferred channels beyond phone or text; response owner; viewing process |
| Privacy and terms | Accommodation terms; inquiry-form privacy requirements; consent for any identifiable people in photographs |

## 3. Position the offer as a supervised student home

### Category and terminology

Use **student residence** as the main English category. Use **resident-supervised student home** where more precision is useful.

Use **学生寄宿住所** or **学生寄宿家庭** in Chinese, depending on how strongly the family-style host relationship should be emphasized. Choose natural terminology for the intended families rather than translating the English label literally.

| Avoid as the primary label | Reason |
| --- | --- |
| Room rental | Omits meals, supervision, and transportation |
| Boarding house | Sounds institutional and may carry regulatory connotations |
| Dormitory | Suggests a school-operated building rather than a residential home |
| Luxury residence | Makes an unsupported promise unless service and pricing justify it |

### Core value proposition

> A comfortable, supervised student residence in North York with furnished accommodation, prepared meals, and transportation along select school routes.

The offer is more than a bedroom: residents receive day-to-day support, prepared food, transportation assistance, and a shared student environment.

### Brand signals

| Communicate | Avoid implying |
| --- | --- |
| Warmth | An improvised or informal operation |
| Supervision | Restrictive control |
| Quality | Unsupported luxury |
| Community | A noisy or highly social house |
| Convenience | Unstated conditions or universal service |
| Professional care | An institution |

### Brand architecture and domain

Treat **北约克专业学生宿舍** as a category description, not a brand name. Render it naturally as **professionally managed student residence in North York**, or use **North York student residence** as a shorter heading. Do not insert **professional** mechanically into the English brand.

Use a location-independent umbrella brand with property-level names:

```text
[Umbrella Brand] Student Living
├── Kathrose House — 25 Kathrose Drive
├── [Second Property] House
└── [Third Property] House
```

The umbrella brand should be easy to pronounce in English and Mandarin and broad enough for supervised homestay-style residences and more independent student housing. Property names may use a street or neighbourhood because they identify one location.

| Domain role | Pattern |
| --- | --- |
| Preferred | `[brand]living.ca` |
| Clear alternative | `[brand]studentliving.ca` |
| Action-oriented alternative | `live[brand].ca` |
| Property page | `[brand-domain]/residences/kathrose` |

Prefer `.ca` because the properties and service are Canadian. Acquire the matching `.com` when reasonably priced and redirect it to `.ca`. Keep `kathrose`, `northyork`, and individual school names out of the master domain if expansion is plausible.

## 4. Serve parents first without excluding independent students

| Audience | Priorities | Content emphasis |
| --- | --- | --- |
| Chinese-speaking parents of international high-school students | On-site adult presence; meals; school transportation; study environment; room and bathroom; price inclusions; reliable contact | Daily support, practical supervision, food, transportation, cleanliness, and communication |
| College and university students | Price; private or shared room; inclusions; school and transit access; independence; visitor rules; move-in date | Convenience, furnished accommodation, predictable costs, availability, transit, and house rules |
| Parents seeking accompanied accommodation | Bed arrangement; room size; meal inclusion; duration; suitability; price | Publish only if this offer remains current |

Shared sections should use neutral terms such as **resident host**, **on-site support**, and **student-focused environment**. Reserve explicit supervision language for high-school family content. Do not describe every resident as a child or imply that post-secondary students need active supervision.

### Primary user journeys

| Journey | Decision path |
| --- | --- |
| High-school student's parent | Arrives from Chinese-language promotion or referral → confirms location, supervision, meals, and transportation → reviews property and rooms → checks daily-life details, price, and availability → calls, texts, or submits an inquiry |
| College or university student | Arrives from search, listing, or shared link → checks price, availability, room type, and inclusions → reviews transit and school access → checks independence and house rules → requests a room or viewing |
| Parent seeking accompanied accommodation | Confirms that the option is current → reviews bed arrangement, room size, meals, duration, and price → contacts the residence |

## 5. Website goals and boundaries

### Goals

1. Explain the residence model within the first screen.
2. Establish that the property and photographs are real.
3. Make meals, on-site support, and transportation prominent.
4. Explain room types, pricing, inclusions, and availability without requiring an initial call.
5. Give parents enough confidence to inquire.
6. Make mobile calling and texting effortless.
7. Provide complete English and Simplified Chinese experiences without mixing languages in the interface.
8. Keep prices and availability easy to update.

### Initial non-goals

| Excluded feature | Reason |
| --- | --- |
| Instant booking or automatic acceptance | Inventory and resident fit require confirmation |
| Online rent or deposit payments | Adds operational and security cost before demand warrants it |
| Resident accounts or authentication | Does not support the initial marketing journey |
| Live availability calendar | Manual status is sufficient and more credible initially |
| Complex content-management system | The content model is small and updates are limited |
| Current-resident profiles or photographs | Creates unnecessary privacy risk |
| Fabricated testimonials or ratings | Undermines trust |
| Generic stock student photography | Does not prove the property or service |
| Automated translation widget | Cannot provide audience-appropriate bilingual content |

## 6. Use one focused page per language

Use section links rather than unnecessary subpages:

- Overview
- Rooms
- Meals and Living
- Transportation
- Gallery
- FAQ
- Contact
- `EN / 中文`

### 6.1 Opening section: explain the offer

Include:

- Residence name and North York location
- One-sentence value proposition
- Primary CTA: **Check availability / 咨询空房**
- Secondary CTA: **Explore the residence / 查看住所**
- **Call or text (437) 533-8888**
- Furnished rooms, meals, resident host, and select-route transportation as compact confirmed highlights

Use `dining-view.jpg` as the leading image candidate because it connects the shared environment to the meal offering. `bedroom.jpg` or `primary-bedroom.jpg` and `backyard.jpg` can support it in a restrained composition. Keep text clear of important room details.

### 6.2 Service summary: show what is included

Present these items with one factual sentence each:

- Resident host or supervisor
- Prepared meals
- Furnished room options
- Transportation along select routes
- Shared living and recreation areas
- North York transit access

Avoid claims such as “premium experience” or “everything you need.”

### 6.3 Residence overview: distinguish the living model

Explain:

- The residential, study-oriented environment
- Shared dining and student interaction spaces
- On-site support
- Suitability for high-school and post-secondary students
- Expectations for shared living

Distinguish Kathrose from both an impersonal dormitory and an unsupervised rooming arrangement.

### 6.4 Rooms: answer high-intent questions

Each room entry should include:

| Category | Required information |
| --- | --- |
| Identity | Room name or neutral identifier; current photographs |
| Occupancy | Private or shared; maximum occupants; bed configuration |
| Physical details | Approximate dimensions; bathroom; closet and storage; desk or study setup |
| Commercial details | Monthly price; included services; availability status or date |
| Action | Inquiry CTA associated with that room |

Source material suggests these provisional accommodations, all subject to confirmation:

- `[PLACEHOLDER: room with two queen beds; confirm shared, flexible, or parent-and-student occupancy]`
- `[PLACEHOLDER: south-facing private suite]`
- `[PLACEHOLDER: large suite with oversized walk-in closet; confirm whether this is the south-facing suite]`
- `[PLACEHOLDER: room or suite associated with renovated bathroom facilities]`

Use manual labels: **Available**, **Available from [date]**, **Waitlist**, or **Currently occupied**. Do not imply real-time inventory unless it is maintained as such.

### 6.5 Meals and daily life: make the service concrete

Publish:

- Meal schedule and price inclusion
- Typical cuisine and variety
- Weekday and weekend differences
- Dietary accommodation policy
- Resident kitchen access
- Dining timing and expectations

Use `kitchen.jpg`, `dining-room.jpg`, `dining-view.jpg`, and representative meal photographs once available.

Do not translate **专业阿姨** as “professional auntie.” Use **resident host**, **resident caregiver**, or **house manager**, based on the confirmed role.

### 6.6 Community and supervision: define support accurately

Explain:

- The resident host's role
- Day-to-day student support
- Shared dining and recreation spaces
- Study and quiet expectations
- Parent or guardian communication, where applicable
- Emergency and overnight arrangements

Separate confirmed operating practices from aspirations. Never promise absolute safety.

### 6.7 Transportation and location: state convenience and limits

Publish the address as:

> 25 Kathrose Drive  
> North York, Ontario M3B 1G7

Add:

- Embedded or linked map
- Nearby transit stops, routes, and approximate walking times
- Schools or areas served by residence transportation
- Morning and afternoon service expectations
- Eligibility, scheduling, capacity, and additional-cost conditions

Until routes are confirmed, say **transportation available along select school routes**, not universal school transportation.

### 6.8 Gallery: organize visual evidence

Use an editorial gallery with varied image sizes and an accessible full-screen viewer. Avoid an undifferentiated grid.

| Group | Current photographs |
| --- | --- |
| Exterior and grounds | `front.jpg`, `back.jpg`, `backyard.jpg`, `back-patio.jpg`, `balcony.jpg` |
| Shared living | `living-entry.jpg`, `living-room.jpg` |
| Dining and kitchen | `dining-view.jpg`, `dining-room.jpg`, `kitchen.jpg` |
| Accommodation | `bedroom.jpg`, `primary-bedroom.jpg` |
| Bathroom | `bathroom.jpg` |

### 6.9 FAQ: resolve practical objections

Answer only confirmed questions:

- Who can apply?
- Are rooms private or shared?
- What does the monthly price include?
- How many meals are provided?
- Which schools or routes receive transportation?
- Can dietary needs be accommodated?
- Can a parent stay with a student?
- What is the minimum stay?
- Is a deposit required?
- What are the visitor and quiet-hour rules?
- How is room availability confirmed?
- How can a family arrange a viewing?

Keep answers short and factual. Do not publish unanswered questions.

### 6.10 Inquiry: qualify the conversation

Display **Call or text: (437) 533-8888** and provide a concise form.

| Field | Requirement |
| --- | --- |
| Student | Name; age or education level; current or intended school |
| Stay | Desired move-in date; expected length; preferred room or occupancy |
| Contact | Parent or guardian name where applicable; telephone or email; preferred language |
| Service needs | Dietary or transportation requirements |
| Context | Additional message |

Use **Check availability**, **Request information**, or **Arrange a viewing**. Avoid **Book now**, which implies automatic acceptance and confirmed inventory.

## 7. Treat English and Chinese as distinct, equivalent experiences

| Requirement | Direction |
| --- | --- |
| Routes | `/` for English; `/zh` for Simplified Chinese |
| Switcher | Persistent `EN / 中文` in desktop and mobile navigation |
| Campaign links | Chinese advertisements open the Chinese version |
| Shared facts | Prices, availability, and operating details remain equivalent |
| Adaptation | Emphasis may differ by audience; facts may not |
| Translation | Write intentionally in each language; do not expose browser-generated translation |

### Voice by language

| English | Simplified Chinese |
| --- | --- |
| Direct, warm, specific, and residential | Natural writing for families, not literal translation |
| Explain supervision through practical details | Emphasize food, transportation, room configuration, and daily support |
| Use **students and families** when both groups are relevant | Reassure without absolute claims or classified-listing hype |
| Avoid generic luxury language and phrases such as “where comfort meets convenience” | Remove source-platform fragments such as **首页**, **发现**, dates, read counts, and HTML markup |

### Working opening copy

English:

> **A comfortable student home in North York**  
> Furnished rooms, prepared meals, an on-site resident host, and transportation along select school routes.

Chinese:

> **北约克舒适学生寄宿住所**  
> 提供家具齐全的房间、日常餐食、住家照顾及指定学校路线接送。

Refine both versions during copywriting.

## 8. Expand photography before final production

| Current strengths | Current gaps |
| --- | --- |
| Consistent professional real-estate photography | Only two bedroom photographs |
| Bright, neutral interiors | No mapping between photographs and rentable rooms |
| Strong shared living and dining coverage | No visible desks or dedicated study setups |
| Attractive outdoor spaces | One bathroom photograph and no laundry photograph |
| Wide-layout suitability | No meal or transportation photography |
| Real visual evidence of the property | Staging sometimes obscures student use |

### Required shot list

- Complete set for every rentable room
- Desk, study setup, closet, and storage in each room
- Every relevant private or shared bathroom
- Laundry facilities
- Main resident entrance and circulation areas
- Representative meals across several days
- Student-specific common areas, if any
- Transportation vehicle, only if consistently used and appropriate to show
- Resident host, only with explicit consent

Do not use generated or stock images to represent the property, rooms, meals, host, or transportation.

## 9. Design for mobile, bilingual content, and accessibility

### Responsive priorities

| Mobile | Desktop |
| --- | --- |
| Keep address, price, and availability scannable | Use broader editorial photography compositions |
| Make the phone number tappable | Keep room facts adjacent to photographs |
| Keep **Check availability** persistent but unobtrusive | Control page width for readability |
| Keep language switching visible | Make the long page easy to scan through navigation |
| Never hide room facts behind hover | Preserve clear information hierarchy |
| Support touch and keyboard gallery control | Avoid compositions that depend on one language's text length |
| Prevent maps from trapping page scroll | Test English and Chinese layouts independently |

### Accessibility requirements

- Meet WCAG AA colour contrast.
- Provide descriptive alternative text for property photographs.
- Make every control keyboard accessible with a visible focus state.
- Associate form fields with labels and provide clear validation messages.
- Keep essential information out of images.
- Avoid automatic carousels and unpausable motion.
- Respect reduced-motion settings.
- Use appropriate Chinese fonts and line height.

## 10. Build a simple, maintainable first version

### Search themes

| English | Simplified Chinese |
| --- | --- |
| Student residence North York | 北约克学生宿舍 |
| Student homestay North York | 北约克寄宿家庭 |
| Student accommodation with meals Toronto | 多伦多学生寄宿 |
| International student housing North York | 留学生住宿包餐 |
| Student housing with school transportation | 北约克学生接送 |

Use only accurate, confirmed service areas in metadata. The address may be public, but structured data must not expose personal details about the resident host or occupants.

### Technical architecture

- Responsive static website
- Separate English and Chinese routes
- Shared structured data for prices and availability
- Room and service content separated from layout
- Optimized responsive image formats generated from supplied originals
- Manual room-availability updates
- Lightweight inquiry form plus direct phone and text contact
- No authentication, payments, or resident portal
- Privacy-respecting analytics only when operationally useful

### Measure decisions, not traffic volume

Track:

- Phone and text link clicks
- Inquiry-form starts and completions
- Room-specific inquiry clicks
- Language selection
- Engagement with transportation and pricing sections

Do not add extensive behavioural tracking without a defined operational use.

## 11. Protect trust through accurate operations

### Publication rules

- The full address is approved for publication.
- Do not identify or photograph current residents without explicit consent.
- Do not publish occupancy details that reveal who lives in a room.
- Avoid claims such as **completely safe**, **guaranteed admission**, or **transportation to every school**.
- Distinguish included services from optional or route-dependent services.
- Show when public availability was last updated.
- Request only information needed to assess fit and arrange contact.

### Content ownership

Assign an owner and update expectation for each changing fact:

| Content | Maintenance requirement |
| --- | --- |
| Room prices | Update before any price change takes effect |
| Availability | Keep status and “last updated” date current |
| Transportation | Update routes, schedule, capacity, and costs together |
| Contact number | Verify across both languages and metadata |
| Meal inclusions | Keep schedules, dietary terms, and price inclusions aligned |
| House rules | Publish the current approved version |
| Property media | Replace photographs after material room or bathroom changes |

A stale availability label is worse than **Contact for current availability**. Publish fewer time-sensitive details if reliable updates cannot be maintained.

## 12. Apply warm editorial minimalism

The site should feel like a thoughtfully managed home presented with the restraint of a modern editorial publication. **Warm editorial minimalism** combines residential reassurance with clear accommodation information. It should feel personal without becoming rustic, sentimental, busy, or informal.

> **70% warm residential hospitality, 30% contemporary functional clarity**

### Design principles

| Principle | Expression |
| --- | --- |
| Warm and residential | Use photography, writing, spacing, and material-inspired colour relationships to convey care |
| Clean and restrained | Give each section one primary focal point and a clear hierarchy |
| Photography-led | Let real property images carry emotion; keep graphics secondary |
| Professional but personal | Reassure parents without corporate or institutional styling |
| Elevated but accessible | Signal quality without exclusivity, luxury pricing, or hotel-level service |
| Information-forward | Keep price, availability, meals, room arrangements, and transportation scannable |
| Bilingual by design | Give English and Chinese equal compositional consideration |
| Audience-balanced | Reassure parents while preserving student dignity and independence |

The Chinese version may emphasize reassurance and daily care; the English version may emphasize accommodation and convenience. Both must use the same design system and factual content.

### Avoid

- Busy collages and competing focal points
- Generic rental-marketplace or property-search styling
- Corporate or institutional student-housing aesthetics
- Rustic, farmhouse, or sentimental homestay imagery
- Luxury real-estate or hotel presentation
- Excessive cards, badges, shadows, gradients, glass effects, or animation
- Child-oriented design that alienates older students
- University-party imagery
- Decorative choices that obscure prices, availability, or service conditions

### Decide during implementation

1. Colour palette and contrast system
2. English and Chinese typography pairing
3. Hero composition and image crops
4. Grid, spacing, border, corner, and shadow language
5. Navigation and language switcher
6. Room presentation
7. Gallery layout and viewer behaviour
8. Whether icons add information
9. Animation and transition restraint
10. Mobile contact and inquiry treatment

Derive these decisions from the selected direction and test them against actual photography, bilingual copy, room data, and responsive layouts.

## 13. Content-completion templates

### Room

```text
Room name or identifier:
Private or shared:
Maximum occupants:
Bed configuration:
Bathroom arrangement:
Approximate size:
Desk included:
Storage:
Monthly price:
Deposit:
Available from:
Meals included:
Utilities and Wi-Fi included:
Transportation eligibility:
Minimum stay:
Associated photographs:
Additional notes:
```

### Transportation

```text
School, area, or route:
Morning pickup window:
Afternoon return window:
Days offered:
Included or additional cost:
Eligibility or capacity limit:
Contact process for route confirmation:
```

### Meals

```text
Meals provided each day:
Weekday schedule:
Weekend schedule:
Typical cuisines:
Dietary accommodations:
Kitchen access:
Meals included in monthly price:
```

## 14. Implementation-readiness checklist

Implementation can begin when:

- [ ] Every rentable room is identified and mapped to photographs.
- [ ] Price and availability placeholders are resolved.
- [ ] The resident host's role is accurate and approved.
- [ ] Meal and transportation details are specific enough to publish.
- [ ] English and Chinese content is reviewed for factual equivalence.
- [ ] The inquiry channel and response owner are confirmed.
- [ ] House, privacy, and accommodation terms are supplied.

Until then, this document remains the working plan and decision record.
