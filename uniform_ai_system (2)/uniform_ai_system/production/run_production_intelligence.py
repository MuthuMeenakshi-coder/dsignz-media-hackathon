def main():
    print("▶ Running Production Intelligence Module...")

    from storage.db import get_connection
    from production.cloth_requirements import estimate_cloth
    from production.stitching_time import estimate_stitching_time
    from production.size_quantity import calculate_size_quantity
    from production.bottleneck_detection import detect_bottlenecks

    conn = get_connection()
    
    calculate_size_quantity(conn)
    estimate_cloth(conn)
    estimate_stitching_time(conn)
    detect_bottlenecks(conn)

    print("✅ Module 8 COMPLETE: Production intelligence features generated")


if __name__ == "__main__":
    main()
