
from sqlalchemy import Column, Integer, String
from backend.app.db.database import Base


class Country(Base):
    __tablename__ = "countries"

    # 系统内部唯一编号
    id = Column(Integer, primary_key=True, index=True)

    # 英文标准国家名称
    name = Column(String(100), unique=True, nullable=False)

    # ISO 3166-1 alpha-2
    code2 = Column(String(2), unique=True, nullable=False)

    # ISO 3166-1 alpha-3
    code3 = Column(String(3), unique=True, nullable=False)

    # ISO 3166-1 numeric，使用字符串保留前导零
    numeric_code = Column(String(3), unique=True, nullable=False)

    def __repr__(self):
        return (
            f"<Country(id={self.id}, name='{self.name}', "
            f"code2='{self.code2}', code3='{self.code3}', "
            f"numeric_code='{self.numeric_code}')>"
        )
