import pandas as pd

df = pd.read_csv("dataset/telemetry_dataset.csv")

print(df["status"].value_counts())