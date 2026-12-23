---
title: NavCRM
description: A multi-tenant CRM platform, built as its sole developer across the backend API, the web app and a React Native application.
order: 1
role: Software Engineer
context: Prudence Technology
year: 2026–present
status: Ongoing
stack: [Backend APIs, Web, React Native]
diagram: navcrm-surfaces
---

## Context

NavCRM is a multi-tenant CRM platform. I built the first prototype during what was
nominally a mobile internship, and the work grew from there: as its sole developer I took
it from that prototype to internal production use across web and mobile, and I maintain it
now.

## The problem with a system in use

The hard part of a system people already use is not writing the next feature. It is knowing what
the next feature will break.

A CRM spans three surfaces — a React Native application, a web interface, and the HTTP
API both of them talk to — and a change rarely stays on the surface where it starts.
Adding a field is an API change, a validation change, a web form change, a mobile form
change, a migration, and a question about every client running an older build. None of
that is visible from the ticket.

So most of the work is reading before writing: following a value from the screen it is
typed on, through the request, into the service that handles it, into the shape it is
stored in, and back out to every other place that reads it. The diagram above is that
path, drawn once.

## My contribution

I built the multi-tenant backend, the web app and the React Native application, well past
the original scope of a mobile internship, and now maintain all three.

That covers the working parts of a CRM: leads, opportunities, tasks, meetings, notes,
contacts, clients and complaint tickets, plus metadata-driven fields, SSO, two-factor
authentication, JWT auth and a platform admin portal.

It is in internal production use, and when something is wrong with it the person who fixes
it is me.

Practically, that means a change usually lands in several places at once, and the useful
skill is holding all of them in view rather than fixing the symptom nearest to the bug
report.

## What working across three surfaces teaches you

Two things, repeatedly.

The first is that the API is the real product. The web interface can be reloaded; a
mobile build cannot. Anything the API does loosely — an optional field that is actually
required, an error shape that varies by endpoint — becomes a permanent tax paid by every
client, and the mobile client pays it longest.

The second is that "it works" is not a property of a feature, it is a property of a
feature on a specific client version talking to a specific API version. Existing systems
are mostly a negotiation with their own history.

## Constraints

This is client software with real customer data in it, so this page has no screenshots
and no figures about how much of it there is. Those exist, and I will share them in a
conversation; publishing a client system's internals on a public page is a different
thing. What belongs here is the shape of the system and the reasoning I apply inside it,
which is the part that actually transfers.
