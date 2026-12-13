
"""update country ISO codes

Revision ID: a43cf11844a9
Revises: 04b8a7fae720
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = 'a43cf11844a9'
down_revision: Union[str, Sequence[str], None] = '04b8a7fae720'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # 第一阶段：重命名旧 code 字段，并新增三个临时允许为空的字段
    with op.batch_alter_table('countries', recreate='always') as batch_op:
        batch_op.alter_column(
            'code',
            new_column_name='code2',
            existing_type=sa.String(length=2),
            existing_nullable=False,
        )

        batch_op.add_column(
            sa.Column('code3', sa.String(length=3), nullable=True)
        )

        batch_op.add_column(
            sa.Column('numeric_code', sa.String(length=3), nullable=True)
        )

    # 第二阶段：为原有六条记录补充 ISO 标准代码
    connection = op.get_bind()

    country_codes = {
        'CN': ('CHN', '156'),
        'US': ('USA', '840'),
        'GB': ('GBR', '826'),
        'FR': ('FRA', '250'),
        'JP': ('JPN', '392'),
        'GE': ('DEU', '276'),
    }

    for old_code, (code3, numeric_code) in country_codes.items():
        new_code2 = 'DE' if old_code == 'GE' else old_code

        connection.execute(
            sa.text("""
                UPDATE countries
                SET code2 = :code2,
                    code3 = :code3,
                    numeric_code = :numeric_code
                WHERE code2 = :old_code
            """),
            {
                'code2': new_code2,
                'code3': code3,
                'numeric_code': numeric_code,
                'old_code': old_code,
            }
        )

    # 第三阶段：检查是否存在未成功回填的记录
    missing_count = connection.execute(
        sa.text("""
            SELECT COUNT(*)
            FROM countries
            WHERE code2 IS NULL
               OR code3 IS NULL
               OR numeric_code IS NULL
        """)
    ).scalar_one()

    if missing_count:
        raise RuntimeError(
            f'{missing_count} country records have missing ISO codes'
        )

    # 第四阶段：设置非空约束和唯一约束
    with op.batch_alter_table('countries', recreate='always') as batch_op:
        batch_op.alter_column(
            'code2',
            existing_type=sa.String(length=2),
            nullable=False,
        )

        batch_op.alter_column(
            'code3',
            existing_type=sa.String(length=3),
            nullable=False,
        )

        batch_op.alter_column(
            'numeric_code',
            existing_type=sa.String(length=3),
            nullable=False,
        )


        batch_op.create_unique_constraint(
            'uq_countries_code3', ['code3']
        )

        batch_op.create_unique_constraint(
            'uq_countries_numeric_code', ['numeric_code']
        )


def downgrade() -> None:
    # 回滚时先恢复原来的两位代码字段
    connection = op.get_bind()

    with op.batch_alter_table('countries', recreate='always') as batch_op:
        batch_op.drop_constraint(
            'uq_countries_numeric_code', type_='unique'
        )
        batch_op.drop_constraint(
            'uq_countries_code3', type_='unique'
        )
        

        batch_op.drop_column('code3')
        batch_op.drop_column('numeric_code')

        batch_op.alter_column(
            'code2',
            new_column_name='code',
            existing_type=sa.String(length=2),
            existing_nullable=False,
        )

    # 恢复原来德国的 GE 代码
    connection.execute(
        sa.text("""
            UPDATE countries
            SET code = 'GE'
            WHERE code = 'DE'
        """)
    )
