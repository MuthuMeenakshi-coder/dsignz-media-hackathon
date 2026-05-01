import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random

print("🔄 Creating sample data file...")

# Set random seed for reproducible data
np.random.seed(42)
random.seed(42)

# Sample data for Student Enrollment
student_enrollment_data = []
schools = ['SCH001', 'SCH002', 'SCH003']
school_names = ['Green Valley Public School', 'Sunrise Matriculation School', 'St. Mary\'s Higher Secondary']
academic_years = ['2023-24', '2024-25']
grades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10']
genders = ['Male', 'Female']

for school_id, school_name