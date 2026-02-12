#!/bin/bash

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

MODE=${1:-production}

case $MODE in
    production)
        echo -e "${GREEN}🚀 Running in production mode...${NC}"
        docker-compose -f docker-compose.prod.yml up -d
        ;;
    development)
        echo -e "${GREEN}🔧 Running in development mode...${NC}"
        docker-compose up -d
        ;;
    build)
        echo -e "${GREEN}🔨 Building images...${NC}"
        ./docker-build.sh
        ;;
    stop)
        echo -e "${YELLOW}🛑 Stopping containers...${NC}"
        docker-compose down
        docker-compose -f docker-compose.prod.yml down
        ;;
    clean)
        echo -e "${YELLOW}🧹 Cleaning up...${NC}"
        docker-compose down -v
        docker-compose -f docker-compose.prod.yml down -v
        docker system prune -f
        ;;
    logs)
        echo -e "${GREEN}📋 Showing logs...${NC}"
        docker-compose logs -f
        ;;
    *)
        echo -e "${YELLOW}Usage: ./docker-run.sh [production|development|build|stop|clean|logs]${NC}"
        ;;
esac