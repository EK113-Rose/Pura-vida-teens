# How Pura Vida Teens works

**In one sentence:** a family picks a service on our website, fills in the booking form, and the booking lands in our team email so we can reply within 24 hours.

## 1. How a booking reaches us

```mermaid
flowchart LR
    A["📱 A family's phone<br/>picks a service and a teen"] --> B["🌴 Our website<br/>Next.js on GitHub Pages"]
    B --> C["✉️ Web3Forms<br/>turns the form into an email"]
    C --> D["📥 Our team Gmail<br/>a parent sees every booking"]
    D --> E["💬 We reply<br/>within 24 hours"]
```

## 2. What a family does on the site

```mermaid
flowchart LR
    H[Home] --> S[Pick a service]
    S --> T[Pick a teen<br/>optional]
    T --> F[Booking form]
    S --> F
    F --> Y[Thanks! We reply<br/>within 24 hours]
    Y -.-> P[Pay cash after the job<br/>online payments coming soon]
```

## 3. How we change the site

```mermaid
flowchart LR
    U[We ask Claude<br/>for a change] --> G[Claude updates<br/>our code on GitHub]
    G --> A[GitHub tests<br/>every page and link]
    A --> L[Site goes live<br/>automatically]
```

## The parts

| Part | What it does | Cost |
|---|---|---|
| **What people see** | A Next.js website with 4 pages: Home, Services, Our team and Book. Made for phones first. | Free |
| **The rules** | A family picks a service, can pick a teen, and sends the booking form. A hidden trap blocks spam robots. | Free |
| **The data** | Teens, services and prices live in one file: `content/teens.json`. Bookings are not stored. They go straight to our team email. | Free |
| **Where it lives** | Online at [ek113-rose.github.io/Pura-vida-teens](https://ek113-rose.github.io/Pura-vida-teens/), hosted by GitHub Pages. | Free |
| **API inside** | Web3Forms turns each booking into an email. No AI runs inside the site. | Free |
| **Built with** | Claude wrote and pushed the code from our iPads. | Claude Pro |

## Safety and privacy

- First names only. No last names, photos of our faces, ages, phone numbers or home addresses.
- Every booking goes to a team email that a parent can see, and a parent checks each job.
- No database, so we don't store anything about families.

## Our tradeoff

No database and no logins keeps the site free and simple. The cost: families pay in cash after the job for now, and we add new teens by asking Claude to update one file.

## What's next

1. Online payments
2. Teen logins, so each teen can update their own profile
3. Reviews from families
