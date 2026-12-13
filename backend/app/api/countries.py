
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from sqlalchemy import or_

from backend.app.db.database import SessionLocal
from backend.app.models.country import Country
from backend.app.schemas.country import CountryCreate, CountryResponse


router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# 获取全部国家
@router.get("/countries", response_model=list[CountryResponse])
def get_countries(db: Session = Depends(get_db)):
    return db.query(Country).order_by(Country.id).all()


# 新增国家
@router.post(
    "/countries",
    response_model=CountryResponse,
    status_code=status.HTTP_201_CREATED
)
def create_country(
    country_data: CountryCreate,
    db: Session = Depends(get_db)
):
    # 检查国家名称和三种代码是否重复
    existing_country = db.query(Country).filter(
        or_(
            Country.name == country_data.name.strip(),
            Country.code2 == country_data.code2,
            Country.code3 == country_data.code3,
            Country.numeric_code == country_data.numeric_code,
        )
    ).first()

    if existing_country:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Country name or ISO code already exists"
        )

    new_country = Country(
        name=country_data.name.strip(),
        code2=country_data.code2,
        code3=country_data.code3,
        numeric_code=country_data.numeric_code,
    )

    try:
        db.add(new_country)
        db.commit()
        db.refresh(new_country)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Country already exists"
        )

    return new_country
