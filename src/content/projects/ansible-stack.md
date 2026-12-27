---
name: Ansible stack
tagline: Teaching the homelab to rebuild itself — infrastructure as code, learned the honest way.
status: in progress
stack: [Ansible, YAML, Linux]
order: 5
accent: '#e39ab4'
built: Playbooks that describe my systems as code, so a clean machine and a git repo should be enough to bring them back.
solved: A hand-built server is full of decisions nobody wrote down. Rehearsing the rebuild is how I find them.
learned: A rebuild you haven't rehearsed is a theory.
diagram: playbook
---

Everything else in the homelab was built by hand, which means it gets rebuilt
by hand when something dies. I'm learning Ansible to describe my systems as
code, so the whole lot can be stood back up from a clean machine and a git
repo. Slow going on purpose. I want to learn it properly, not just make it
work once.

## Where it has got to

In July 2026 I rehearsed a full rebuild onto a bare laptop. It worked, and it
was still working after a reboot. What I haven't done yet is go from blank to
finished in one clean pass, with no stopping to fix the playbook on the way.
Until I have, this one stays in progress.
