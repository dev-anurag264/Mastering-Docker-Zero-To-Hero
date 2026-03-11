import { useState, useEffect, useRef } from "react";

const dockerCurriculum = [
  {
    id: "foundations",
    title: "FOUNDATIONS",
    icon: "⚓",
    color: "#00D4FF",
    topics: [
      {
        id: "what-is-docker",
        title: "What is Docker?",
        subtitle: "The Big Picture",
        content: {
          explanation: `Imagine you're a chef 👨‍🍳. You have a perfect recipe and all the right ingredients in your kitchen. But when you go to your friend's kitchen, the stove is different, some ingredients are missing, and the dish turns out wrong.

This is EXACTLY the problem developers face: "It works on my machine, but not on the server!"

**Docker solves this by packaging your entire kitchen — the recipe, ingredients, utensils, and oven settings — into a sealed container that runs identically ANYWHERE.**

Docker is an open-source platform that lets you:
• Package your app + its dependencies into a portable unit called a **container**
• Run that container on ANY machine: your laptop, a colleague's PC, a cloud server
• Guarantee it behaves identically everywhere`,
          analogy: `🚢 Think of Docker like a shipping container. Before standard shipping containers, loading goods onto ships was chaotic — each item needed special handling. After containers were invented, anything could be packed in a standard box and shipped anywhere in the world on any ship. Docker does the same for software.`,
          realWorld: `You build a Flutter backend API in Python/Node.js that connects to PostgreSQL. Without Docker, every team member needs to install the exact same Python version, the same packages, and the same Postgres version. With Docker, you say: "Here's the container. Run it." Done.`,
          commands: [],
          task: `🧠 Reflection Task: Think about your current Flutter backend project. Write down (mentally or on paper):
1. What language/runtime does it use?
2. What dependencies does it need?
3. What would someone need to install to run it?

These are exactly what Docker will package for you!`,
          note: `💡 Key Insight: Docker doesn't run a separate OS. It shares your machine's OS kernel but isolates your app's environment. This makes it much lighter than a Virtual Machine.`
        }
      },
      {
        id: "containers-vs-vms",
        title: "Containers vs Virtual Machines",
        subtitle: "The Fundamental Difference",
        content: {
          explanation: `This is one of the most important concepts to understand clearly.

**Virtual Machine (VM):**
Imagine renting an entire apartment just to store one box. You get a full apartment (complete OS), power, plumbing, internet — all for one box. Heavy, slow to start, wastes resources.

**Container:**
Imagine a shared storage facility. Everyone shares the building's utilities, but each person has their own locked unit. Lightweight, starts in milliseconds, efficient.`,
          analogy: `📊 VISUAL COMPARISON:

VM Stack:
┌─────────────────────┐
│   Your App          │
│   App Libraries     │
│   Guest OS (full!)  │  ← Heavy! 1-20 GB each
│   Hypervisor        │
│   Host OS           │
│   Hardware          │
└─────────────────────┘

Container Stack:
┌─────────────────────┐
│   Your App          │
│   App Libraries     │  ← Light! 10-100 MB each
│   Docker Engine     │
│   Host OS           │  ← Shared!
│   Hardware          │
└─────────────────────┘`,
          realWorld: `Running 10 microservices? With VMs: need 10 full OS instances = 20-100 GB RAM. With Docker: 10 containers sharing one OS = maybe 1-2 GB RAM. This is why companies like Uber, Netflix, and Airbnb use Docker.`,
          commands: [],
          task: `✅ Hands-on Task 1: Verify Docker is installed on your machine.
Run this command in your terminal:

  docker --version
  docker info

You should see something like: "Docker version 24.x.x"
If not installed, go to: https://docs.docker.com/get-docker/`,
          note: `⚡ Speed Difference: A VM takes 1-2 minutes to start. A Docker container starts in under 1 second. This is revolutionary for development and deployment.`
        }
      },
      {
        id: "docker-architecture",
        title: "Docker Architecture",
        subtitle: "How Docker Works Internally",
        content: {
          explanation: `Docker has 3 main components. Understanding these makes everything else click.

**1. Docker Client (CLI)**
This is YOU. When you type "docker run", you're the client giving instructions.

**2. Docker Daemon (dockerd)**
The engine running in the background on your machine. It does the actual work: building images, running containers, managing storage.

**3. Docker Registry**
A library of pre-built images. Docker Hub is the public registry (like GitHub, but for images). You can also create private registries.

The flow:
You (Client) → Docker Daemon → Pulls from Registry → Runs Container`,
          analogy: `🍕 Pizza analogy:
• You (Client) = Customer ordering pizza
• Docker Daemon = The kitchen/chef
• Docker Registry = The ingredient supplier
• Container = Your delivered pizza
• Image = The pizza recipe`,
          realWorld: `When you run: docker run postgres
1. Client tells Daemon: "run postgres"
2. Daemon checks: do I have the postgres image locally?
3. If not, it pulls from Docker Hub registry
4. Daemon creates and runs a container from that image`,
          commands: [
            { cmd: "docker info", desc: "Shows Docker system information and daemon status" },
            { cmd: "docker version", desc: "Shows client and server (daemon) versions" },
            { cmd: "docker system df", desc: "Shows Docker disk usage (images, containers, volumes)" }
          ],
          task: `✅ Hands-on Task 2: Explore your Docker system
Run each command and observe the output:

  docker info
  docker version
  docker system df

Question to answer: What OS is your Docker daemon running on? (Look for "Operating System" in docker info output)`,
          note: `🔑 Remember: The Docker Daemon is what actually does the work. The CLI just sends instructions to it. That's why on Mac/Windows, Docker runs a tiny Linux VM behind the scenes — Linux is needed for the daemon.`
        }
      },
      {
        id: "first-container",
        title: "Your First Container",
        subtitle: "Hello, Docker World!",
        content: {
          explanation: `Let's run your very first container. This single command will:
1. Contact Docker Hub
2. Download the "hello-world" image  
3. Create a container from it
4. Run the container
5. Show output
6. Stop the container

All in under 5 seconds.`,
          analogy: `Running docker run hello-world is like:
• Googling a recipe (registry lookup)
• Downloading it (image pull)
• Following it in your kitchen (container run)
• Eating (output/execution)
• Cleaning up (container stops)`,
          realWorld: `This exact same command works on:
- Your Windows laptop
- Your colleague's Mac
- An Ubuntu server in AWS
- A Kubernetes cluster in production
IDENTICAL result every time.`,
          commands: [
            { cmd: "docker run hello-world", desc: "Pull and run the hello-world image (your first container!)" },
            { cmd: "docker ps", desc: "List currently RUNNING containers" },
            { cmd: "docker ps -a", desc: "List ALL containers (including stopped ones)" },
            { cmd: "docker images", desc: "List all downloaded images on your machine" },
            { cmd: "docker rm <container-id>", desc: "Remove a stopped container" },
            { cmd: "docker rmi hello-world", desc: "Remove the hello-world image" }
          ],
          task: `✅ Hands-on Task 3: Your First Container Mission
Step 1: Run hello-world
  docker run hello-world

Step 2: See the stopped container
  docker ps -a

Step 3: Note the Container ID shown

Step 4: Run something interactive!
  docker run -it ubuntu bash

Step 5: Inside the container, type:
  ls
  echo "I am inside a container!"
  exit

Step 6: See all containers
  docker ps -a

🎉 You just ran Ubuntu Linux as a container! Even if you're on Windows or Mac!`,
          note: `💡 The -it flags: -i means interactive (keep stdin open), -t means allocate a terminal. Together, they give you an interactive shell inside the container. You'll use these a lot!`
        }
      }
    ]
  },
  {
    id: "core-docker",
    title: "CORE DOCKER",
    icon: "🐳",
    color: "#0DB7ED",
    topics: [
      {
        id: "images-deep-dive",
        title: "Docker Images",
        subtitle: "The Blueprints",
        content: {
          explanation: `An image is a read-only template used to create containers.

Think of it like this:
• Image = Class in OOP (the blueprint)
• Container = Instance/Object (the running thing)

You can create many containers from one image. An image contains:
• A base OS layer (e.g., Ubuntu, Alpine Linux)
• Runtime (e.g., Node.js 18, Python 3.11)
• Your application code
• Configuration files
• Environment settings

Images are made of **layers** — like a stack of transparent sheets. Each instruction in a Dockerfile creates a new layer.`,
          analogy: `🧱 LAYER EXAMPLE for a Node.js app:

Layer 4: ADD your app code        ← Your changes
Layer 3: RUN npm install          ← Dependencies
Layer 2: Install Node.js 18       ← Runtime
Layer 1: Ubuntu 22.04 base        ← OS base

Each layer is cached. If you only change your code (Layer 4), Docker only rebuilds Layer 4, not the entire stack. This makes builds BLAZING fast.`,
          realWorld: `Docker Hub has official images for everything: postgres, redis, nginx, node, python, openjdk. Instead of installing PostgreSQL with complex setup, just: docker pull postgres. Done.`,
          commands: [
            { cmd: "docker images", desc: "List all local images" },
            { cmd: "docker pull node:18-alpine", desc: "Download Node.js 18 Alpine image from Docker Hub" },
            { cmd: "docker pull postgres:15", desc: "Download PostgreSQL 15 image" },
            { cmd: "docker image inspect node:18-alpine", desc: "See detailed info about an image (layers, env vars, etc.)" },
            { cmd: "docker image history node:18-alpine", desc: "See the layers that make up an image" },
            { cmd: "docker rmi node:18-alpine", desc: "Remove an image (only works if no containers use it)" },
            { cmd: "docker image prune", desc: "Remove all unused/dangling images" }
          ],
          task: `✅ Hands-on Task 4: Image Explorer
Step 1: Pull some useful images
  docker pull node:18-alpine
  docker pull postgres:15
  docker pull redis:7-alpine

Step 2: See what you downloaded
  docker images

Step 3: Inspect the Node image
  docker image history node:18-alpine

Step 4: Check image sizes — notice alpine versions are MUCH smaller than standard ones. This is important for production!

Question: What's the size difference between node:18 and node:18-alpine? (Try pulling both and comparing)`,
          note: `⚡ Alpine Linux is a tiny (5MB!) Linux distribution. Images based on Alpine (like node:18-alpine vs node:18) can be 10x smaller. Always prefer Alpine in production for security and speed.`
        }
      },
      {
        id: "dockerfile",
        title: "Writing a Dockerfile",
        subtitle: "Building Your Own Images",
        content: {
          explanation: `A Dockerfile is a text file with instructions to build a custom image. It's like a recipe that Docker follows step by step.

Here's a real Dockerfile for a Node.js backend API:

\`\`\`dockerfile
# Start from official Node.js image
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files first (for layer caching!)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy rest of source code
COPY . .

# Tell Docker which port your app uses
EXPOSE 3000

# The command to start your app
CMD ["node", "server.js"]
\`\`\`

Each line is an instruction that creates a layer.`,
          analogy: `📋 DOCKERFILE INSTRUCTIONS CHEATSHEET:

FROM      → Which base image to start with
WORKDIR   → Set the working directory (like cd)
COPY      → Copy files from host to container  
ADD       → Like COPY but can unzip and fetch URLs
RUN       → Execute a command during BUILD time
ENV       → Set environment variables
EXPOSE    → Document which port the app uses
CMD       → Command to run when container STARTS
ENTRYPOINT → Like CMD but harder to override
ARG       → Build-time variables (not in final image)`,
          realWorld: `For your Flutter backend (let's say it's a Python FastAPI or Node.js Express), you'd write a Dockerfile that:
1. Starts from the right base image
2. Copies your code in
3. Installs dependencies
4. Exposes your API port
5. Starts your server

Anyone on your team does: docker build . && docker run -p 8080:8080 myapi
And it WORKS. No "but I'm on Windows" excuses!`,
          commands: [
            { cmd: "docker build -t myapp:1.0 .", desc: "Build image from Dockerfile in current dir, tag it as myapp:1.0" },
            { cmd: "docker build -t myapp:1.0 -f Dockerfile.prod .", desc: "Build using a specific Dockerfile name" },
            { cmd: "docker build --no-cache -t myapp:1.0 .", desc: "Build without using cached layers (fresh build)" },
            { cmd: "docker build --build-arg NODE_ENV=production -t myapp .", desc: "Pass build arguments" }
          ],
          task: `✅ Hands-on Task 5: Build Your First Custom Image

Step 1: Create a folder and files
  mkdir my-docker-app && cd my-docker-app

Step 2: Create server.js
  echo 'const http = require("http");
  const server = http.createServer((req, res) => {
    res.end("Hello from Docker! 🐳");
  });
  server.listen(3000, () => console.log("Server on port 3000"));' > server.js

Step 3: Create package.json
  echo '{"name":"docker-app","version":"1.0","main":"server.js"}' > package.json

Step 4: Create Dockerfile
  (copy the Dockerfile example above)

Step 5: Build it!
  docker build -t my-first-app:1.0 .

Step 6: Run it!
  docker run -p 3000:3000 my-first-app:1.0

Step 7: Open browser → http://localhost:3000
🎉 Your app is running in Docker!`,
          note: `🔥 PRO TIP: Always COPY package*.json first, then RUN npm install, THEN COPY the rest of your code. Why? Because if you change your code but not package.json, Docker reuses the cached npm install layer. This makes rebuilds 10x faster!`
        }
      },
      {
        id: "docker-run-advanced",
        title: "docker run — In Depth",
        subtitle: "Controlling Containers",
        content: {
          explanation: `docker run has many flags that give you precise control over your containers. These are essential for real-world usage.

The full syntax is:
  docker run [OPTIONS] IMAGE [COMMAND]

Most important flags you'll use DAILY:`,
          analogy: `🎛️ ESSENTIAL docker run FLAGS:

-d              → Detached mode (runs in background)
-p 8080:3000    → Map host port 8080 to container port 3000
-e KEY=VALUE    → Set environment variable
-v /host:/app   → Mount a volume
--name myapp    → Give container a name
--rm            → Auto-remove container when it stops
--network mynet → Connect to a specific network
-it             → Interactive terminal
--restart=always → Auto-restart if container crashes`,
          realWorld: `Starting your PostgreSQL for development:
  docker run -d \\
    --name dev-postgres \\
    -e POSTGRES_PASSWORD=secret \\
    -e POSTGRES_DB=myapp \\
    -p 5432:5432 \\
    -v postgres-data:/var/lib/postgresql/data \\
    postgres:15

This starts Postgres in background, sets credentials, exposes port, and persists data. Takes 3 seconds. No installation wizard!`,
          commands: [
            { cmd: "docker run -d -p 80:80 nginx", desc: "Run Nginx web server in background, port 80" },
            { cmd: "docker run -d --name mydb -e POSTGRES_PASSWORD=secret postgres:15", desc: "Run Postgres with env variable" },
            { cmd: "docker run --rm -it alpine sh", desc: "Run Alpine shell, auto-delete when done" },
            { cmd: "docker stop mydb", desc: "Gracefully stop a named container" },
            { cmd: "docker start mydb", desc: "Start a stopped container" },
            { cmd: "docker restart mydb", desc: "Restart a container" },
            { cmd: "docker logs mydb", desc: "View container logs" },
            { cmd: "docker logs -f mydb", desc: "Follow/tail logs in real-time" },
            { cmd: "docker exec -it mydb bash", desc: "Open bash shell inside running container" },
            { cmd: "docker exec mydb psql -U postgres", desc: "Run a command inside a running container" }
          ],
          task: `✅ Hands-on Task 6: Run a Real Database!

Step 1: Run PostgreSQL
  docker run -d \\
    --name my-postgres \\
    -e POSTGRES_USER=admin \\
    -e POSTGRES_PASSWORD=password123 \\
    -e POSTGRES_DB=myapp \\
    -p 5432:5432 \\
    postgres:15

Step 2: Check it's running
  docker ps

Step 3: Connect to it!
  docker exec -it my-postgres psql -U admin -d myapp

Step 4: Inside psql, create a table:
  CREATE TABLE users (id SERIAL, name TEXT);
  INSERT INTO users VALUES (1, 'Docker Learner');
  SELECT * FROM users;
  \\q

Step 5: Stop and remove
  docker stop my-postgres
  docker rm my-postgres

🤯 You just ran a full PostgreSQL database without installing it!`,
          note: `⚠️ Common Mistake: New developers run containers without -d and wonder why their terminal is "stuck". Always use -d for servers/databases in development. Use docker logs to see their output.`
        }
      },
      {
        id: "volumes",
        title: "Docker Volumes",
        subtitle: "Persistent Data",
        content: {
          explanation: `Here's a critical concept: **containers are ephemeral** — when you delete a container, ALL data inside it is gone forever.

This is a problem for databases! If you store data inside a container and it crashes or you update it, your data disappears.

**Volumes solve this.** A volume is a persistent storage mechanism managed by Docker that lives outside the container's lifecycle.

Three types:
1. **Named Volumes** → docker managed, best for databases
2. **Bind Mounts** → links to a specific host folder, best for development
3. **tmpfs** → stored in memory, temporary`,
          analogy: `💾 Think of a container like a hotel room:
• The room can be redecorated (container updated)
• The room can be demolished (container deleted)
• But YOUR LUGGAGE (volume) stays with YOU

Without volumes = your database data lives in the hotel room
With volumes = your data is in your own persistent storage`,
          realWorld: `Production scenario: You run postgres in Docker with your app's data. Version 15 → 16 upgrade required. Without volumes: delete old container = lose all data. With volumes: delete old container, create new one mounting same volume = all data intact!`,
          commands: [
            { cmd: "docker volume create mydata", desc: "Create a named volume" },
            { cmd: "docker volume ls", desc: "List all volumes" },
            { cmd: "docker volume inspect mydata", desc: "See volume details and location on host" },
            { cmd: "docker run -v mydata:/var/lib/postgresql/data postgres:15", desc: "Mount named volume to Postgres data dir" },
            { cmd: "docker run -v $(pwd):/app node:18-alpine", desc: "Bind mount current directory (great for dev!)" },
            { cmd: "docker volume rm mydata", desc: "Remove a volume (WARNING: deletes data!)" },
            { cmd: "docker volume prune", desc: "Remove all unused volumes" }
          ],
          task: `✅ Hands-on Task 7: Data Persistence Test

Step 1: Run Postgres WITH a volume
  docker run -d \\
    --name pg-persist \\
    -e POSTGRES_PASSWORD=test \\
    -v pg-data:/var/lib/postgresql/data \\
    postgres:15

Step 2: Add data
  docker exec -it pg-persist psql -U postgres
  CREATE TABLE test (msg TEXT);
  INSERT INTO test VALUES ('This data persists!');
  \\q

Step 3: DELETE the container
  docker stop pg-persist && docker rm pg-persist

Step 4: Create NEW container with SAME volume
  docker run -d \\
    --name pg-new \\
    -e POSTGRES_PASSWORD=test \\
    -v pg-data:/var/lib/postgresql/data \\
    postgres:15

Step 5: Check if data survived!
  docker exec -it pg-new psql -U postgres
  SELECT * FROM test;

🎉 Data survived container deletion! This is how production databases work.`,
          note: `🔥 Dev Tip: Use bind mounts during development so code changes reflect immediately:
  docker run -v $(pwd)/src:/app/src myapp
Now edit files locally and see changes instantly in the container — no rebuild needed!`
        }
      },
      {
        id: "networks",
        title: "Docker Networks",
        subtitle: "Container Communication",
        content: {
          explanation: `Containers are isolated by default — they can't talk to each other unless you explicitly connect them. Docker networking solves this.

**Network Types:**

1. **Bridge** (default) → Containers on same bridge can communicate
2. **Host** → Container shares host's network directly
3. **None** → Complete network isolation
4. **Overlay** → For Docker Swarm across multiple machines
5. **Custom Bridge** → Best practice for development — containers find each other by NAME!

**The Golden Rule:** Create a custom network and add all related containers to it. They can then refer to each other by container name instead of IP address.`,
          analogy: `🏘️ Think of Docker networks like neighborhoods:
• Default bridge = strangers in same city (can communicate but need IP addresses)
• Custom bridge = same apartment building (use names: "knock on Bob's door")
• Host = no walls, you're in the host's living room
• None = solitary confinement

For your backend API to reach the database: put them in the same custom network. The API can just use "postgres" as the hostname — Docker resolves it!`,
          realWorld: `Your app stack:
- backend container named "api"
- database container named "db"  
- redis container named "cache"

In your backend code, connect to:
  Database: postgresql://db:5432/myapp
  Redis: redis://cache:6379

Docker handles the DNS resolution. Moving to production? Same names, same code, different machines!`,
          commands: [
            { cmd: "docker network create mynet", desc: "Create a custom bridge network" },
            { cmd: "docker network ls", desc: "List all networks" },
            { cmd: "docker network inspect mynet", desc: "See network details and connected containers" },
            { cmd: "docker run --network mynet --name db postgres:15", desc: "Run container on custom network" },
            { cmd: "docker run --network mynet --name api myapp", desc: "API can now reach db by name 'db'" },
            { cmd: "docker network connect mynet mycontainer", desc: "Connect existing container to network" },
            { cmd: "docker network disconnect mynet mycontainer", desc: "Disconnect from network" },
            { cmd: "docker network rm mynet", desc: "Remove a network" }
          ],
          task: `✅ Hands-on Task 8: Container Communication

Step 1: Create a custom network
  docker network create app-net

Step 2: Run Postgres on this network
  docker run -d \\
    --name database \\
    --network app-net \\
    -e POSTGRES_PASSWORD=secret \\
    postgres:15

Step 3: Run another container and ping the database BY NAME
  docker run -it --network app-net alpine sh
  
  # Inside the container:
  apk add postgresql-client
  psql -h database -U postgres
  # password: secret
  \\q
  exit

Notice: you used "database" as the hostname — Docker resolved it automatically!

Step 4: Cleanup
  docker stop database && docker rm database
  docker network rm app-net`,
          note: `💡 Never use the default bridge network in production. Always create a custom network. On custom networks, Docker provides automatic DNS resolution (containers find each other by name). On the default bridge, you'd need to use IP addresses which change on restart.`
        }
      }
    ]
  },
  {
    id: "intermediate",
    title: "INTERMEDIATE",
    icon: "🔧",
    color: "#F7C948",
    topics: [
      {
        id: "docker-compose",
        title: "Docker Compose",
        subtitle: "Multi-Container Orchestration",
        content: {
          explanation: `Running multiple containers with long docker run commands is tedious and error-prone. Docker Compose solves this with a single YAML file that defines your entire application stack.

Instead of running 3 separate commands, you just run: **docker compose up**

A docker-compose.yml for a full stack app:

\`\`\`yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:secret@db:5432/myapp
      - REDIS_URL=redis://cache:6379
    depends_on:
      - db
      - cache
    networks:
      - app-net

  db:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: myapp
    volumes:
      - postgres-data:/var/lib/postgresql/data
    networks:
      - app-net

  cache:
    image: redis:7-alpine
    networks:
      - app-net

networks:
  app-net:
    driver: bridge

volumes:
  postgres-data:
\`\`\``,
          analogy: `🎼 Docker Compose is like a music conductor:
• Each container = a musician
• docker-compose.yml = the music sheet
• docker compose up = conductor starts the performance
• All musicians play in harmony, in the right order, following the same rules`,
          realWorld: `New developer joins your team. Without Docker Compose, they spend 2-3 hours installing Node, Postgres, Redis, configuring everything. With Docker Compose: git clone → docker compose up. They're running the full stack in 2 minutes. Literally. This is why teams love Docker.`,
          commands: [
            { cmd: "docker compose up", desc: "Start all services (foreground)" },
            { cmd: "docker compose up -d", desc: "Start all services in background (detached)" },
            { cmd: "docker compose down", desc: "Stop and remove all containers" },
            { cmd: "docker compose down -v", desc: "Stop, remove containers AND volumes (clean slate)" },
            { cmd: "docker compose ps", desc: "See status of all compose services" },
            { cmd: "docker compose logs -f backend", desc: "Follow logs of the backend service" },
            { cmd: "docker compose exec db psql -U postgres", desc: "Run command in a running service" },
            { cmd: "docker compose build", desc: "Build/rebuild all service images" },
            { cmd: "docker compose restart backend", desc: "Restart just one service" },
            { cmd: "docker compose config", desc: "Validate and view the final compose config" }
          ],
          task: `✅ Hands-on Task 9: Full Stack with Docker Compose

Step 1: Create project structure
  mkdir compose-project && cd compose-project
  mkdir backend

Step 2: Create backend/server.js
const express = require('express');
const { Pool } = require('pg');
const redis = require('redis');

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const redisClient = redis.createClient({ url: process.env.REDIS_URL });

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/users', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM users');
  res.json(rows);
});

app.listen(3000, () => console.log('API running on 3000'));

Step 3: Create docker-compose.yml (use example above)

Step 4: Launch everything
  docker compose up -d

Step 5: Check all services are running
  docker compose ps

Step 6: Test the API
  curl http://localhost:3000/health

Step 7: View logs
  docker compose logs -f

🎉 You have a full backend + database + cache stack running!`,
          note: `🔥 depends_on: The backend will wait for db and cache to START, but not necessarily be READY. For production, use health checks to ensure the database is actually accepting connections before the backend starts.`
        }
      },
      {
        id: "multi-stage-builds",
        title: "Multi-Stage Builds",
        subtitle: "Lean Production Images",
        content: {
          explanation: `A common problem: your build process needs lots of tools (compilers, test frameworks, build dependencies), but your final image only needs the compiled output.

Multi-stage builds solve this: use a fat "builder" image, then copy only the output into a slim "production" image.

\`\`\`dockerfile
# Stage 1: Builder (fat, has all build tools)
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install  # includes devDependencies
COPY . .
RUN npm run build  # compiles TypeScript, etc.
RUN npm test      # run tests

# Stage 2: Production (slim, just what's needed)
FROM node:18-alpine AS production
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm install --production  # no devDependencies!
EXPOSE 3000
CMD ["node", "dist/server.js"]
\`\`\`

The final image only contains the Alpine base + production deps + compiled code. Tests run during build but don't bloat the image!`,
          analogy: `🏗️ Building a house analogy:
• Builder stage = construction site with scaffolding, tools, workers, machinery
• Production stage = the finished house — clean, no scaffolding, just what's needed

You wouldn't deliver a house with all the construction equipment still inside!`,
          realWorld: `Real size comparison for a Node.js TypeScript app:
• Single-stage (node:18): ~1.2 GB
• Multi-stage (node:18-alpine, production only): ~150 MB

That's 8x smaller! Smaller images = faster deploys, less bandwidth, better security (smaller attack surface).`,
          commands: [
            { cmd: "docker build --target builder -t myapp:builder .", desc: "Build only up to the 'builder' stage" },
            { cmd: "docker build --target production -t myapp:prod .", desc: "Build only the production stage" },
            { cmd: "docker build -t myapp:prod .", desc: "Build final stage (default, uses last FROM)" },
            { cmd: "docker image ls myapp", desc: "Compare sizes of different image tags" }
          ],
          task: `✅ Hands-on Task 10: Multi-Stage Build

Step 1: Create a TypeScript-like project with build step
Create Dockerfile with two stages:
  - Stage 1: Use node:18, run npm install and "build" (echo a file)
  - Stage 2: Use node:18-alpine, copy only output

Step 2: Build and compare sizes
  docker build --target builder -t myapp:builder .
  docker build -t myapp:prod .
  docker images myapp

How much smaller is the production image?`,
          note: `💡 Advanced trick: You can have MORE than 2 stages! Common pattern: test stage (runs tests), builder stage (compiles), production stage (runs app). If tests fail, the build fails — preventing bad code from ever being deployed.`
        }
      },
      {
        id: "environment-variables",
        title: "Environment Variables & Secrets",
        subtitle: "Configuration Management",
        content: {
          explanation: `Never hardcode passwords, API keys, or config in your Dockerfile or code. Use environment variables.

Docker supports multiple ways to pass env vars:

1. **-e flag** in docker run: docker run -e DB_PASS=secret
2. **environment:** in docker-compose.yml
3. **.env file** (best for development!)
4. **Docker Secrets** (best for production!)

\`\`\`yaml
# .env file (NEVER commit to git!)
POSTGRES_PASSWORD=supersecret
JWT_SECRET=myjwtsecret123
API_KEY=abc123

# docker-compose.yml
services:
  backend:
    environment:
      - DATABASE_URL=postgresql://postgres:\${POSTGRES_PASSWORD}@db:5432/myapp
      - JWT_SECRET=\${JWT_SECRET}
    env_file:
      - .env  # can also reference .env directly
\`\`\``,
          analogy: `🔐 Think of environment variables like a safe combination:
• Code = the safe
• Env vars = the combination
• You don't print the combination on the safe (hardcode)
• You don't share the combination in Git (commit .env)
• Different locations have different combinations (dev vs prod)`,
          realWorld: `Your Flutter backend connects to different databases in different environments:
• Development: localhost:5432 with password "dev123"
• Staging: staging-server:5432 with password "stage456"
• Production: prod-rds.aws.com:5432 with encrypted secret

Same Docker image, different .env files or secrets — the code never changes!`,
          commands: [
            { cmd: "docker run -e NODE_ENV=production myapp", desc: "Pass single env var" },
            { cmd: "docker run --env-file .env myapp", desc: "Pass all vars from .env file" },
            { cmd: "docker inspect mycontainer | grep -A 10 Env", desc: "See env vars of a running container" }
          ],
          task: `✅ Hands-on Task 11: Environment Configuration

Step 1: Create .env file
  DB_PASSWORD=mydevpassword
  NODE_ENV=development
  PORT=3000

Step 2: Add .env to .gitignore!
  echo ".env" >> .gitignore

Step 3: Update docker-compose.yml to use \${DB_PASSWORD}

Step 4: Run and verify
  docker compose up -d
  docker compose exec backend env | grep DB_PASSWORD

Step 5: Create .env.example with placeholder values (DO commit this)
  DB_PASSWORD=your_password_here
  NODE_ENV=development
  PORT=3000`,
          note: `🚨 GOLDEN RULE: NEVER commit .env files to Git. Always add .env to .gitignore. Create a .env.example file with placeholder values that explains what's needed. This is industry standard practice at every serious company.`
        }
      }
    ]
  },
  {
    id: "advanced",
    title: "ADVANCED",
    icon: "🚀",
    color: "#FF6B6B",
    topics: [
      {
        id: "optimizing-images",
        title: "Optimizing Docker Images",
        subtitle: "Production Best Practices",
        content: {
          explanation: `Production Docker images should be: small, secure, fast to build, and consistent.

**Top 10 Optimization Techniques:**

1. **Use Alpine/Distroless base images** → 5MB vs 70MB
2. **Multi-stage builds** → Strip build tools from final image
3. **Copy package files BEFORE source** → Better layer caching
4. **Use .dockerignore** → Don't copy node_modules, .git, etc.
5. **Combine RUN commands** → Each RUN = 1 layer. Chain with &&
6. **Use specific image tags** → node:18.17.0 not node:latest
7. **Run as non-root user** → Security best practice
8. **Remove package manager caches** → apk --no-cache, apt-get clean
9. **Use COPY not ADD** → ADD has unexpected behavior
10. **Health checks** → Docker knows if your app is actually healthy`,
          analogy: `🎒 Packing for a trip analogy:
• Bad packer: throws everything in a huge suitcase (slow, heavy, insecure)
• Good packer: takes only what's needed in a carry-on (fast, light, efficient)

Your Docker image is your luggage. Pack wisely!`,
          realWorld: `A well-optimized image means:
• 10x faster CI/CD pipeline (smaller image = faster push/pull)
• Less AWS ECR/Docker Hub storage costs
• Faster container startup in Kubernetes
• Smaller attack surface (fewer packages = fewer vulnerabilities)
• Netflix reduced their image sizes by 90% using these techniques`,
          commands: [
            { cmd: "echo 'node_modules\\n.git\\n.env\\n*.log\\ndist' > .dockerignore", desc: "Create .dockerignore file" },
            { cmd: "docker build --squash -t myapp .", desc: "Squash all layers into one (experimental)" },
            { cmd: "docker scout cves myapp:1.0", desc: "Scan image for known vulnerabilities" },
            { cmd: "docker image inspect --format='{{.Size}}' myapp", desc: "Get exact image size in bytes" }
          ],
          task: `✅ Hands-on Task 12: Optimize an Image

Step 1: Create a BAD Dockerfile
  FROM node:18
  COPY . .
  RUN npm install
  CMD ["node", "server.js"]
  
  docker build -t myapp:bad .
  docker images myapp:bad  # Note the size

Step 2: Create a GOOD Dockerfile
  FROM node:18-alpine
  WORKDIR /app
  
  # Add non-root user for security
  RUN addgroup -S appgroup && adduser -S appuser -G appgroup
  
  COPY package*.json ./
  RUN npm install --production && npm cache clean --force
  
  COPY --chown=appuser:appgroup . .
  USER appuser
  
  EXPOSE 3000
  HEALTHCHECK --interval=30s --timeout=3s \\
    CMD wget -qO- http://localhost:3000/health || exit 1
  CMD ["node", "server.js"]
  
  docker build -t myapp:good .
  docker images myapp  # Compare sizes!`,
          note: `🔒 Security: Running as root inside a container is dangerous. If someone exploits your app, they have root access to the container. Always create a non-root user with adduser/useradd and switch to it with the USER instruction.`
        }
      },
      {
        id: "ci-cd",
        title: "Docker in CI/CD",
        subtitle: "Automated Pipelines",
        content: {
          explanation: `Docker transforms CI/CD (Continuous Integration / Continuous Deployment) pipelines. Instead of configuring the CI server to have the right environment, you run everything in containers.

**GitHub Actions example (.github/workflows/deploy.yml):**

\`\`\`yaml
name: Build and Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Login to Docker Hub
        uses: docker/login-action@v2
        with:
          username: \${{ secrets.DOCKER_USERNAME }}
          password: \${{ secrets.DOCKER_TOKEN }}
      
      - name: Build and push
        uses: docker/build-push-action@v4
        with:
          context: .
          push: true
          tags: username/myapp:latest,username/myapp:\${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
\`\`\`

Every push to main: tests run, image builds, image pushes to registry, server pulls and deploys. Fully automated!`,
          analogy: `🏭 CI/CD is your automated factory:
• You write code (raw materials)
• CI runs tests (quality control)
• Docker builds image (packaging)
• CD deploys to server (shipping)
• All automated, every single commit`,
          realWorld: `Your Flutter backend development flow:
1. Write code locally
2. Git push
3. GitHub Actions: run tests in Docker
4. Build optimized Docker image
5. Push to registry (Docker Hub or AWS ECR)
6. Server automatically pulls and deploys new image
7. Zero-downtime deployment

This is what every modern tech company does.`,
          commands: [
            { cmd: "docker login", desc: "Login to Docker Hub" },
            { cmd: "docker tag myapp:1.0 username/myapp:1.0", desc: "Tag image for Docker Hub" },
            { cmd: "docker push username/myapp:1.0", desc: "Push image to Docker Hub" },
            { cmd: "docker pull username/myapp:1.0", desc: "Pull image on any server" }
          ],
          task: `✅ Hands-on Task 13: Push to Docker Hub

Step 1: Create free account at hub.docker.com

Step 2: Login from terminal
  docker login

Step 3: Tag your earlier image
  docker tag my-first-app:1.0 yourusername/my-first-app:1.0

Step 4: Push it!
  docker push yourusername/my-first-app:1.0

Step 5: Go to hub.docker.com — your image is public!

Step 6: Delete local image and pull it back
  docker rmi yourusername/my-first-app:1.0
  docker run -p 3000:3000 yourusername/my-first-app:1.0

🌍 Your image is now available to anyone in the world!`,
          note: `💡 Image tagging strategy for production:
• latest = most recent (use for development)
• v1.2.3 = semantic version (use for releases)
• git-sha (abc123f) = exact commit (use in CI/CD)
• Never use 'latest' as your only tag in production — always pin specific versions!`
        }
      }
    ]
  },
  {
    id: "projects",
    title: "REAL WORLD PROJECTS",
    icon: "🏗️",
    color: "#A8FF78",
    topics: [
      {
        id: "project1",
        title: "Project 1: Dockerize a Backend API",
        subtitle: "Node.js REST API + PostgreSQL",
        content: {
          explanation: `Let's build a complete, production-ready Dockerized REST API.

**Project structure:**
\`\`\`
project/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── app.js
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
├── docker-compose.yml
├── .env
└── .env.example
\`\`\`

**Backend Dockerfile:**
\`\`\`dockerfile
FROM node:18-alpine AS base
WORKDIR /app

# Dependencies stage
FROM base AS deps
COPY package*.json ./
RUN npm ci --only=production

# Build/dev stage
FROM base AS builder
COPY package*.json ./
RUN npm ci
COPY src ./src

# Production stage
FROM base AS production
ENV NODE_ENV=production
RUN addgroup -S nodegroup && adduser -S nodeuser -G nodegroup
COPY --from=deps --chown=nodeuser:nodegroup /app/node_modules ./node_modules
COPY --from=builder --chown=nodeuser:nodegroup /app/src ./src
USER nodeuser
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s \\
  CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "src/app.js"]
\`\`\``,
          analogy: `This is your foundation. Every real-world Docker project follows this pattern. Master this and you master 80% of real Docker usage.`,
          realWorld: `This exact setup (with variations) is used by startups and Fortune 500 companies alike. The Dockerfile you write here is what will run on AWS ECS, Google Cloud Run, or Kubernetes in production.`,
          commands: [
            { cmd: "docker compose up --build", desc: "Build and start all services" },
            { cmd: "docker compose ps", desc: "Check all services are healthy" },
            { cmd: "curl http://localhost:3000/health", desc: "Test the API health endpoint" },
            { cmd: "docker compose logs -f backend", desc: "Watch backend logs" }
          ],
          task: `✅ PROJECT 1 BUILD:

1. Create the full project structure above
2. Write a simple Express/FastAPI backend with:
   - GET /health → { status: "ok", timestamp }
   - GET /users → list users from PostgreSQL
   - POST /users → create a user
3. Write the multi-stage Dockerfile
4. Create docker-compose.yml with:
   - backend service
   - postgres service
   - custom network
   - named volume for postgres data
5. Add .env with credentials
6. docker compose up --build
7. Test with curl or Postman

BONUS: Add a migration step that creates the users table on startup`,
          note: `🏆 When you complete this project, you have a production-ready setup that you can deploy to any cloud provider that supports Docker. Congratulations — most developers never get this far in their first Docker learning session!`
        }
      },
      {
        id: "project2",
        title: "Project 2: Full Stack with Nginx",
        subtitle: "Backend + DB + Redis + Nginx",
        content: {
          explanation: `Production-level full stack setup with Nginx as reverse proxy.

**docker-compose.prod.yml:**
\`\`\`yaml
version: '3.8'

services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./nginx/certs:/etc/nginx/certs
    depends_on:
      - backend
    networks:
      - app-net

  backend:
    build:
      context: ./backend
      target: production
    environment:
      - NODE_ENV=production
      - DATABASE_URL=\${DATABASE_URL}
      - REDIS_URL=redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started
    deploy:
      replicas: 2
      restart_policy:
        condition: on-failure
    networks:
      - app-net

  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD}
      POSTGRES_DB: \${POSTGRES_DB}
    volumes:
      - postgres-data:/var/lib/postgresql/data
      - ./db/init.sql:/docker-entrypoint-initdb.d/init.sql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - app-net

  cache:
    image: redis:7-alpine
    command: redis-server --appendonly yes
    volumes:
      - redis-data:/data
    networks:
      - app-net

networks:
  app-net:
    driver: bridge

volumes:
  postgres-data:
  redis-data:
\`\`\`

**nginx/nginx.conf:**
\`\`\`nginx
upstream backend {
    server backend:3000;
}

server {
    listen 80;
    
    location / {
        proxy_pass http://backend;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
    }
    
    location /health {
        access_log off;
        proxy_pass http://backend;
    }
}
\`\`\``,
          analogy: `🏰 This is your production castle:
• Nginx = the front gate (all traffic enters here)
• Backend = the workers inside
• PostgreSQL = the treasury (precious data)
• Redis = the fast-access cabinet (cached data)
• Docker network = the walls keeping everything connected and secure`,
          realWorld: `This exact architecture serves millions of requests per day at companies worldwide. Nginx handles SSL termination, rate limiting, and load balancing. Redis caches frequently accessed data reducing database load by 80%.`,
          commands: [
            { cmd: "docker compose -f docker-compose.prod.yml up -d --build", desc: "Start production stack" },
            { cmd: "docker compose -f docker-compose.prod.yml scale backend=3", desc: "Scale to 3 backend instances" },
            { cmd: "docker stats", desc: "Real-time container resource usage" }
          ],
          task: `✅ PROJECT 2 BUILD:

1. Extend Project 1 to add:
   - Redis for caching (cache GET /users responses)
   - Nginx reverse proxy
   - Health checks on all services
   - db/init.sql for initial schema

2. Add caching logic to your API:
   - On GET /users: check Redis first, if miss, query DB and cache result
   - On POST /users: invalidate cache

3. Test load balancing:
   docker compose -f docker-compose.prod.yml scale backend=2
   
4. Monitor with:
   docker stats
   docker compose logs -f`,
          note: `🎯 This is the architecture you'd use for a real startup's MVP. It handles thousands of concurrent users, has persistent data, caching, and a proper reverse proxy. From here, the next step is Kubernetes for even more scale.`
        }
      }
    ]
  }
];

const commonMistakes = [
  { mistake: "Running as root", fix: "Always add a non-root user in Dockerfile and switch with USER instruction" },
  { mistake: "Storing secrets in Dockerfile", fix: "Use ENV files, Docker secrets, or secret management services (Vault, AWS Secrets Manager)" },
  { mistake: "Ignoring .dockerignore", fix: "Always create .dockerignore — prevents copying node_modules, .git, .env to image" },
  { mistake: "Using 'latest' tag in production", fix: "Always pin specific versions: postgres:15.2 not postgres:latest" },
  { mistake: "No health checks", fix: "Add HEALTHCHECK to Dockerfile so Docker knows if your app actually works" },
  { mistake: "Fat images", fix: "Use Alpine base images and multi-stage builds to minimize image size" },
  { mistake: "Committing .env files", fix: "Add .env to .gitignore. Provide .env.example instead" },
  { mistake: "Not persisting database data", fix: "Always mount named volumes for database containers" },
  { mistake: "Using default bridge network", fix: "Create custom networks — gets you automatic DNS resolution between containers" },
  { mistake: "Not reading logs after crashes", fix: "docker logs <container> is always your first debugging step" }
];

export default function DockerMastery() {
  const [activeSection, setActiveSection] = useState("foundations");
  const [activeTopic, setActiveTopic] = useState("what-is-docker");
  const [completedTopics, setCompletedTopics] = useState(new Set());
  const [showMistakes, setShowMistakes] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(null);
  const contentRef = useRef(null);

  const currentSection = dockerCurriculum.find(s => s.id === activeSection);
  const currentTopic = currentSection?.topics.find(t => t.id === activeTopic);
  const totalTopics = dockerCurriculum.reduce((acc, s) => acc + s.topics.length, 0);
  const progress = Math.round((completedTopics.size / totalTopics) * 100);

  const markComplete = () => {
    setCompletedTopics(prev => new Set([...prev, activeTopic]));
  };

  const copyCommand = (cmd) => {
    navigator.clipboard.writeText(cmd).catch(() => {});
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const navigateNext = () => {
    const allTopics = dockerCurriculum.flatMap(s => s.topics.map(t => ({ ...t, sectionId: s.id })));
    const currentIdx = allTopics.findIndex(t => t.id === activeTopic);
    if (currentIdx < allTopics.length - 1) {
      const next = allTopics[currentIdx + 1];
      setActiveSection(next.sectionId);
      setActiveTopic(next.id);
      contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navigatePrev = () => {
    const allTopics = dockerCurriculum.flatMap(s => s.topics.map(t => ({ ...t, sectionId: s.id })));
    const currentIdx = allTopics.findIndex(t => t.id === activeTopic);
    if (currentIdx > 0) {
      const prev = allTopics[currentIdx - 1];
      setActiveSection(prev.sectionId);
      setActiveTopic(prev.id);
      contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderText = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => {
      const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
      return (
        <span key={i}>
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j} style={{ color: '#fff', fontWeight: 700 }}>{part.slice(2, -2)}</strong>;
            }
            if (part.startsWith('`') && part.endsWith('`')) {
              return <code key={j} style={{ background: 'rgba(0,212,255,0.15)', color: '#00D4FF', padding: '1px 6px', borderRadius: 4, fontSize: '0.88em', fontFamily: 'monospace' }}>{part.slice(1, -1)}</code>;
            }
            if (part.startsWith('• ')) {
              return <span key={j} style={{ display: 'block', paddingLeft: 16, color: '#b0c4d8' }}>• {part.slice(2)}</span>;
            }
            return <span key={j} style={{ color: '#b0c4d8' }}>{part}</span>;
          })}
          {i < text.split('\n').length - 1 && <br />}
        </span>
      );
    });
  };

  const renderCodeBlock = (text) => {
    const lines = text.split('\n');
    const isCodeBlock = lines.some(l => l.startsWith('FROM') || l.startsWith('RUN') || l.startsWith('COPY') || l.startsWith('docker') || l.startsWith('version:') || l.startsWith('services:') || l.startsWith('upstream') || l.startsWith('server'));
    
    return (
      <pre style={{
        background: '#0a1520',
        border: '1px solid rgba(0,212,255,0.2)',
        borderRadius: 8,
        padding: '16px 20px',
        margin: '12px 0',
        overflowX: 'auto',
        fontSize: '0.82em',
        lineHeight: 1.6,
        color: '#a8d8f0',
        fontFamily: '"Fira Code", "Courier New", monospace',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word'
      }}>
        {text}
      </pre>
    );
  };

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activeTopic]);

  const sectionColor = currentSection?.color || '#00D4FF';

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      background: '#07111c',
      fontFamily: '"Inter", "Segoe UI", system-ui, sans-serif',
      color: '#e0eaf5',
      overflow: 'hidden'
    }}>
      {/* Sidebar */}
      <div style={{
        width: 260,
        background: '#0d1e2e',
        borderRight: '1px solid rgba(0,212,255,0.12)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        flexShrink: 0
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 16px 16px',
          borderBottom: '1px solid rgba(0,212,255,0.12)',
          background: 'linear-gradient(135deg, #0d1e2e 0%, #091628 100%)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: 28 }}>🐳</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.1em', color: '#00D4FF', letterSpacing: '-0.5px' }}>Docker Mastery</div>
              <div style={{ fontSize: '0.72em', color: '#4a7a9b' }}>Beginner → Production</div>
            </div>
          </div>
          {/* Progress */}
          <div style={{ fontSize: '0.72em', color: '#4a7a9b', marginBottom: 6 }}>
            Progress: {completedTopics.size}/{totalTopics} topics ({progress}%)
          </div>
          <div style={{ height: 6, background: '#1a2d3d', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #00D4FF, #0088aa)',
              borderRadius: 3,
              transition: 'width 0.5s ease'
            }} />
          </div>
        </div>

        {/* Navigation */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
          {dockerCurriculum.map(section => (
            <div key={section.id}>
              <div style={{
                padding: '10px 16px 6px',
                fontSize: '0.68em',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: section.color,
                opacity: 0.8
              }}>
                {section.icon} {section.title}
              </div>
              {section.topics.map(topic => {
                const isActive = activeTopic === topic.id;
                const isDone = completedTopics.has(topic.id);
                return (
                  <button
                    key={topic.id}
                    onClick={() => { setActiveSection(section.id); setActiveTopic(topic.id); }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      width: '100%',
                      padding: '8px 16px',
                      background: isActive ? `linear-gradient(90deg, ${section.color}18, transparent)` : 'transparent',
                      border: 'none',
                      borderLeft: isActive ? `3px solid ${section.color}` : '3px solid transparent',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span style={{ fontSize: '0.8em' }}>{isDone ? '✅' : isActive ? '▶' : '○'}</span>
                    <div>
                      <div style={{
                        fontSize: '0.8em',
                        fontWeight: isActive ? 600 : 400,
                        color: isActive ? '#e0eaf5' : '#5a8aaa',
                        lineHeight: 1.3
                      }}>{topic.title}</div>
                      <div style={{ fontSize: '0.68em', color: '#3a5a72' }}>{topic.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
          
          <div style={{ padding: '8px 0 4px' }}>
            <div style={{ padding: '10px 16px 6px', fontSize: '0.68em', fontWeight: 700, letterSpacing: '0.08em', color: '#ff6b6b', opacity: 0.8 }}>
              ⚠️ COMMON MISTAKES
            </div>
            <button
              onClick={() => setShowMistakes(!showMistakes)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, width: '100%',
                padding: '8px 16px', background: showMistakes ? 'rgba(255,107,107,0.1)' : 'transparent',
                border: 'none', borderLeft: showMistakes ? '3px solid #ff6b6b' : '3px solid transparent',
                cursor: 'pointer', textAlign: 'left'
              }}
            >
              <span style={{ fontSize: '0.8em', color: '#ff6b6b' }}>🚨</span>
              <div style={{ fontSize: '0.8em', color: showMistakes ? '#e0eaf5' : '#5a8aaa', fontWeight: showMistakes ? 600 : 400 }}>
                Mistakes & Fixes
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div ref={contentRef} style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        {showMistakes ? (
          <div style={{ padding: '32px 40px', maxWidth: 860, margin: '0 auto', width: '100%' }}>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: '0.8em', color: '#ff6b6b', fontWeight: 700, letterSpacing: '0.08em', marginBottom: 8 }}>
                ⚠️ COMMON MISTAKES
              </div>
              <h1 style={{ fontSize: '2em', fontWeight: 800, color: '#fff', margin: 0 }}>
                Developer Mistakes & How to Fix Them
              </h1>
              <p style={{ color: '#5a8aaa', marginTop: 8 }}>
                These are the most common mistakes developers make with Docker, learned from production incidents.
              </p>
            </div>
            {commonMistakes.map((item, i) => (
              <div key={i} style={{
                background: '#0d1e2e',
                border: '1px solid rgba(255,107,107,0.2)',
                borderRadius: 12,
                padding: '20px 24px',
                marginBottom: 16,
                display: 'flex',
                gap: 20,
                alignItems: 'flex-start'
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'rgba(255,107,107,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, fontSize: '1em', color: '#ff6b6b', fontWeight: 800
                }}>{i + 1}</div>
                <div>
                  <div style={{ color: '#ff8888', fontWeight: 700, marginBottom: 6, fontSize: '0.95em' }}>
                    ❌ {item.mistake}
                  </div>
                  <div style={{ color: '#7ab8d8', fontSize: '0.88em' }}>
                    ✅ {item.fix}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : currentTopic ? (
          <div style={{ padding: '32px 40px', maxWidth: 860, margin: '0 auto', width: '100%' }}>
            {/* Topic Header */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{ fontSize: '0.75em', color: sectionColor, fontWeight: 700, letterSpacing: '0.1em', padding: '3px 10px', background: `${sectionColor}18`, borderRadius: 20, border: `1px solid ${sectionColor}30` }}>
                  {currentSection?.icon} {currentSection?.title}
                </div>
                {completedTopics.has(activeTopic) && (
                  <div style={{ fontSize: '0.75em', color: '#4CAF50', fontWeight: 700, padding: '3px 10px', background: 'rgba(76,175,80,0.1)', borderRadius: 20, border: '1px solid rgba(76,175,80,0.3)' }}>
                    ✅ COMPLETED
                  </div>
                )}
              </div>
              <h1 style={{ fontSize: '2.2em', fontWeight: 800, color: '#fff', margin: '0 0 4px', letterSpacing: '-0.5px' }}>
                {currentTopic.title}
              </h1>
              <p style={{ color: '#4a7a9b', margin: 0, fontSize: '1em' }}>{currentTopic.subtitle}</p>
            </div>

            {/* Explanation */}
            <Section title="📖 Explanation" color={sectionColor}>
              <div style={{ lineHeight: 1.8, fontSize: '0.93em' }}>
                {currentTopic.content.explanation.includes('```') ? (
                  currentTopic.content.explanation.split(/(```[a-z]*\n[\s\S]*?```)/g).map((part, i) => {
                    if (part.startsWith('```')) {
                      const code = part.replace(/```[a-z]*\n?/, '').replace(/```$/, '');
                      return renderCodeBlock(code);
                    }
                    return <div key={i}>{renderText(part)}</div>;
                  })
                ) : renderText(currentTopic.content.explanation)}
              </div>
            </Section>

            {/* Analogy */}
            <Section title="💡 Analogy / Visual" color="#F7C948" bgColor="rgba(247,201,72,0.05)">
              <div style={{ lineHeight: 1.8, fontSize: '0.9em' }}>
                {currentTopic.content.analogy.includes('\n') && (currentTopic.content.analogy.includes('│') || currentTopic.content.analogy.includes('┌') || currentTopic.content.analogy.includes('Layer') || currentTopic.content.analogy.includes('FROM')) ? (
                  renderCodeBlock(currentTopic.content.analogy)
                ) : renderText(currentTopic.content.analogy)}
              </div>
            </Section>

            {/* Real World */}
            <Section title="🌍 Real-World Use Case" color="#A8FF78" bgColor="rgba(168,255,120,0.05)">
              <div style={{ lineHeight: 1.8, fontSize: '0.9em' }}>
                {renderText(currentTopic.content.realWorld)}
              </div>
            </Section>

            {/* Commands */}
            {currentTopic.content.commands?.length > 0 && (
              <Section title="⌨️ Commands" color="#00D4FF">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {currentTopic.content.commands.map((item, i) => (
                    <div key={i} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      background: '#0a1520',
                      border: '1px solid rgba(0,212,255,0.15)',
                      borderRadius: 8,
                      padding: '10px 14px',
                    }}>
                      <code style={{
                        flex: '0 0 auto',
                        background: 'rgba(0,212,255,0.12)',
                        color: '#00D4FF',
                        padding: '4px 10px',
                        borderRadius: 6,
                        fontSize: '0.8em',
                        fontFamily: '"Fira Code", monospace',
                        whiteSpace: 'nowrap',
                        cursor: 'pointer',
                        border: '1px solid rgba(0,212,255,0.2)',
                        maxWidth: 320,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                        onClick={() => copyCommand(item.cmd)}
                        title="Click to copy"
                      >
                        {copiedCmd === item.cmd ? '✓ Copied!' : item.cmd}
                      </code>
                      <span style={{ color: '#5a8aaa', fontSize: '0.83em', lineHeight: 1.6, paddingTop: 4 }}>
                        {item.desc}
                      </span>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: '0.74em', color: '#3a5a72', marginTop: 8, marginBottom: 0 }}>
                  💡 Click any command to copy it
                </p>
              </Section>
            )}

            {/* Task */}
            <Section title="✅ Hands-On Task" color="#A8FF78" bgColor="rgba(168,255,120,0.05)">
              <div style={{ lineHeight: 1.8, fontSize: '0.88em', fontFamily: '"Fira Code", monospace' }}>
                {renderCodeBlock(currentTopic.content.task)}
              </div>
            </Section>

            {/* Note */}
            {currentTopic.content.note && (
              <div style={{
                background: `${sectionColor}10`,
                border: `1px solid ${sectionColor}30`,
                borderRadius: 10,
                padding: '16px 20px',
                marginBottom: 32,
                borderLeft: `4px solid ${sectionColor}`
              }}>
                <div style={{ fontSize: '0.88em', lineHeight: 1.8 }}>
                  {renderText(currentTopic.content.note)}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 40 }}>
              <button onClick={navigatePrev} style={{
                padding: '10px 20px', background: '#0d1e2e', border: '1px solid rgba(0,212,255,0.2)',
                borderRadius: 8, color: '#5a8aaa', cursor: 'pointer', fontSize: '0.85em',
                fontFamily: 'inherit'
              }}>
                ← Previous
              </button>
              
              {!completedTopics.has(activeTopic) && (
                <button onClick={markComplete} style={{
                  padding: '10px 24px',
                  background: 'linear-gradient(135deg, rgba(76,175,80,0.2), rgba(76,175,80,0.1))',
                  border: '1px solid rgba(76,175,80,0.4)', borderRadius: 8,
                  color: '#81C784', cursor: 'pointer', fontSize: '0.85em',
                  fontWeight: 600, fontFamily: 'inherit'
                }}>
                  ✅ Mark Complete
                </button>
              )}

              <button onClick={navigateNext} style={{
                padding: '10px 24px',
                background: `linear-gradient(135deg, ${sectionColor}30, ${sectionColor}15)`,
                border: `1px solid ${sectionColor}50`, borderRadius: 8,
                color: sectionColor, cursor: 'pointer', fontSize: '0.85em',
                fontWeight: 600, fontFamily: 'inherit', marginLeft: 'auto'
              }}>
                Next Topic →
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Section({ title, color, bgColor, children }) {
  return (
    <div style={{
      background: bgColor || 'rgba(13,30,46,0.6)',
      border: `1px solid ${color}20`,
      borderRadius: 12,
      padding: '20px 24px',
      marginBottom: 20
    }}>
      <div style={{
        fontSize: '0.78em', fontWeight: 700, color: color,
        letterSpacing: '0.05em', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6
      }}>
        {title}
      </div>
      {children}
    </div>
  );
}