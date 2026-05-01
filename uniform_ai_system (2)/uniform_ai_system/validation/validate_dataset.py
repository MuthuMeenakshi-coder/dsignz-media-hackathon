import pandas as pd
from contracts.student_enrollment_contract import StudentEnrollmentContract
from contracts.uniform_orders_contract import UniformOrdersContract
from contracts.stitching_production_contract import StitchingProductionContract
from contracts.delivery_logistics_contract import DeliveryLogisticsContract
from contracts.new_year_inputs_contract import NewYearInputsContract

EXCEL_PATH = "data/uniform_supply_chain_dataset.xlsx"

SHEET_CONTRACT_MAP = {
    "student_enrollment": StudentEnrollmentContract,
    "uniform_orders": UniformOrdersContract,
    "stitching_production": StitchingProductionContract,
    "delivery_logistics": DeliveryLogisticsContract,
    "new_year_inputs": NewYearInputsContract,
}

def validate_sheet(sheet_name, df, contract):
    errors = []
    for idx, record in df.iterrows():
        try:
            contract(**record.to_dict())
        except Exception as e:
            errors.append({
                "sheet": sheet_name,
                "row": idx + 2,  # excel row number
                "error": str(e)
            })
    return errors

def main():
    all_errors = []

    for sheet, contract in SHEET_CONTRACT_MAP.items():
        df = pd.read_excel(EXCEL_PATH, sheet_name=sheet)
        sheet_errors = validate_sheet(sheet, df, contract)
        all_errors.extend(sheet_errors)

    if all_errors:
        print("❌ DATASET CONTRACT VIOLATIONS FOUND")
        for err in all_errors:
            print(err)
        raise SystemExit("Dataset validation failed.")
    else:
        print("✅ DATASET PASSES ALL CONTRACT VALIDATIONS")

if __name__ == "__main__":
    main()
