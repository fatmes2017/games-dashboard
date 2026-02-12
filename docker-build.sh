#!/bin/bash

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${GREEN}🐳 Building Docker images...${NC}"

if [ -f .env.local ]; then
    export $(cat .env.local | grep -v '^#' | xargs)
    echo -e "${GREEN}✅ Loaded environment variables${NC}"
fi

echo -e "${YELLOW}Building production image...${NC}"
docker build \
    --build-arg NEXT_PUBLIC_RAWG_API_KEY=${NEXT_PUBLIC_RAWG_API_KEY} \
    -t games-dashboard:latest \
    -f Dockerfile.prod .

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Production image built successfully${NC}"
else
    echo -e "${RED}❌ Failed to build production image${NC}"
    exit 1
fi

echo -e "${YELLOW}Building development image...${NC}"
docker build -t games-dashboard:dev -f Dockerfile.dev .

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Development image built successfully${NC}"
else
    echo -e "${RED}❌ Failed to build development image${NC}"
    exit 1
fi

echo -e "${GREEN}🎉 All images built successfully!${NC}"