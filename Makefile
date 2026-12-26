.DEFAULT_GOAL := help
.PHONY: help migrate-create migrate-up migrate-version migrate-down migrate-force db-psql

help:
	@echo 'Миграции: make migrate-create MIGRATION_NAME=create_example_items'
	@echo '           make migrate-up | migrate-version | migrate-down'
	@echo '           make migrate-force MIGRATION_VERSION=1'
	@echo 'База:      make db-psql'

migrate-create:
	@test -n "$(MIGRATION_NAME)" || { echo 'Укажите имя: make migrate-create MIGRATION_NAME=create_example_items'; exit 1; }
	docker run --rm --user "$$(id -u):$$(id -g)" \
		-v "$(CURDIR)/backend/migrations:/migrations" \
		migrate/migrate create -ext sql -dir /migrations -seq "$(MIGRATION_NAME)"

migrate-up:
	docker compose run --rm migrate

migrate-version:
	docker compose run --rm --entrypoint sh migrate \
		-c 'migrate -path /migrations -database "$$DATABASE_URL" version'

migrate-down:
	docker compose run --rm --entrypoint sh migrate \
		-c 'migrate -path /migrations -database "$$DATABASE_URL" down 1'

migrate-force:
	@test -n "$(MIGRATION_VERSION)" || { echo 'Укажите версию: make migrate-force MIGRATION_VERSION=1'; exit 1; }
	docker compose run --rm --entrypoint sh migrate \
		-c 'migrate -path /migrations -database "$$DATABASE_URL" force $(MIGRATION_VERSION)'

db-psql:
	docker compose exec db sh -c 'psql -U "$$POSTGRES_USER" -d "$$POSTGRES_DB"'
