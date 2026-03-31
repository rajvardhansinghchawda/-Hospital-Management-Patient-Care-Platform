import psycopg2

try:
    # Connect directly to the database to create the extension
    conn = psycopg2.connect(
        dbname="medgrid",
        user="postgres",
        password="Root@2025",
        host="localhost",
        port="5432"
    )
    conn.autocommit = True
    cursor = conn.cursor()
    cursor.execute("CREATE EXTENSION IF NOT EXISTS postgis;")
    print("PostGIS extension created successfully.")
    cursor.close()
    conn.close()
except Exception as e:
    print(f"Failed to create PostGIS extension: {e}")
