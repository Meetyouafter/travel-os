```mermaid
erDiagram
    schema_migrations {
        boolean dirty 
        bigint version PK 
    }

    users {
        text avatar 
        character_varying bio 
        timestamp_with_time_zone created_at 
        character_varying email 
        timestamp_with_time_zone email_verified_at 
        character_varying first_name 
        bigint id PK 
        boolean is_active 
        character_varying language 
        character_varying last_name 
        character_varying login 
        text password_hash 
        character_varying role 
        timestamp_with_time_zone updated_at 
    }

```