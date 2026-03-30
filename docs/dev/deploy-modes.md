# Deploy Modes

## Purpose

Every project cloned from the master template must declare its **deploy mode** at the start (Stage 0 or Stage 4 at the latest). This decision affects infrastructure, CI/CD, dev workflow, and operational cost.

This document defines the 3 predefined modes and the escalation path to Kubernetes.

---

## Decision Point

During project setup, answer this:

> How will this project reach production?

Choose ONE primary mode. A project can combine modes if it has multiple services (e.g., static frontend + containerized backend), but each service must have its mode declared.

---

## Mode A: Static Build

### When to use
- Landing pages, marketing sites, simple static sites
- Purely client-side apps (SPAs without server-side logic)
- Deliverables to clients who host their own infrastructure
- Sites generated with Astro (static mode), Vite, plain HTML/CSS/JS

### How it works

```
Source code → Build → /dist (or /build) → Upload to VPS or deliver as package
```

### Workflow

1. **Local dev:** Standard dev server (`npm run dev`, `astro dev`, etc.)
2. **Build:** `npm run build` produces a `/dist` folder with static files
3. **Deploy option A - VPS:** Upload `/dist` contents to VPS via `rsync`, `scp`, or CI pipeline. Nginx/Caddy serves the static files.
4. **Deploy option B - Deliverable:** Zip `/dist` and deliver to client. They host it wherever they want.

### Infrastructure on VPS

```nginx
# /etc/nginx/sites-available/project.conf
server {
    listen 80;
    server_name project.example.com;
    root /var/www/project/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;  # SPA fallback
    }
}
```

### CI/CD for Mode A

```yaml
# Simplified - build and deploy static files
build:
  - npm ci
  - npm run build
  - npm test  # if applicable

deploy:
  - rsync -avz --delete dist/ user@vps:/var/www/project/dist/
  # OR
  - zip -r dist.zip dist/  # for client delivery
```

### Files needed
- `.env` (local dev only, if any)
- No Docker files needed
- No compose files needed
- Optional: `scripts/deploy/deploy-static.sh`

### Versioning
- Tag releases in git
- Name deliverable zips with version: `project-v1.2.0.zip`

### Pros/Cons
- (+) Simplest possible deployment
- (+) Cheapest hosting (static file server)
- (+) No runtime dependencies
- (-) No server-side logic
- (-) Manual upload unless CI is configured
- (-) Updates require re-upload

---

## Mode B: Server Direct

### When to use
- Lightweight backends that must run as processes (Node, Deno, Python, Go)
- Small APIs or microservices that don't justify containerization
- Projects where Docker adds unnecessary complexity
- Backends that must live completely separated from other services

### How it works

```
Source code → Build → Upload build artifacts to VPS → Process manager runs the app
```

### Workflow

1. **Local dev:** Standard dev server (`npm run dev`, `next dev`, `go run .`, etc.)
2. **Build:** Produce server artifacts (`.next/`, compiled Go binary, Python wheel, etc.)
3. **Deploy:** Upload artifacts + deps to VPS. Process manager (PM2, systemd) runs the app.
4. **Update:** Upload new artifacts, restart process.

### Infrastructure on VPS

```bash
# For Node.js / Next.js with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup

# ecosystem.config.js
module.exports = {
  apps: [{
    name: 'project-api',
    script: 'node_modules/.bin/next',
    args: 'start',
    cwd: '/var/www/project',
    env: {
      NODE_ENV: 'production',
      PORT: 3001
    }
  }]
}
```

```bash
# For Go - systemd service
# /etc/systemd/system/project-api.service
[Unit]
Description=Project API
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/opt/project
ExecStart=/opt/project/server
Restart=always
EnvironmentFile=/opt/project/.env

[Install]
WantedBy=multi-user.target
```

### Reverse proxy (one-time setup)

```nginx
server {
    listen 80;
    server_name api.project.example.com;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Files needed
- `.env` (local), `.env.vps` (production)
- Process manager config (PM2 ecosystem, systemd unit)
- Optional: `scripts/deploy/deploy-server.sh`
- No Docker files needed

### Pros/Cons
- (+) Simpler than containers for small services
- (+) Direct access to host resources
- (+) Easy debugging on the server
- (-) Environment drift risk (local != production)
- (-) Manual dependency management on VPS
- (-) Harder to replicate across servers
- (-) No isolation between services

---

## Mode C: Container (Default / Recommended)

### When to use
- **This is the default.** Use unless Mode A or B is explicitly justified.
- Any project with backend logic
- Multi-service projects
- Projects that need environment consistency (local = production)
- Projects that will scale or be replicated

### How it works

```
Source code → Docker build (local) → Image → Push to GHCR → Pull on VPS → Compose up
```

### Workflow

1. **Local dev:** `docker compose up` using `docker-compose.yml` + `.env`
2. **Build:** `./scripts/deploy/compose-build.sh build` using `docker-compose.build.yml` + `.env.build`
3. **Push:** `docker push ghcr.io/org/project:v1.2.0`
4. **Deploy:** On VPS: `./scripts/deploy/compose-vps.sh pull && ./scripts/deploy/compose-vps.sh up -d`
5. **Update:** Build new image → push → pull on VPS → compose up. No reconfiguration needed.

### Detailed methodology

See `docs/deploy-env-methodology.md` for the complete three-layer model (local/build/vps), env file layering, wrapper scripts, and guardrails.

### Key principles

- **Build once, deploy everywhere** - the image built locally is the same that runs in production
- **Immutable images** - never modify a running container, always replace with a new image
- **No build on VPS** - the VPS only pulls and runs prebuilt images
- **Reverse proxy one-time** - configure Nginx/Caddy once per service, then updates are just image swaps
- **Env separation** - `.env` (local), `.env.build` (build), `.env.vps` (production) - never mix

### Update cycle (after initial setup)

```bash
# On dev machine
./scripts/deploy/compose-build.sh build
docker push ghcr.io/org/project:v1.3.0

# On VPS (SSH or CI)
./scripts/deploy/compose-vps.sh pull
./scripts/deploy/compose-vps.sh up -d
# Done. No nginx changes, no config changes, no dependency installs.
```

### Files needed
- `Dockerfile` (per service)
- `docker-compose.yml` (local)
- `docker-compose.build.yml` (build/publish)
- `docker-compose.vps.yml` (production)
- `.env`, `.env.build`, `.env.build.embed`, `.env.vps`, `.env.vps.embed`
- `scripts/deploy/compose-build.sh`, `scripts/deploy/compose-vps.sh`

### Pros/Cons
- (+) Environment consistency guaranteed
- (+) Isolated services
- (+) Reproducible deployments
- (+) Updates are just image swaps - no server reconfiguration
- (+) Easy to scale horizontally
- (+) Natural path to Kubernetes
- (-) Learning curve for Docker
- (-) Slightly more disk usage for images
- (-) Overhead for extremely simple projects

---

## Mode D: Kubernetes (Escalation)

### When to consider

Kubernetes is NOT a default mode. It is an **escalation** from Mode C when:

- Multiple projects (or clones of a master) run on the same infrastructure
- You need automatic scaling, self-healing, or zero-downtime deploys
- Resource control (CPU/memory limits per service) becomes critical
- You manage 5+ containerized services and compose becomes unwieldy
- You need centralized logging, monitoring, and secret management across projects

### Prerequisites

- All services must already be containerized (Mode C)
- Images must be in a registry (GHCR)
- Team must be comfortable with Docker compose before adding K8s complexity

### Migration path from Mode C

```
Mode C (Compose)                    Mode D (Kubernetes)
─────────────────                   ───────────────────
docker-compose.yml        →        deployment.yaml + service.yaml
.env.vps                  →        ConfigMap / Secret
docker compose up         →        kubectl apply / helm install
manual scaling            →        HorizontalPodAutoscaler
manual health checks      →        liveness/readiness probes
nginx reverse proxy       →        Ingress controller (Traefik/Nginx)
```

### Infrastructure options

| Option | Best for | Cost |
|--------|----------|------|
| **K3s** (single node) | Small VPS, 3-10 services | Low - runs on existing VPS |
| **K3s** (multi node) | Growing infrastructure | Medium |
| **Managed K8s** (DigitalOcean, Linode) | Production scale | Medium-High |
| **EKS/GKE/AKS** | Enterprise scale | High |

### Recommended start: K3s

For a small studio running multiple projects on VPS, K3s is the natural first step:

```bash
# Install K3s on VPS
curl -sfL https://get.k3s.io | sh -

# Deploy a service
kubectl apply -f infra/k8s/project-deployment.yaml

# Ingress handles routing (replaces nginx per-project config)
kubectl apply -f infra/k8s/project-ingress.yaml
```

### Benefits for multi-project management

| Concern | Compose (per project) | Kubernetes |
|---------|----------------------|------------|
| Resource limits | Manual / honor system | Enforced per pod |
| Service discovery | Manual ports | Automatic DNS |
| SSL certificates | Certbot per domain | cert-manager automatic |
| Rolling updates | Manual compose restart | Automatic with zero downtime |
| Health monitoring | External tools | Built-in probes |
| Log aggregation | Per-container | Centralized |
| Scaling | Manual | Automatic |

### Files needed (in addition to Mode C)

```
infra/
  k8s/
    namespace.yaml
    deployment.yaml
    service.yaml
    ingress.yaml
    configmap.yaml
    secret.yaml           # template only, values from sealed-secrets or external
    hpa.yaml              # horizontal pod autoscaler (if needed)
```

### Decision record

If a project escalates to Mode D, record the decision as an ADR in `tracking/adrs/` with:
- Why compose is no longer sufficient
- Expected benefits
- Migration plan
- Rollback strategy (can always fall back to compose)

---

## Decision Matrix

| Factor | Mode A (Static) | Mode B (Server Direct) | Mode C (Container) | Mode D (Kubernetes) |
|--------|-----------------|----------------------|-------------------|-------------------|
| Complexity | Minimal | Low | Medium | High |
| Server-side logic | No | Yes | Yes | Yes |
| Environment parity | N/A | Manual | Guaranteed | Guaranteed |
| Update process | Re-upload files | Restart process | Swap image | Rolling update |
| Isolation | N/A | None | Per container | Per pod + namespace |
| Scaling | CDN | Manual | Manual (easy) | Automatic |
| Multi-service | No | Awkward | Natural | Excellent |
| Cost | Lowest | Low | Low-Medium | Medium-High |
| Best for | Landings, SPAs | Tiny APIs, scripts | Everything else | 5+ services, multi-project |

---

## How to Declare

At project setup (Stage 0), add to `docs/dev/09_devops.md`:

```markdown
## Deploy Mode

**Selected mode:** C (Container)
**Justification:** [why this mode]
**Registry:** ghcr.io/[org]/[project]
**VPS target:** [server address or name]
**Reverse proxy:** Nginx / Caddy / Traefik
**Kubernetes planned:** No / Future consideration
```

If the project combines modes (e.g., static frontend + containerized backend):

```markdown
## Deploy Modes

| Service | Mode | Details |
|---------|------|---------|
| Frontend (Astro) | A - Static | Build to /dist, rsync to VPS, served by Nginx |
| API (NestJS) | C - Container | Docker → GHCR → compose on VPS |
| Workers | C - Container | Same registry, same compose |
```

---

## Rules

1. **Declare deploy mode at project start** - do not leave it undefined
2. **Mode C is the default** unless there is explicit justification for A or B
3. **Never mix modes within a single service** - a service is either static, direct, or containerized
4. **A project CAN use different modes for different services** - document each one
5. **Kubernetes is an escalation, not a starting point** - earn the complexity
6. **Every mode must have a rollback strategy** documented before first production deploy
7. **Updates should be boring** - the best deploy is one where you swap an image and nothing else changes
