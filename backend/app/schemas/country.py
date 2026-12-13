
from pydantic import BaseModel, Field


# 前端提交的国家数据
class CountryCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)

    code2: str = Field(
        min_length=2,
        max_length=2,
        pattern=r"^[A-Z]{2}$"
    )

    code3: str = Field(
        min_length=3,
        max_length=3,
        pattern=r"^[A-Z]{3}$"
    )

    numeric_code: str = Field(
        min_length=3,
        max_length=3,
        pattern=r"^\d{3}$"
    )


# 后端返回的国家数据
class CountryResponse(BaseModel):
    id: int
    name: str
    code2: str
    code3: str
    numeric_code: str

    class Config:
        from_attributes = True
