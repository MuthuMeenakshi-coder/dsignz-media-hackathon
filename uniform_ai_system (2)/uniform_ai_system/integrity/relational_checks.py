import sqlite3

def check_order_delivery_relationship(conn):
    """
    Every delivery.order_id must exist in uniform_orders.order_id
    """
    query = """
    SELECT d.order_id
    FROM delivery_logistics d
    LEFT JOIN uniform_orders u
        ON d.order_id = u.order_id
    WHERE u.order_id IS NULL
      AND d.order_id IS NOT NULL
    """
    invalid = conn.execute(query).fetchall()
    if invalid:
        raise ValueError(
            f"❌ Invalid delivery references found: {invalid[:5]}"
        )

def check_version_integrity(conn):
    """
    Every version_id must exist in data_versions
    """
    tables = [
        "student_enrollment",
        "uniform_orders",
        "stitching_production",
        "delivery_logistics",
        "new_year_inputs"
    ]

    for table in tables:
        query = f"""
        SELECT DISTINCT version_id
        FROM {table}
        WHERE version_id NOT IN (
            SELECT version_id FROM data_versions
        )
        """
        invalid = conn.execute(query).fetchall()
        if invalid:
            raise ValueError(
                f"❌ Invalid version_id in {table}: {invalid}"
            )

def check_school_consistency(conn):
    """
    Every school_id in orders must exist in student_enrollment
    """
    query = """
    SELECT DISTINCT u.school_id
    FROM uniform_orders u
    LEFT JOIN student_enrollment s
        ON u.school_id = s.school_id
    WHERE s.school_id IS NULL
    """
    invalid = conn.execute(query).fetchall()
    if invalid:
        raise ValueError(
            f"❌ Orders reference unknown schools: {invalid}"
        )

def run_relational_checks(conn):
    check_order_delivery_relationship(conn)
    check_version_integrity(conn)
    check_school_consistency(conn)

    print("✅ Relational integrity checks passed")
