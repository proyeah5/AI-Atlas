
from backend.app.db.database import SessionLocal
from backend.app.models import Country


def seed_countries():
    countries = [
        {
            "name": "China",
            "code2": "CN",
            "code3": "CHN",
            "numeric_code": "156",
        },
        {
            "name": "United States",
            "code2": "US",
            "code3": "USA",
            "numeric_code": "840",
        },
        {
            "name": "United Kingdom",
            "code2": "GB",
            "code3": "GBR",
            "numeric_code": "826",
        },
        {
            "name": "France",
            "code2": "FR",
            "code3": "FRA",
            "numeric_code": "250",
        },
        {
            "name": "Japan",
            "code2": "JP",
            "code3": "JPN",
            "numeric_code": "392",
        },
        {
            "name": "Germany",
            "code2": "DE",
            "code3": "DEU",
            "numeric_code": "276",
        },
    ]

    db = SessionLocal()

    try:
        for item in countries:
            existing = (
                db.query(Country)
                .filter(Country.code2 == item["code2"])
                .first()
            )

            if existing is None:
                db.add(Country(**item))

        db.commit()

        print("国家基础数据初始化完成！")

        for country in db.query(Country).order_by(Country.id).all():
            print(
                country.id,
                country.name,
                country.code2,
                country.code3,
                country.numeric_code,
            )

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_countries()
