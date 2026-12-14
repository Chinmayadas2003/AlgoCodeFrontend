# Portfolio architectures

These are proposed production targets, not claims of deployed infrastructure. Names and links reflect intended responsibilities; actual integrations and data flows must be validated against each repository before implementation.

## AlgoCode — target

```mermaid
flowchart TD
    Browser[Browser] --> CDN[Vercel frontend]
    Browser --> Edge[API gateway and authentication]
    Edge --> Problem[Problem API]
    Edge --> Submission[Submission API]
    Problem --> ProblemDB[(Problem database)]
    Submission --> SubmissionDB[(Submission database)]
    Submission --> Problem
    Submission --> Queue[(Redis job queue)]
    Queue --> Worker[Persistent evaluator worker]
    Worker --> Sandbox[Isolated execution sandbox]
    Worker --> Results[Result storage and delivery]
    Results --> SubmissionDB
```

Current evidence: the frontend has a Vercel preview; Problem-service and Submission-Service have MongoDB integrations, and submission jobs use BullMQ. The evaluator uses Docker containers. Result persistence and the end-to-end data flow are targets to verify, not established live integrations. Vercel Functions cannot host the persistent Docker worker as currently designed. Authentication, strong untrusted-code isolation, quotas, private networking, secret management, monitoring, dead-letter handling and backups remain production requirements.

## Uber — proposed target

```mermaid
flowchart TD
    Client[Rider and driver clients] --> Edge[Gateway and identity]
    Edge --> Trips[Trips API]
    Edge --> Location[Location service]
    Trips --> Data[(Transactional database)]
    Location --> Geo[(Geospatial store)]
    Trips --> Events[(Event queue)]
    Events --> Notify[Notification workers]
```

Current repository: Express, MongoDB, Redis and a persistent Socket.IO server. The review branch adds authenticated driver socket registration; live integration and wider authorization remain unverified. The diagram is a production target; maps, payments and event-driven components are not verified as implemented. Production would also need authorization, idempotency, observability and location privacy controls.

## Quora — proposed target

```mermaid
flowchart TD
    Client[Web client] --> CDN[Frontend and CDN]
    Client --> API[API and authentication]
    API --> Content[Questions and answers]
    API --> Social[Votes and follows]
    Content --> DB[(Transactional database)]
    Social --> DB
    Content --> Queue[(Event queue)]
    Queue --> Search[Search indexer]
    Search --> Index[(Search index)]
```

Current repository: Express and MongoDB with users, questions, answers, comments and likes. Current write and user-data endpoints lack authentication and authorization. Search and event-driven components are proposed, not verified as implemented. Production needs moderation, rate limits, access control, backups and observability.
