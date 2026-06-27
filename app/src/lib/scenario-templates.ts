// Pre-built scenario templates for quick scenario creation.
// Each template provides a markdown skeleton users can customize.

export interface ScenarioTemplate {
  id: string
  title: string
  category: string
  difficulty: string
  icon: string
  description: string
  content: string
  tags: string[]
}

export const SCENARIO_TEMPLATES: ScenarioTemplate[] = [
  {
    id: 'incident-postmortem',
    title: 'Incident Postmortem',
    category: 'incident',
    difficulty: 'advanced',
    icon: '🚨',
    description: 'Blameless postmortem for a production incident with timeline, root cause, and action items.',
    tags: 'postmortem, incident, sre, production',
    content: `## Summary

Brief one-paragraph summary of what happened, the impact, and how it was resolved.

## Impact
- **Duration**: [e.g. 47 minutes]
- **Users affected**: [e.g. ~12% of active users]
- **Revenue impact**: [if applicable]

## Timeline (UTC)
| Time | Event |
|------|-------|
| 00:00 | First alert fired |
| 00:05 | On-call acknowledged |
| 00:12 | Incident declared SEV-2 |
| 00:30 | Mitigation applied |
| 00:47 | Full recovery |

## Root Cause
Describe the technical root cause. Be specific about the failure mechanism.

## Contributing Factors
- Factor 1
- Factor 2

## What Went Well
- Detection was fast
- Runbook was up to date

## What Went Wrong
- Missing alert for this failure mode
- ...

## Action Items
- [ ] Action 1 (owner, due date)
- [ ] Action 2 (owner, due date)

## Lessons Learned
Key takeaways for the team and organization.`,
  },
  {
    id: 'architecture-review',
    title: 'Architecture Review',
    category: 'architecture',
    difficulty: 'advanced',
    icon: '🏗️',
    description: 'Document and review a system architecture with trade-offs and decisions.',
    tags: 'architecture, design, review, system-design',
    content: `## Overview
What system does this architecture serve? What are the key business requirements?

## Context
- **Scale**: [requests/sec, users, data volume]
- **SLAs**: [latency, availability targets]
- **Constraints**: [budget, team size, compliance]

## Architecture Diagram
[Describe or attach a diagram of the major components and data flow]

## Components
### Component A
- **Purpose**:
- **Technology**:
- **Scaling**:

### Component B
- **Purpose**:
- **Technology**:
- **Scaling**:

## Data Flow
Describe how data moves through the system end-to-end.

## Key Decisions
| Decision | Options Considered | Choice | Rationale |
|----------|-------------------|--------|-----------|
| Database | SQL vs NoSQL | PostgreSQL | ACID needed, team expertise |

## Trade-offs
- **Traded X for Y** because...

## Failure Modes
- What happens if Component A fails?
- What happens during a region outage?

## Future Evolution
How will this architecture need to change as we grow?`,
  },
  {
    id: 'migration-plan',
    title: 'Migration Plan',
    category: 'migration',
    difficulty: 'expert',
    icon: '🚚',
    description: 'Step-by-step migration plan with risk mitigation and rollback strategy.',
    tags: 'migration, migration-strategy, rollback, cutover',
    content: `## Migration Goal
What are we migrating from and to? Why?

## Current State
Describe the existing system, its pain points, and technical debt.

## Target State
Describe the desired end state and its benefits.

## Migration Strategy
[Strangler fig | Big bang | Phased | Blue-green]

## Phases
### Phase 1: Preparation
- [ ] Set up new environment
- [ ] Build data migration tooling
- [ ] Establish monitoring

### Phase 2: Shadow Mode
- [ ] Run new system in parallel
- [ ] Validate data parity
- [ ] Performance test

### Phase 3: Cutover
- [ ] Switch traffic
- [ ] Monitor for issues
- [ ] Keep rollback ready

### Phase 4: Cleanup
- [ ] Decommission old system
- [ ] Remove feature flags

## Risk Mitigation
| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Data loss | Low | Critical | Backups + dry runs |

## Rollback Plan
How do we revert if things go wrong?

## Success Criteria
How will we know the migration succeeded?`,
  },
  {
    id: 'security-incident',
    title: 'Security Incident Report',
    category: 'security',
    difficulty: 'expert',
    icon: '🔐',
    description: 'Security breach or vulnerability report with detection, response, and hardening.',
    tags: 'security, breach, vulnerability, incident-response',
    content: `## Incident Summary
What was the security incident? When was it detected?

## Detection
- **Detected by**: [internal team / researcher / monitoring]
- **Detection method**: [how it was found]
- **Time to detection**: [e.g. 6 hours after occurrence]

## Scope
- **Systems affected**:
- **Data exposed**:
- **Users impacted**:

## Root Cause
Technical root cause of the security issue.

## Attack Vector / Vulnerability
Describe how the issue was exploited or could be exploited.

## Response
1. Immediate containment
2. Investigation
3. Eradication
4. Recovery

## Timeline
| Time | Action |
|------|--------|
| T+0 | Incident detected |
| T+15m | Containment started |
| T+2h | Root cause identified |
| T+6h | Fix deployed |

## Hardening Actions
- [ ] Short-term fix
- [ ] Long-term architectural improvement
- [ ] Process change

## Compliance & Notification
- Regulator notification status
- Customer notification status
- Legal involvement

## Lessons Learned
What will we do differently to prevent recurrence?`,
  },
  {
    id: 'optimization-case',
    title: 'Optimization Case Study',
    category: 'optimization',
    difficulty: 'intermediate',
    icon: '⚡',
    description: 'Performance or cost optimization with before/after metrics and approach.',
    tags: 'optimization, performance, cost, finops',
    content: `## Problem
What was slow or expensive? Quantify the baseline.

## Baseline Metrics
- **Metric 1**: [before value]
- **Metric 2**: [before value]
- **Cost**: [if applicable]

## Approach
What optimization strategy did you use and why?

## Implementation
Step-by-step what you changed:
1. Change 1
2. Change 2
3. Change 3

## Results
| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| Latency p99 | 500ms | 120ms | 76% ↓ |
| Cost/mo | $10K | $4K | 60% ↓ |

## Trade-offs
What did you give up? (e.g. complexity, flexibility)

## Reproducibility
Can others apply this? What are the prerequisites?

## Next Steps
Future optimization opportunities.`,
  },
  {
    id: 'deployment-strategy',
    title: 'Deployment Strategy',
    category: 'deployment',
    difficulty: 'intermediate',
    icon: '🚀',
    description: 'Document a deployment strategy with safety mechanisms and automation.',
    tags: 'deployment, ci-cd, release, zero-downtime',
    content: `## Overview
What are we deploying and what strategy are we using?

## Strategy
[Blue-green | Canary | Rolling | Feature-flagged]

## Pipeline
1. Build
2. Test (unit, integration, e2e)
3. Security scan
4. Staging deploy
5. Production deploy

## Safety Mechanisms
- Automated rollback on metric regression
- Progressive traffic shifting
- Health checks at each stage

## Rollback
How quickly can we revert? What triggers automatic rollback?

## Monitoring
Key metrics watched during deployment:
- Error rate
- Latency
- Saturation

## Checklist
- [ ] All tests pass
- [ ] Security scan clean
- [ ] Rollback tested
- [ ] On-call notified

## Results
Deployment frequency, lead time, and failure rate improvements.`,
  },
]
