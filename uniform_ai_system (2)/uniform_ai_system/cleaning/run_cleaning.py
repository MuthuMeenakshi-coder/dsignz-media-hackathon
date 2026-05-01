import pandas as pd

from cleaning.normalize import (
    normalize_student_enrollment,
    normalize_uniform_orders
)

from cleaning.deduplicate import (
    dedupe_student_enrollment,
    dedupe_uniform_orders,
    dedupe_new_year_inputs
)

from cleaning.logical_checks import (
    check_production_logic,
    check_delivery_logic
)

INPUT_PATH = "data/uniform_supply_chain_dataset.xlsx"
OUTPUT_PATH = "output/cleaned_data.xlsx"


def main():
    print("▶ Loading validated dataset...")
    xls = pd.ExcelFile(INPUT_PATH)

    enrollment = pd.read_excel(xls, "student_enrollment")
    orders = pd.read_excel(xls, "uniform_orders")
    production = pd.read_excel(xls, "stitching_production")
    delivery = pd.read_excel(xls, "delivery_logistics")
    new_year = pd.read_excel(xls, "new_year_inputs")

    print("▶ Normalizing data...")
    enrollment = normalize_student_enrollment(enrollment)
    orders = normalize_uniform_orders(orders)

    print("▶ Deduplicating data...")
    enrollment = dedupe_student_enrollment(enrollment)
    orders = dedupe_uniform_orders(orders)
    new_year = dedupe_new_year_inputs(new_year)

    print("▶ Running logical consistency checks...")
    check_production_logic(production)
    check_delivery_logic(delivery)

    print("▶ Writing cleaned canonical datasets...")
    with pd.ExcelWriter(OUTPUT_PATH, engine="openpyxl") as writer:
        enrollment.to_excel(writer, sheet_name="student_enrollment", index=False)
        orders.to_excel(writer, sheet_name="uniform_orders", index=False)
        production.to_excel(writer, sheet_name="stitching_production", index=False)
        delivery.to_excel(writer, sheet_name="delivery_logistics", index=False)
        new_year.to_excel(writer, sheet_name="new_year_inputs", index=False)

    print("✅ MODULE 2 COMPLETE: CLEANED DATA READY")


if __name__ == "__main__":
    main()
