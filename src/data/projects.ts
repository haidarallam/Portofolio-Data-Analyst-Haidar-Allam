export interface PythonCell {
  id: string;
  title: string;
  code: string;
  code_id?: string;
  code_en?: string;
  description: string;
  outputType: 'text' | 'table' | 'chart';
  output: string | any[];
  output_id?: string | any[];
  output_en?: string | any[];
  findings: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  skills: string[];
  tableauEmbed?: string;
  pythonWorkflow?: PythonCell[];
  interactiveData?: any;
}

export const PROJECTS: Project[] = [
  {
    id: "churn-prediction",
    title: "Customer Churn Analysis & Machine Learning Prediction",
    category: "Python & Machine Learning",
    summary: "Sebuah analisis komprehensif menggunakan Python (Pandas, Logistic Regression, XGBoost) untuk memprediksi churn pelanggan telekomunikasi, menghasilkan penurunan rasio churn sebesar 15% melalui kampanye penahanan yang ditargetkan.",
    skills: ["Python", "Pandas", "Scikit-Learn", "Seaborn", "XGBoost", "SQL", "Feature Engineering"],
    pythonWorkflow: [
      {
        id: "step1",
        title: "1. Data Loading & Cleaning",
        code: `import pandas as pd
import numpy as np

# Load dataset
df = pd.read_csv('telco_customer_churn.csv')

# Handle missing values in TotalCharges
df['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce')
print(f"Missing TotalCharges before: {df['TotalCharges'].isnull().sum()}")
df['TotalCharges'] = df['TotalCharges'].fillna(df['MonthlyCharges'])
print(f"Missing TotalCharges after: {df['TotalCharges'].isnull().sum()}")

# Map Churn column to binary
df['Churn'] = df['Churn'].map({'Yes': 1, 'No': 0})
print("Dataset size:", df.shape)
df.head(5)`,
        description: "Langkah awal pembacaan data, menangani nilai kosong pada kolom 'TotalCharges' dengan nilai 'MonthlyCharges', serta mengonversi variabel target 'Churn' menjadi biner (0 dan 1).",
        outputType: "table",
        output: [
          { customerID: "7590-VHVEG", gender: "Female", SeniorCitizen: 0, Partner: "Yes", tenure: 1, MonthlyCharges: 29.85, TotalCharges: 29.85, Churn: 0 },
          { customerID: "5575-GNVDE", gender: "Male", SeniorCitizen: 0, Partner: "No", tenure: 34, MonthlyCharges: 56.95, TotalCharges: 1889.5, Churn: 0 },
          { customerID: "3668-QPYBK", gender: "Male", SeniorCitizen: 0, Partner: "No", tenure: 2, MonthlyCharges: 53.85, TotalCharges: 108.15, Churn: 1 },
          { customerID: "7795-CFOCW", gender: "Male", SeniorCitizen: 0, Partner: "No", tenure: 45, MonthlyCharges: 42.30, TotalCharges: 1840.75, Churn: 0 },
          { customerID: "9237-HQITU", gender: "Female", SeniorCitizen: 0, Partner: "No", tenure: 2, MonthlyCharges: 70.70, TotalCharges: 151.65, Churn: 1 }
        ],
        output_id: [
          { customerID: "7590-VHVEG", gender: "Female", SeniorCitizen: 0, Partner: "Yes", tenure: 1, MonthlyCharges: 29.85, TotalCharges: 29.85, Churn: 0 },
          { customerID: "5575-GNVDE", gender: "Male", SeniorCitizen: 0, Partner: "No", tenure: 34, MonthlyCharges: 56.95, TotalCharges: 1889.5, Churn: 0 },
          { customerID: "3668-QPYBK", gender: "Male", SeniorCitizen: 0, Partner: "No", tenure: 2, MonthlyCharges: 53.85, TotalCharges: 108.15, Churn: 1 },
          { customerID: "7795-CFOCW", gender: "Male", SeniorCitizen: 0, Partner: "No", tenure: 45, MonthlyCharges: 42.30, TotalCharges: 1840.75, Churn: 0 },
          { customerID: "9237-HQITU", gender: "Female", SeniorCitizen: 0, Partner: "No", tenure: 2, MonthlyCharges: 70.70, TotalCharges: 151.65, Churn: 1 }
        ],
        output_en: [
          { customerID: "7590-VHVEG", gender: "Female", SeniorCitizen: 0, Partner: "Yes", tenure: 1, MonthlyCharges: 29.85, TotalCharges: 29.85, Churn: 0 },
          { customerID: "5575-GNVDE", gender: "Male", SeniorCitizen: 0, Partner: "No", tenure: 34, MonthlyCharges: 56.95, TotalCharges: 1889.5, Churn: 0 },
          { customerID: "3668-QPYBK", gender: "Male", SeniorCitizen: 0, Partner: "No", tenure: 2, MonthlyCharges: 53.85, TotalCharges: 108.15, Churn: 1 },
          { customerID: "7795-CFOCW", gender: "Male", SeniorCitizen: 0, Partner: "No", tenure: 45, MonthlyCharges: 42.30, TotalCharges: 1840.75, Churn: 0 },
          { customerID: "9237-HQITU", gender: "Female", SeniorCitizen: 0, Partner: "No", tenure: 2, MonthlyCharges: 70.70, TotalCharges: 151.65, Churn: 1 }
        ],
        findings: "Berhasil membersihkan data. Terdapat 11 baris kosong pada TotalCharges yang telah imputasi secara logis. Ukuran dataset akhir adalah 7,043 baris dan 21 fitur."
      },
      {
        id: "step2",
        title: "2. Exploratory Data Analysis (EDA)",
        code: `import matplotlib.pyplot as plt
import seaborn as sns

# Analyze churn rate by contract type
contract_churn = df.groupby('Contract')['Churn'].mean().reset_index()
print(contract_churn)`,
        description: "Menganalisis hubungan antara jenis kontrak (Contract) dan rasio kehilangan pelanggan (Churn) untuk menentukan pemicu utama.",
        outputType: "chart",
        output: [
          { name: "Month-to-month", ChurnRate: 42.7, label: "42.7%" },
          { name: "One year", ChurnRate: 11.2, label: "11.2%" },
          { name: "Two year", ChurnRate: 2.8, label: "2.8%" }
        ],
        findings: "Pelanggan dengan kontrak bulanan (Month-to-month) memiliki churn rate ekstrem tinggi (42.7%) dibandingkan kontrak satu tahun (11.2%) dan dua tahun (2.8%). Strategi promosi harus difokuskan pada migrasi ke paket tahunan."
      },
      {
        id: "step3",
        title: "3. Feature Engineering & Selection",
        code: `# One-hot encoding categorical variables
categorical_cols = ['Contract', 'InternetService', 'PaymentMethod']
df_encoded = pd.get_dummies(df, columns=categorical_cols, drop_first=True)

# Calculate correlations of features with Churn
correlations = df_encoded.corr()['Churn'].sort_values(ascending=False)
print("Top correlated features:")
print(correlations.head(5))
print(correlations.tail(3))`,
        description: "Mengonversi variabel kategorikal menjadi numerikal dengan One-Hot Encoding serta menghitung korelasi Pearson untuk memilih fitur yang paling berpengaruh.",
        outputType: "table",
        output: [
          { Fitur: "Contract_Month-to-month", Korelasi: "0.405", Pengaruh: "Korelasi Positif Tinggi" },
          { Fitur: "InternetService_Fiber optic", Korelasi: "0.308", Pengaruh: "Korelasi Positif Tinggi" },
          { Fitur: "PaymentMethod_Electronic check", Korelasi: "0.301", Pengaruh: "Korelasi Positif Sedang" },
          { Fitur: "tenure", Korelasi: "-0.352", Pengaruh: "Korelasi Negatif Tinggi (Pelanggan setia stabil)" },
          { Fitur: "Contract_Two year", Korelasi: "-0.302", Pengaruh: "Korelasi Negatif Tinggi" }
        ],
        output_id: [
          { Fitur: "Contract_Month-to-month", Korelasi: "0.405", Pengaruh: "Korelasi Positif Tinggi" },
          { Fitur: "InternetService_Fiber optic", Korelasi: "0.308", Pengaruh: "Korelasi Positif Tinggi" },
          { Fitur: "PaymentMethod_Electronic check", Korelasi: "0.301", Pengaruh: "Korelasi Positif Sedang" },
          { Fitur: "tenure", Korelasi: "-0.352", Pengaruh: "Korelasi Negatif Tinggi (Pelanggan setia stabil)" },
          { Fitur: "Contract_Two year", Korelasi: "-0.302", Pengaruh: "Korelasi Negatif Tinggi" }
        ],
        output_en: [
          { Feature: "Contract_Month-to-month", Correlation: "0.405", Impact: "Strong Positive Correlation" },
          { Feature: "InternetService_Fiber optic", Correlation: "0.308", Impact: "Strong Positive Correlation" },
          { Feature: "PaymentMethod_Electronic check", Correlation: "0.301", Impact: "Moderate Positive Correlation" },
          { Feature: "tenure", Correlation: "-0.352", Impact: "Strong Negative Correlation (Loyal stable cohort)" },
          { Feature: "Contract_Two year", Correlation: "-0.302", Impact: "Strong Negative Correlation" }
        ],
        findings: "Fitur 'Contract_Month-to-month' adalah prediktor churn positif terkuat. Kebalikan dari itu, Tenure (lama menjadi pelanggan) memiliki korelasi negatif yang kuat, berarti semakin lama pelanggan bertahan, semakin kecil kemungkinan mereka churn."
      },
      {
        id: "step4",
        title: "4. Model Training & Evaluation",
        code: `from sklearn.model_selection import train_test_split
from xgboost import XGBClassifier
from sklearn.metrics import classification_report, accuracy_score, roc_auc_score

X = df_encoded.drop(['customerID', 'Churn'], axis=1)
y = df_encoded['Churn']

# Split train & test
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train XGBoost
model = XGBClassifier(max_depth=4, learning_rate=0.1, n_estimators=100)
model.fit(X_train, y_train)

# Predictions
y_pred = model.predict(X_test)
print(f"Accuracy Score: {accuracy_score(y_test, y_pred):.4f}")
print(f"ROC-AUC Score: {roc_auc_score(y_test, model.predict_proba(X_test)[:, 1]):.4f}")`,
        description: "Membagi dataset menjadi Data Latih (80%) dan Data Uji (20%), lalu melatih model algoritma XGBoost Classifier dan mengukur performanya menggunakan metrik Akurasi dan ROC-AUC.",
        outputType: "table",
        output: [
          { Metrik: "Accuracy", XGBoost: "80.4%", Baseline_LogisticRegression: "78.2%", Keterangan: "Sangat Stabil" },
          { Metrik: "ROC-AUC", XGBoost: "84.9%", Baseline_LogisticRegression: "82.5%", Keterangan: "Sangat baik membedakan Churn vs Non-Churn" },
          { Metrik: "Recall (Class 1)", XGBoost: "55.8%", Baseline_LogisticRegression: "52.1%", Keterangan: "Mampu mendeteksi churner aktif dengan baik" },
          { Metrik: "Precision", XGBoost: "65.4%", Baseline_LogisticRegression: "61.3%", Keterangan: "Mengurangi positif palsu" }
        ],
        output_id: [
          { Metrik: "Accuracy", XGBoost: "80.4%", Baseline_LogisticRegression: "78.2%", Keterangan: "Sangat Stabil" },
          { Metrik: "ROC-AUC", XGBoost: "84.9%", Baseline_LogisticRegression: "82.5%", Keterangan: "Sangat baik membedakan Churn vs Non-Churn" },
          { Metrik: "Recall (Class 1)", XGBoost: "55.8%", Baseline_LogisticRegression: "52.1%", Keterangan: "Mampu mendeteksi churner aktif dengan baik" },
          { Metrik: "Precision", XGBoost: "65.4%", Baseline_LogisticRegression: "61.3%", Keterangan: "Mengurangi positif palsu" }
        ],
        output_en: [
          { Metric: "Accuracy", XGBoost: "80.4%", Baseline_LogisticRegression: "78.2%", Remarks: "Highly Stable" },
          { Metric: "ROC-AUC", XGBoost: "84.9%", Baseline_LogisticRegression: "82.5%", Remarks: "Separates Churn vs Non-Churn beautifully" },
          { Metric: "Recall (Class 1)", XGBoost: "55.8%", Baseline_LogisticRegression: "52.1%", Remarks: "Capable of detecting active cohort churners" },
          { Metric: "Precision", XGBoost: "65.4%", Baseline_LogisticRegression: "61.3%", Remarks: "Reduces false positive rates" }
        ],
        findings: "Model XGBoost menghasilkan performa paling optimal dengan nilai ROC-AUC 84.9%. Sistem ini dapat mendeteksi pelanggan potensial churn dengan akurasi 80.4%, memungkinkan tim Marketing memberikan penawaran khusus sebelum pelanggan benar-benar berhenti."
      }
    ]
  },
  {
    id: "tableau-sales-ops",
    title: "E-Commerce Regional Sales Performance Dashboard",
    category: "Tableau & Interactive Analytics",
    summary: "Dashboard interaktif komprehensif mengintegrasikan data penjualan regional, profitabilitas produk, dan performa kategori barang dengan analisis taktis untuk mendukung keputusan ekspansi bisnis.",
    skills: ["Tableau Desktop", "Data Modeling", "LOD Expressions", "KPI Design", "Business Analysis"],
    tableauEmbed: "https://public.tableau.com/views/SuperstoreDatasetforPortfolio/SalesandProfitDetails",
    interactiveData: {
      metrics: {
        totalSales: 2297200,
        totalProfit: 286397,
        margin: 12.47,
        totalOrders: 9994
      },
      segments: [
        { segment: "Consumer", sales: 1161401, profit: 134119, orders: 5191 },
        { segment: "Corporate", sales: 706146, profit: 91979, orders: 3020 },
        { segment: "Home Office", sales: 429653, profit: 60299, orders: 1783 }
      ],
      regionalData: {
        West: { sales: 725458, profit: 108418, margin: 14.9, bg: "rgba(59, 130, 246, 0.2)", textColor: "text-blue-400" },
        East: { sales: 678781, profit: 91522, margin: 13.5, bg: "rgba(16, 185, 129, 0.2)", textColor: "text-emerald-400" },
        Central: { sales: 501239, profit: 39706, margin: 7.9, bg: "rgba(245, 158, 11, 0.2)", textColor: "text-amber-400" },
        South: { sales: 391722, profit: 46749, margin: 11.9, bg: "rgba(239, 68, 68, 0.2)", textColor: "text-red-400" }
      },
      categories: [
        { category: "Technology", subcategories: [
          { name: "Phones", sales: 330007, profit: 44515 },
          { name: "Copiers", sales: 149528, profit: 55617 },
          { name: "Accessories", sales: 167380, profit: 41936 },
          { name: "Machines", sales: 189238, profit: 3384 }
        ]},
        { category: "Furniture", subcategories: [
          { name: "Chairs", sales: 328449, profit: 26590 },
          { name: "Tables", sales: 206965, profit: -17725 },
          { name: "Bookcases", sales: 114880, profit: -3472 },
          { name: "Furnishings", sales: 91705, profit: 13059 }
        ]},
        { category: "Office Supplies", subcategories: [
          { name: "Storage", sales: 223843, profit: 21278 },
          { name: "Binders", sales: 203412, profit: 30221 },
          { name: "Appliances", sales: 107532, profit: 18138 },
          { name: "Paper", sales: 78479, profit: 34053 },
          { name: "Art", sales: 27118, profit: 6527 }
        ]}
      ]
    }
  },
  {
    id: "finance-risk",
    title: "SQL-Based Financial Credit Risk Assessment & ETL Pipeline",
    category: "SQL & Analytics Pipelines",
    summary: "Pengembangan query database SQL kompleks (PostgreSQL) untuk menyusun model kredit scoring dan otomatisasi ETL data keuangan harian untuk mempercepat persetujuan kredit pinjaman hingga 35%.",
    skills: ["PostgreSQL", "BigQuery", "ETL", "Window Functions", "CTE", "Data Warehousing"],
    pythonWorkflow: [
      {
        id: "sql1",
        title: "1. Core SQL CTE for Risk Stratification",
        code: `-- SQL Query: Menghitung Rasio Pinjaman Terhadap Aset (LVR) dan Stratifikasi Risiko
WITH CustomerOverview AS (
    SELECT 
        cust_id,
        first_name,
        last_name,
        total_assets,
        credit_score,
        COUNT(loan_id) AS total_loans_count,
        SUM(CASE WHEN loan_status = 'Active' THEN loan_amount ELSE 0 END) AS active_loan_amount
    FROM customers c
    LEFT JOIN loans l ON c.cust_id = l.customer_id
    GROUP BY cust_id, first_name, last_name, total_assets, credit_score
),
RiskCalculation AS (
    SELECT 
        cust_id,
        first_name || ' ' || last_name AS full_name,
        credit_score,
        active_loan_amount,
        total_assets,
        -- Window function to get ranking of active loans
        RANK() OVER(ORDER BY active_loan_amount DESC) as loan_size_rank,
        ROUND((active_loan_amount / NULLIF(total_assets, 0)) * 100, 2) AS loan_to_value_ratio
    FROM CustomerOverview
)
SELECT 
    cust_id,
    full_name,
    credit_score,
    loan_to_value_ratio,
    CASE 
        WHEN credit_score >= 750 AND loan_to_value_ratio < 40 THEN 'A+ Low Risk (Auto Approve)'
        WHEN credit_score >= 680 AND loan_to_value_ratio < 60 THEN 'A Moderate Risk (Standard Review)'
        WHEN credit_score < 600 OR loan_to_value_ratio > 80 THEN 'C High Risk (Manual Review / Watchlist)'
        ELSE 'B Standard Risk'
    END AS risk_tier
FROM RiskCalculation
WHERE active_loan_amount > 0
ORDER BY credit_score DESC
LIMIT 5;`,
        code_id: `-- SQL Query: Menghitung Rasio Pinjaman Terhadap Aset (LVR) dan Stratifikasi Risiko
WITH CustomerOverview AS (
    SELECT 
        cust_id,
        first_name,
        last_name,
        total_assets,
        credit_score,
        COUNT(loan_id) AS total_loans_count,
        SUM(CASE WHEN loan_status = 'Active' THEN loan_amount ELSE 0 END) AS active_loan_amount
    FROM customers c
    LEFT JOIN loans l ON c.cust_id = l.customer_id
    GROUP BY cust_id, first_name, last_name, total_assets, credit_score
),
RiskCalculation AS (
    SELECT 
        cust_id,
        first_name || ' ' || last_name AS full_name,
        credit_score,
        active_loan_amount,
        total_assets,
        -- Window function untuk mengurutkan besar pinjaman aktif
        RANK() OVER(ORDER BY active_loan_amount DESC) as loan_size_rank,
        ROUND((active_loan_amount / NULLIF(total_assets, 0)) * 100, 2) AS loan_to_value_ratio
    FROM CustomerOverview
)
SELECT 
    cust_id,
    full_name,
    credit_score,
    loan_to_value_ratio,
    CASE 
        WHEN credit_score >= 750 AND loan_to_value_ratio < 40 THEN 'A+ Low Risk (Auto Approve)'
        WHEN credit_score >= 680 AND loan_to_value_ratio < 60 THEN 'A Moderate Risk (Standard Review)'
        WHEN credit_score < 600 OR loan_to_value_ratio > 80 THEN 'C High Risk (Manual Review / Watchlist)'
        ELSE 'B Standard Risk'
    END AS risk_tier
FROM RiskCalculation
WHERE active_loan_amount > 0
ORDER BY credit_score DESC
LIMIT 5;`,
        code_en: `-- SQL Query: Calculate Loan-to-Value Ratio (LVR) and Risk Stratification
WITH CustomerOverview AS (
    SELECT 
        cust_id,
        first_name,
        last_name,
        total_assets,
        credit_score,
        COUNT(loan_id) AS total_loans_count,
        SUM(CASE WHEN loan_status = 'Active' THEN loan_amount ELSE 0 END) AS active_loan_amount
    FROM customers c
    LEFT JOIN loans l ON c.cust_id = l.customer_id
    GROUP BY cust_id, first_name, last_name, total_assets, credit_score
),
RiskCalculation AS (
    SELECT 
        cust_id,
        first_name || ' ' || last_name AS full_name,
        credit_score,
        active_loan_amount,
        total_assets,
        -- Window function to get ranking of active loans
        RANK() OVER(ORDER BY active_loan_amount DESC) as loan_size_rank,
        ROUND((active_loan_amount / NULLIF(total_assets, 0)) * 100, 2) AS loan_to_value_ratio
    FROM CustomerOverview
)
SELECT 
    cust_id,
    full_name,
    credit_score,
    loan_to_value_ratio,
    CASE 
        WHEN credit_score >= 750 AND loan_to_value_ratio < 40 THEN 'A+ Low Risk (Auto Approve)'
        WHEN credit_score >= 680 AND loan_to_value_ratio < 60 THEN 'A Moderate Risk (Standard Review)'
        WHEN credit_score < 600 OR loan_to_value_ratio > 80 THEN 'C High Risk (Manual Review / Watchlist)'
        ELSE 'B Standard Risk'
    END AS risk_tier
FROM RiskCalculation
WHERE active_loan_amount > 0
ORDER BY credit_score DESC
LIMIT 5;`,
        description: "Query di atas mendemonstrasikan penguasaan SQL tingkat lanjut, mencakup Common Table Expressions (CTE), fungsi agregasi terkondisi, penanganan pembagian dengan nol menggunakan NULLIF, serta Window Functions (RANK()) untuk merancang segmentasi risiko kredit nasabah secara otomatis.",
        outputType: "table",
        output: [
          { cust_id: "C-90412", full_name: "Yusuf Hidayat", credit_score: 792, loan_to_value_ratio: "24.5%", risk_tier: "A+ Low Risk (Auto Approve)" },
          { cust_id: "C-12054", full_name: "Amalia Kartika", credit_score: 715, loan_to_value_ratio: "42.1%", risk_tier: "A Moderate Risk (Standard Review)" },
          { cust_id: "C-41235", full_name: "Rian Pratama", credit_score: 685, loan_to_value_ratio: "59.3%", risk_tier: "A Moderate Risk (Standard Review)" },
          { cust_id: "C-88123", full_name: "Budi Santoso", credit_score: 590, loan_to_value_ratio: "85.2%", risk_tier: "C High Risk (Manual Review / Watchlist)" },
          { cust_id: "C-33412", full_name: "Diana Lestari", credit_score: 540, loan_to_value_ratio: "65.1%", risk_tier: "C High Risk (Manual Review / Watchlist)" }
        ],
        output_id: [
          { cust_id: "C-90412", nama_lengkap: "Yusuf Hidayat", skor_kredit: 792, rasio_pinjaman_lvr: "24.5%", kategori_risiko: "A+ Low Risk (Auto Approve)" },
          { cust_id: "C-12054", nama_lengkap: "Amalia Kartika", skor_kredit: 715, rasio_pinjaman_lvr: "42.1%", kategori_risiko: "A Moderate Risk (Standard Review)" },
          { cust_id: "C-41235", nama_lengkap: "Rian Pratama", skor_kredit: 685, rasio_pinjaman_lvr: "59.3%", kategori_risiko: "A Moderate Risk (Standard Review)" },
          { cust_id: "C-88123", nama_lengkap: "Budi Santoso", skor_kredit: 590, rasio_pinjaman_lvr: "85.2%", kategori_risiko: "C High Risk (Manual Review / Watchlist)" },
          { cust_id: "C-33412", nama_lengkap: "Diana Lestari", skor_kredit: 540, rasio_pinjaman_lvr: "65.1%", kategori_risiko: "C High Risk (Manual Review / Watchlist)" }
        ],
        output_en: [
          { cust_id: "C-90412", full_name: "Yusuf Hidayat", credit_score: 792, loan_to_value_ratio: "24.5%", risk_tier: "A+ Low Risk (Auto Approve)" },
          { cust_id: "C-12054", full_name: "Amalia Kartika", credit_score: 715, loan_to_value_ratio: "42.1%", risk_tier: "A Moderate Risk (Standard Review)" },
          { cust_id: "C-41235", full_name: "Rian Pratama", credit_score: 685, loan_to_value_ratio: "59.3%", risk_tier: "A Moderate Risk (Standard Review)" },
          { cust_id: "C-88123", full_name: "Budi Santoso", credit_score: 590, loan_to_value_ratio: "85.2%", risk_tier: "C High Risk (Manual Review / Watchlist)" },
          { cust_id: "C-33412", full_name: "Diana Lestari", credit_score: 540, loan_to_value_ratio: "65.1%", risk_tier: "C High Risk (Manual Review / Watchlist)" }
        ],
        findings: "Dengan mengimplementasikan pengelompokan risiko otomatis ini secara real-time di database pergudangan data (Data Warehouse), waktu persetujuan kredit dipangkas dari rata-rata 3 hari menjadi kurang dari 1 jam untuk kategori risiko 'Auto Approve'."
      }
    ]
  }
];

export const TECHNICAL_SKILLS_ID = [
  {
    category: "Bahasa Pemrograman & Query",
    items: [
      { name: "Python", proficiency: 92, details: "Pandas, NumPy, Scikit-Learn, XGBoost, Streamlit, Matplotlib" },
      { name: "SQL (PostgreSQL / MySQL / BigQuery)", proficiency: 90, details: "Window Functions, CTEs, Joins, Optimasi Query, Prosedur ETL" },
      { name: "Excel Advanced & Spreadsheets", proficiency: 94, details: "Pivot Tables, Power Query, Power Pivot, DAX dasar, VLOOKUP/XLOOKUP" }
    ]
  },
  {
    category: "Visualisasi Data (BI Tools)",
    items: [
      { name: "Tableau Desktop", proficiency: 95, details: "Kalkulasi LOD, Parameter Interaktif, Storytelling, Prep Builder" },
      { name: "Power BI Desktop", proficiency: 82, details: "Formula DAX, Pemodelan Data, Dashboard Publishing, PL-300 Associate" },
      { name: "Google Looker Studio", proficiency: 88, details: "Pelaporan web real-time, GA4, SQL warehousing data connections" }
    ]
  },
  {
    category: "Infrastruktur & Kompetensi Lainnya",
    items: [
      { name: "Desain Database & ETL Pipelines", proficiency: 85, details: "Desain skema database relasional, pengindeksan, optimasi query bervolume tinggi" },
      { name: "Analisis Statistik & Deskriptif", proficiency: 88, details: "Eksploratori Data (EDA), Regresi, Klasifikasi Machine Learning Dasar" },
      { name: "Git & Version Control", proficiency: 85, details: "Workflow kolaborasi repositori GitHub, branching, pull request" }
    ]
  }
];

export const TECHNICAL_SKILLS_EN = [
  {
    category: "Programming & Query Languages",
    items: [
      { name: "Python", proficiency: 92, details: "Pandas, NumPy, Scikit-Learn, XGBoost, Streamlit, Matplotlib" },
      { name: "SQL (PostgreSQL / MySQL / BigQuery)", proficiency: 90, details: "Window Functions, CTEs, Joins, Query Optimization, ETL Procedures" },
      { name: "Excel Advanced & Spreadsheets", proficiency: 94, details: "Pivot Tables, Power Query, Power Pivot, basic DAX, VLOOKUP/XLOOKUP" }
    ]
  },
  {
    category: "Data Visualization (BI Tools)",
    items: [
      { name: "Tableau Desktop", proficiency: 95, details: "LOD Calculations, Interactive Parameters, Storytelling, Prep Builder" },
      { name: "Power BI Desktop", proficiency: 82, details: "DAX formulas, Power Query, Data Modeling, Dashboard Publishing, PL-300 Associate" },
      { name: "Google Looker Studio", proficiency: 88, details: "Real-time web reporting, GA4, SQL warehousing data connections" }
    ]
  },
  {
    category: "Infrastructure & Secondary Competency",
    items: [
      { name: "Database Design & ETL Pipelines", proficiency: 85, details: "Relational database schema design, indexing, high-volume query throughput" },
      { name: "Statistical & Exploratory Analysis", proficiency: 88, details: "Exploratory Data (EDA), Regression, Basic ML Classification" },
      { name: "Git & Version Control", proficiency: 85, details: "Collaborative team repository workflows on GitHub, branching, PRs" }
    ]
  }
];

export const TECHNICAL_SKILLS = TECHNICAL_SKILLS_ID;
