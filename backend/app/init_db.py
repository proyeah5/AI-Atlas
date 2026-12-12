
from backend.app.db.database import Base, engine
from backend.app import models


def init_db():
    print("正在创建数据库表...")

    Base.metadata.create_all(bind=engine)

    print("数据库初始化完成！")
    print("当前已注册的数据表：")

    for table_name in Base.metadata.tables:
        print(f"- {table_name}")


if __name__ == "__main__":
    init_db()

