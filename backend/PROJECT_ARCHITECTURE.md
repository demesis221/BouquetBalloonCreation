# BouquetBalloonCreation Backend - Project Structure

## Backend Architecture Rules

**API-only Django (DRF)**

- No templates
- Domain apps only under `apps/`
- Business logic goes in `services.py`
- No cross-app imports without discussion

---

## Directory Structure

```
backend/
├── manage.py
├── pyproject.toml / requirements.txt
├── config/                 # Django project config (settings, urls, wsgi)
├── apps/                   # All domain apps live here
├── common/                 # Shared utilities (auth, permissions, utils)
├── tests/                  # Optional global tests
└── scripts/                # Management / admin scripts
```

### Config

```
backend/config/
├── __init__.py
├── asgi.py
├── wsgi.py
├── urls.py
├── settings/
│   ├── __init__.py
│   ├── base.py
│   ├── local.py
│   └── production.py
```

### Apps

```
backend/apps/
├── users/
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   ├── services.py
│   └── tests/
├── bouquets/
├── orders/
├── stock/
└── customization/
```

### App Structure (Example: bouquets/)

```
bouquets/
├── models.py              # Database schema
├── serializers.py         # DRF serializers (API contracts)
├── views.py               # API endpoints
├── urls.py                # App-level routing
├── services.py            # Business logic (IMPORTANT)
├── permissions.py         # Custom permissions
└── tests/
```

### Common

```
backend/common/
├── auth/
├── permissions/
├── pagination.py
├── exceptions.py
└── utils.py
```
