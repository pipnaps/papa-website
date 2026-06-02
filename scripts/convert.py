#!/usr/bin/env python3
"""Convert data.xlsx → data.json for the website."""
import json, openpyxl, sys, os

XLSX = "data.xlsx"
JSON = "data.json"

sheets_config = {
    "Cài đặt":   {"key_col": 0, "value_cols": [1, 2], "type": "kv_pair"},
    "Dâng cúng": {"key_col": 0, "value_cols": [1],    "type": "kv_pair"},
    "Tin Mừng":  {"key_col": 0, "value_cols": [1],    "type": "kv_pair"},
    "Impressum": {"key_col": 0, "value_cols": [1],    "type": "list"},
}

if not os.path.exists(XLSX):
    print(f"❌ {XLSX} not found — skipping conversion")
    sys.exit(0)

wb = openpyxl.load_workbook(XLSX)
output = {}

for sheet_name, cfg in sheets_config.items():
    if sheet_name not in wb:
        print(f"⚠️  Sheet '{sheet_name}' missing — skipping")
        continue
    ws = wb[sheet_name]
    rows = list(ws.iter_rows(min_row=2, values_only=True))  # skip header
    if cfg["type"] == "kv_pair":
        d = {}
        for row in rows:
            key = row[cfg["key_col"]]
            if key is None:
                continue
            vals = [row[c] for c in cfg["value_cols"]]
            cleaned = [v for v in vals if v is not None]
            d[str(key)] = cleaned[0] if len(cleaned) == 1 else cleaned
        output[sheet_name] = d
    elif cfg["type"] == "list":
        items = []
        for row in rows:
            key = row[cfg["key_col"]]
            if key is None:
                continue
            vals = [row[c] for c in cfg["value_cols"] if c < len(row)]
            cleaned = [v for v in vals if v is not None]
            items.append({"field": str(key), "value": cleaned[0] if len(cleaned) == 1 else cleaned})
        output[sheet_name] = items

with open(JSON, "w", encoding="utf-8") as f:
    json.dump(output, f, ensure_ascii=False, indent=2)

print(f"✅ {XLSX} → {JSON} ({sum(len(v) for v in output.values())} entries)")
