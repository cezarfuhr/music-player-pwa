.PHONY: help install dev build start stop clean test logs

help:
	@echo "Music Player PWA - Available Commands:"
	@echo ""
	@echo "  make install    - Install dependencies for both services"
	@echo "  make dev        - Start development environment"
	@echo "  make build      - Build Docker images"
	@echo "  make start      - Start production environment"
	@echo "  make stop       - Stop all containers"
	@echo "  make clean      - Remove all containers and volumes"
	@echo "  make test       - Run tests for both services"
	@echo "  make logs       - Show logs from all services"
	@echo ""

install:
	@echo "Installing backend dependencies..."
	cd backend && npm install
	@echo "Installing frontend dependencies..."
	cd frontend && npm install
	@echo "✅ Dependencies installed!"

dev:
	@echo "Starting development environment..."
	docker-compose -f docker-compose.dev.yml up --build

build:
	@echo "Building Docker images..."
	docker-compose build

start:
	@echo "Starting production environment..."
	docker-compose up -d
	@echo "✅ Services started!"
	@echo "Frontend: http://localhost"
	@echo "Backend: http://localhost:3001"

stop:
	@echo "Stopping all containers..."
	docker-compose down
	@echo "✅ Containers stopped!"

clean:
	@echo "Cleaning up containers, networks, and volumes..."
	docker-compose down -v
	rm -rf backend/node_modules frontend/node_modules
	rm -rf backend/dist frontend/dist
	@echo "✅ Cleanup complete!"

test:
	@echo "Running backend tests..."
	cd backend && npm test
	@echo "Running frontend tests..."
	cd frontend && npm test
	@echo "✅ All tests complete!"

test-backend:
	@echo "Running backend tests..."
	cd backend && npm test

test-frontend:
	@echo "Running frontend tests..."
	cd frontend && npm test

logs:
	docker-compose logs -f

logs-backend:
	docker-compose logs -f backend

logs-frontend:
	docker-compose logs -f frontend
