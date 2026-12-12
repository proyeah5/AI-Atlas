
from backend.app.db.database import SessionLocal
from backend.app.models import Country


def seed_countries():
    countries = [
        {"code": "CN", "name": "China"},
        {"code": "US", "name": "United States"},
        {"code": "GB", "name": "United Kingdom"},
        {"code": "FR", "name": "France"},
    ]

    db = SessionLocal()

    try:
        for item in countries:
            existing = (
                db.query(Country)
                .filter(Country.code == item["code"])
                .first()
            )

            if existing is None:
                db.add(Country(**item))

        db.commit()

        print("国家基础数据初始化完成！")

        for country in db.query(Country).order_by(Country.id).all():
            print(country.id, country.code, country.name)

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_countries()
