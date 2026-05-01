🚀 Project Run Guide (Modules 1–4)
🔧 Prerequisites

Python 3.10+

Project root folder: uniform_ai_system

All files placed exactly as instructed

📁 Project Root
uniform_ai_system/
│
├── data/
├── contracts/
├── validation/
├── cleaning/
├── storage/
├── integrity/
├── features/
└── uniform_supply_chain_dataset.xlsx

▶️ STEP-BY-STEP COMMANDS TO RUN MODULES
✅ Module 1 – Data Contract Validation

Purpose
Validate dataset structure and schema rules.

Command
python -m validation.validate_dataset

Expected Output
✅ DATASET PASSES ALL CONTRACT VALIDATIONS

✅ Module 2 – Data Cleaning & Normalization

Purpose
Remove duplicates, normalize values, apply logical checks.

Command
python -m cleaning.run_cleaning

Output File
output/cleaned_data.xlsx

✅ Module 3 – Data Storage & Versioning

Purpose
Store cleaned data into SQLite with version tracking.

Command
python -m storage.ingest_cleaned_data

Output
uniform_ai.db

✅ Module 3.5 – Data Integrity Guard

Purpose
Normalize dates and enforce relational integrity.

Command
python -m integrity.run_integrity_checks

Expected Output
✅ DATA INTEGRITY LAYER PASSED

✅ Module 4 – Feature Engineering

Purpose
Generate AI-ready feature tables.

Command
python -m features.run_feature_engineering

Output Tables (inside SQLite)
feat_demand
feat_size_distribution
feat_production_capacity
feat_delivery_risk
feat_profit_proxy

🔍 Verify Feature Tables (Optional)
python

import sqlite3
conn = sqlite3.connect("uniform_ai.db")
print(conn.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall())

✅ Module 5 – Historical Pattern Analysis

Purpose
Analyze historical enrollment and uniform order data to identify patterns before prediction.

Analysis Performed
Trend detection (year-wise growth or decline)
Seasonality identification (monthly / academic cycle patterns)
Grade stability analysis (enrollment consistency across years)

Command
python -m analysis.run_hist_analysis

Output Tables (inside SQLite)

hist_trend_analysis
hist_seasonality
hist_grade_stability

Expected Output
▶ Running Historical Pattern Analysis...
✅ Trend analysis completed
✅ Seasonality patterns extracted
✅ Grade stability calculated

✅ Module 6 – Demand Forecasting Engine

Purpose
Predict future student enrollment and uniform demand using historical patterns and engineered features.

Forecast Generated
Student count prediction
Uniform quantity forecasting
Prediction confidence scoring

Command
python -m forecasting.run_forecast

Output Tables (inside SQLite)

feat_demand
forecast_confidence

Expected Output
▶ Running Demand Forecasting Engine...
✅ Student demand forecast generated
✅ Uniform quantity predicted
✅ Confidence score assigned

✅ Module 7 – Size Distribution Prediction

Purpose
Predict grade-wise and size-wise uniform distribution for accurate stitching and inventory planning.

Logic
Learns historical size behavior
Estimates size probability per grade
Converts probabilities into size-wise quantities

Command
python -m sizing.run_size_prediction

Output Tables (inside SQLite)

size_distribution_probability
size_quantity_forecast

Expected Output
▶ Running Size Distribution Prediction...
✅ Size probability estimated
✅ Size-wise quantities generated

✅ COMPLETE PIPELINE ORDER
1. python -m validation.validate_dataset
2. python -m cleaning.run_cleaning
3. python -m storage.ingest_cleaned_data
4. python -m integrity.run_integrity_checks
5. python -m features.run_feature_engineering
6. python -m analysis.run_hist_analysis
7. python -m forecasting.run_forecast
8. python -m sizing.run_size_prediction

