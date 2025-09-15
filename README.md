# 👥 Employee Pair Tracker

This project identifies the **pair of employees who have worked together the longest** on common projects. It reads from a CSV file with employee project data and displays their overlapping work periods — complete with drag-and-drop upload, data validation, and a polished dark UI.

---

## 🚀 Features

- 📂 Drag & drop CSV upload
- ✅ CSV validation with error feedback
- 🔎 Auto-detect overlapping project periods
- 📅 Multiple supported date formats
- 📊 Clean, responsive data table
- 🌑 **Dark mode** (default)
- 🌞 ...with a light-mode "surprise" (turn it on 😉)
- 📥 Download results as CSV

---

## 🧠 Logic & Implementation

### ✔️ How i solved it:

1. **CSV Parsing**:  
   I use [`papaparse`](https://www.papaparse.com/) to load and sanitize data, skipping empty or invalid rows.

2. **Date Parsing**:  
   Dates are parsed with multiple format support using [`date-fns`](https://date-fns.org/), ensuring flexibility.

3. **Overlap Calculation**:  
   For each employee pair and common project:

   - Find overlapping date ranges
   - Sum days worked together
   - Accumulate by employee pair + project

4. **Result Formatting**:  
   The top working pair is highlighted and shown alongside all overlapping project rows, with total days computed.

---

## 📁 Supported Date Formats

A wide variety of date formats is supported:

- `yyyy-MM-dd`
- `MM/dd/yyyy`
- `dd/MM/yyyy`
- `yyyy/MM/dd`
- `dd-MM-yyyy`
- `MM-dd-yyyy`
- `MMM dd yyyy`
- `d MMM yyyy`
- `dd.MM.yyyy`
- and more...

---

## 📦 Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **CSV Parsing**: `papaparse`
- **Date Utilities**: `date-fns`
- **Drag & Drop**: `react-dropzone`
- **Icons**: `react-icons`

---

## 🛠️ How to Run Locally

1. **Clone the repo**

```bash
git clone https://github.com/vaseto91v/vasil-vasilev-employees.git
cd vasil-vasilev-employees
```

2. **Install dependancies**

```bash
npm install
```

3. **Run the dev server**

```bash
npm run dev
```

## 📤 Example CSV Format

```bash
EmpID,ProjectID,DateFrom,DateTo
143,12,2013-11-01,2014-01-05
218,12,2013-12-01,2014-02-15
143,10,2009-01-01,2011-04-27
119,10,2011-01-01,2012-01-01
```
