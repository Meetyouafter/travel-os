```mermaid
erDiagram
    schema_migrations {
        boolean dirty "{NOT_NULL}"
        bigint version PK "{NOT_NULL}"
    }

    users {
        text avatar 
        character_varying bio 
        timestamp_with_time_zone created_at "{NOT_NULL}"
        character_varying email "{NOT_NULL}"
        timestamp_with_time_zone email_verified_at 
        character_varying first_name 
        bigint id PK "{NOT_NULL}"
        boolean is_active "{NOT_NULL}"
        character_varying language "{NOT_NULL}"
        character_varying last_name 
        text password_hash "{NOT_NULL}"
        character_varying role "{NOT_NULL}"
        timestamp_with_time_zone updated_at "{NOT_NULL}"
    }

```