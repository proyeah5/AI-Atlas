
from sqlalchemy import Column, Integer, String
from backend.app.db.database import Base


class Country(Base):
    __tablename__ = "countries"

    # 国家在数据库中的唯一编号
    id = Column(Integer, primary_key=True, index=True)

    # ISO 3166-1 alpha-2 国家代码，例如 CN、US
    code = Column(String(2), unique=True, nullable=False)

    # 国家名称，例如 China、United States
    name = Column(String(100), unique=True, nullable=False)

    def __repr__(self):
        return f"<Country(id={self.id}, code='{self.code}', name='{self.name}')>"
