-- ===============================
-- VERSIONING / AUDIT
-- ===============================
CREATE TABLE IF NOT EXISTS data_versions (
    version_id INTEGER PRIMARY KEY AUTOINCREMENT,
    source_file TEXT NOT NULL,
    ingested_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- ===============================
-- STUDENT ENROLLMENT
-- ===============================
CREATE TABLE IF NOT EXISTS student_enrollment (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    school_id TEXT,
    school_name TEXT,
    academic_year TEXT,
    class_grade TEXT,
    gender TEXT,
    enrolled_students INTEGER,
    record_created_at TEXT,
    version_id INTEGER
);

-- ===============================
-- UNIFORM ORDERS
-- ===============================
CREATE TABLE IF NOT EXISTS uniform_orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT,
    school_id TEXT,
    academic_year TEXT,
    class_grade TEXT,
    gender TEXT,
    uniform_item TEXT,
    size TEXT,
    quantity_ordered INTEGER,
    order_date TEXT,
    order_type TEXT,
    version_id INTEGER
);

-- ===============================
-- STITCHING PRODUCTION
-- ===============================
CREATE TABLE IF NOT EXISTS stitching_production (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vendor_id TEXT,
    production_date TEXT,
    uniform_item TEXT,
    daily_capacity INTEGER,
    actual_produced INTEGER,
    delay_flag TEXT,
    version_id INTEGER
);

-- ===============================
-- DELIVERY LOGISTICS
-- ===============================
CREATE TABLE IF NOT EXISTS delivery_logistics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    shipment_id TEXT,
    order_id TEXT,
    dispatch_date TEXT,
    expected_delivery TEXT,
    actual_delivery TEXT,
    delivery_status TEXT,
    version_id INTEGER
);

-- ===============================
-- NEW YEAR INPUTS
-- ===============================
CREATE TABLE IF NOT EXISTS new_year_inputs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    school_id TEXT,
    academic_year TEXT,
    class_grade TEXT,
    expected_student_count INTEGER,
    size_data_available TEXT,
    delivery_deadline TEXT,
    created_at TEXT,
    version_id INTEGER
);
